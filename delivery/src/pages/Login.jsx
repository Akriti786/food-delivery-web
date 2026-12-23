import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { loginDelivery } from "../api/authApi.js";

const Login = () => {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: "",
        password: "",
        role: "delivery"
    });

    const [message, setMessage] = useState("");

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        try {

            const data = await loginDelivery(formData);

            if (data.user.role !== "delivery") {

                setMessage(
                    "This account is not a delivery account"
                );

                return;
            }

            localStorage.setItem("token", data.token);

            localStorage.setItem("user", JSON.stringify(data.user));

            navigate("/");

        } catch (error) {

            console.error("Login error:", error);

            setMessage(
                error.response?.data?.message ||
                "Login failed"
            );
        }
    };

    return (
        <div className="auth-container">

            <h1>
                Delivery Partner Login 🚴
            </h1>

            {message && (
                <p>
                    {message}
                </p>
            )}

            <form onSubmit={handleSubmit}>

                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleChange}
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={formData.password}
                    onChange={handleChange}
                />

                <button type="submit">
                    Login
                </button>

            </form>

            <p className="auth-footer">
                New delivery partner? <Link to="/register">Sign up</Link>
            </p>
        </div>
    );
};

export default Login;