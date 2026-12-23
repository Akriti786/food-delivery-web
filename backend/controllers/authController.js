import bcrypt from "bcryptjs";

import DeliveryPartner from "../models/DeliveryPartner.js";
import Restaurant from "../models/Restaurant.js";
import User from "../models/User.js";
import generateToken from "../utils/generateToken.js";

const roles = ["customer", "restaurant", "delivery", "admin"];
const registrationRoles = ["customer", "restaurant", "delivery"];
const deliveryVehicleTypes = ["BIKE", "SCOOTER", "BICYCLE"];

const getPublicUser = (user) => ({
    id: user._id,
    name: user.name,
    email: user.email,
    phone: user.phone,
    role: user.role
});

const getCuisines = (cuisines) => {
    if (Array.isArray(cuisines)) {
        return cuisines;
    }

    if (typeof cuisines === "string") {
        return cuisines
            .split(",")
            .map((cuisine) => cuisine.trim())
            .filter(Boolean);
    }

    return [];
};

export const registerUser = async (req, res) => {
    try {
        const body = req.body || {};
        const {
            name,
            email,
            password,
            phone,
            role = "customer",
            restaurantName,
            description,
            address,
            city,
            cuisines,
            vehicleType,
            vehicleNumber
        } = body;

        if (
            typeof name !== "string" ||
            !name.trim() ||
            typeof email !== "string" ||
            !email.trim() ||
            !password
        ) {
            return res.status(400).json({
                message: "Name, email and password are required"
            });
        }

        if (typeof password !== "string" || password.length < 8) {
            return res.status(400).json({
                message: "Password must be at least 8 characters"
            });
        }

        if (!registrationRoles.includes(role)) {
            return res.status(400).json({
                message: "Invalid account role"
            });
        }

        if (role === "restaurant" && (
            typeof restaurantName !== "string" ||
            !restaurantName.trim() ||
            typeof address !== "string" ||
            !address.trim() ||
            typeof city !== "string" ||
            !city.trim()
        )) {
            return res.status(400).json({
                message: "Restaurant name, address and city are required"
            });
        }

        if (role === "delivery" && (
            !deliveryVehicleTypes.includes(vehicleType) ||
            typeof vehicleNumber !== "string" ||
            !vehicleNumber?.trim()
        )) {
            return res.status(400).json({
                message: "A valid vehicle type and vehicle number are required"
            });
        }

        const normalizedEmail = email.trim().toLowerCase();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
            return res.status(400).json({
                message: "Enter a valid email address"
            });
        }

        const existingUser = await User.findOne({ email: normalizedEmail });

        if (existingUser) {
            return res.status(409).json({
                message: "An account with this email already exists"
            });
        }

        const user = await User.create({
            name: name.trim(),
            email: normalizedEmail,
            password: await bcrypt.hash(password, 10),
            phone: typeof phone === "string" ? phone.trim() : "",
            role
        });

        try {
            if (role === "restaurant") {
                await Restaurant.create({
                    owner: user._id,
                    name: restaurantName.trim(),
                    description: typeof description === "string" ? description.trim() : "",
                    address: address.trim(),
                    city: city.trim(),
                    cuisines: getCuisines(cuisines)
                });
            } else if (role === "delivery") {
                await DeliveryPartner.create({
                    user: user._id,
                    vehicleType,
                    vehicleNumber: vehicleNumber.trim(),
                    isAvailable: true
                });
            }
        } catch (error) {
            await User.findByIdAndDelete(user._id);
            throw error;
        }

        return res.status(201).json({
            message: role === "restaurant"
                ? "Restaurant account created. Your restaurant is awaiting admin approval."
                : "Account registered successfully",
            token: generateToken(user._id),
            user: getPublicUser(user)
        });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                message: "An account with this email already exists"
            });
        }

        console.error("Register error:", error);

        return res.status(500).json({
            message: "Server error"
        });
    }
};

export const loginUser = async (req, res) => {
    try {
        const body = req.body || {};
        const { email, password, role } = body;

        if (
            typeof email !== "string" ||
            !email.trim() ||
            typeof password !== "string" ||
            !password
        ) {
            return res.status(400).json({
                message: "Email and password are required"
            });
        }

        if (role && !roles.includes(role)) {
            return res.status(400).json({
                message: "Invalid account role"
            });
        }

        const user = await User.findOne({
            email: email.trim().toLowerCase()
        });

        if (!user || !(await bcrypt.compare(password, user.password))) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        if (!user.isActive) {
            return res.status(403).json({
                message: "This account has been disabled"
            });
        }

        if (role && user.role !== role) {
            return res.status(403).json({
                message: `This account is not a ${role} account`
            });
        }

        return res.status(200).json({
            message: "Login successful",
            token: generateToken(user._id),
            user: getPublicUser(user)
        });
    } catch (error) {
        console.error("Login error:", error);

        return res.status(500).json({
            message: "Server error"
        });
    }
};
