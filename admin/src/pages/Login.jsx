import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
    loginAdmin
} from "../api/authApi.js";

const Login = () => {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: "",
        password: "",
        role: "admin"
    });

    const [message, setMessage] = useState("");

    const handleChange = (event) => {

        const {
            name,
            value
        } = event.target;

        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleSubmit = async (event) => {

        event.preventDefault();

        try {

            const data =
                await loginAdmin(formData);

            console.log(
                "Admin login:",
                data
            );

            if (
                data.user.role !== "admin"
            ) {

                setMessage(
                    "This account is not an admin account"
                );

                return;
            }

            localStorage.setItem(
                "token",
                data.token
            );

            localStorage.setItem(
                "user",
                JSON.stringify(data.user)
            );

            navigate("/");

        } catch (error) {

            console.error(
                "Admin login error:",
                error
            );

            setMessage(
                error.response?.data?.message ||
                "Login failed"
            );
        }
    };

    return (
        <div className="auth-container">

            <h2>
                Admin Login 👨‍💼
            </h2>

            {message && (
                <p>
                    {message}
                </p>
            )}

            <form
                onSubmit={handleSubmit}
            >

                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                />

                <button type="submit">
                    Login
                </button>

            </form>

            <p className="auth-footer">
                The first admin is created from the backend using <code>npm run admin:create</code>.
            </p>

        </div>
    );
};

export default Login;