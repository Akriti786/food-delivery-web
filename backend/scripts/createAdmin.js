import "dotenv/config";

import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import { createInterface } from "node:readline";

import User from "../models/User.js";

const promptHidden = (prompt) => new Promise((resolve, reject) => {
    const input = process.stdin;

    if (!input.isTTY || typeof input.setRawMode !== "function") {
        reject(new Error("Run this command from an interactive terminal"));
        return;
    }

    process.stdout.write(prompt);
    input.setRawMode(true);
    input.resume();

    let value = "";

    const finish = (error) => {
        input.setRawMode(false);
        input.pause();
        input.removeListener("data", onData);
        process.stdout.write("\n");

        if (error) {
            reject(error);
        } else {
            resolve(value);
        }
    };

    const onData = (chunk) => {
        for (const character of chunk.toString()) {
            if (character === "\u0003") {
                finish(new Error("Admin setup cancelled"));
                return;
            }

            if (character === "\r" || character === "\n") {
                finish();
                return;
            }

            if (character === "\u007f" || character === "\b") {
                value = value.slice(0, -1);
            } else {
                value += character;
            }
        }
    };

    input.on("data", onData);
});

const createFirstAdmin = async () => {
    if (!process.env.MONGO_URI) {
        throw new Error("MONGO_URI must be configured in backend/.env");
    }

    await mongoose.connect(process.env.MONGO_URI);

    if (await User.exists({ role: "admin" })) {
        throw new Error("An admin already exists. Create additional admins from the admin dashboard.");
    }

    const prompt = createInterface({
        input: process.stdin,
        output: process.stdout
    });

    let name;
    let email;

    try {
        name = (await prompt.question("Admin name: ")).trim();
        email = (await prompt.question("Admin email: ")).trim().toLowerCase();
    } finally {
        prompt.close();
    }

    if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        throw new Error("A name and valid email address are required");
    }

    if (await User.exists({ email })) {
        throw new Error("An account already uses this email address");
    }

    const password = await promptHidden("Admin password (input hidden): ");
    if (password.length < 8) {
        throw new Error("Password must be at least 8 characters");
    }

    const user = await User.create({
        name,
        email,
        password: await bcrypt.hash(password, 10),
        role: "admin"
    });

    console.log(`Created first admin account for ${user.email}`);
};

createFirstAdmin()
    .catch((error) => {
        console.error("Admin setup failed:", error.message);
        process.exitCode = 1;
    })
    .finally(async () => {
        await mongoose.disconnect();
    });
