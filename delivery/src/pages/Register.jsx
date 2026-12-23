import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { registerDelivery } from "../api/authApi.js";

const Register = () => {
    const navigate = useNavigate();
    const [message, setMessage] = useState("");
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        phone: "",
        vehicleType: "BIKE",
        vehicleNumber: ""
    });

    const handleChange = (event) => {
        const { name, value } = event.target;
        setFormData((current) => ({ ...current, [name]: value }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setMessage("");

        try {
            const data = await registerDelivery({
                ...formData,
                role: "delivery"
            });
            setMessage(data.message);
            window.setTimeout(() => navigate("/login"), 1200);
        } catch (error) {
            setMessage(error.response?.data?.message || "Registration failed");
        }
    };

    return (
        <div className="auth-container">
            <h2>Delivery partner sign up</h2>
            {message && <p className="auth-message" role="status">{message}</p>}
            <form onSubmit={handleSubmit}>
                <input name="name" placeholder="Full name" value={formData.name} onChange={handleChange} required />
                <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
                <input type="password" name="password" placeholder="Password (at least 8 characters)" value={formData.password} onChange={handleChange} minLength="8" required />
                <input name="phone" placeholder="Phone" value={formData.phone} onChange={handleChange} />
                <select name="vehicleType" value={formData.vehicleType} onChange={handleChange} required>
                    <option value="BIKE">Motorbike</option>
                    <option value="SCOOTER">Scooter</option>
                    <option value="BICYCLE">Bicycle</option>
                </select>
                <input name="vehicleNumber" placeholder="Vehicle number" value={formData.vehicleNumber} onChange={handleChange} required />
                <button type="submit">Create delivery account</button>
            </form>
            <p className="auth-footer">
                Already registered? <Link to="/login">Log in</Link>
            </p>
        </div>
    );
};

export default Register;
