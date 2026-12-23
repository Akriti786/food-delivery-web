import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { registerRestaurant } from "../api/authApi.js";

const Register = () => {
    const navigate = useNavigate();
    const [message, setMessage] = useState("");
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        phone: "",
        restaurantName: "",
        address: "",
        city: "",
        cuisines: ""
    });

    const handleChange = (event) => {
        const { name, value } = event.target;
        setFormData((current) => ({ ...current, [name]: value }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setMessage("");

        try {
            const data = await registerRestaurant({
                ...formData,
                role: "restaurant"
            });
            setMessage(data.message);
            window.setTimeout(() => navigate("/login"), 1200);
        } catch (error) {
            setMessage(error.response?.data?.message || "Registration failed");
        }
    };

    return (
        <div className="auth-container">
            <h2>Register your restaurant</h2>
            {message && <p className="auth-message" role="status">{message}</p>}
            <form onSubmit={handleSubmit}>
                <input name="name" placeholder="Owner name" value={formData.name} onChange={handleChange} required />
                <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
                <input type="password" name="password" placeholder="Password (at least 8 characters)" value={formData.password} onChange={handleChange} minLength="8" required />
                <input name="phone" placeholder="Phone" value={formData.phone} onChange={handleChange} />
                <input name="restaurantName" placeholder="Restaurant name" value={formData.restaurantName} onChange={handleChange} required />
                <input name="address" placeholder="Restaurant address" value={formData.address} onChange={handleChange} required />
                <input name="city" placeholder="City" value={formData.city} onChange={handleChange} required />
                <input name="cuisines" placeholder="Cuisines (comma separated)" value={formData.cuisines} onChange={handleChange} />
                <button type="submit">Create restaurant account</button>
            </form>
            <p className="auth-footer">
                Already registered? <Link to="/login">Log in</Link>
            </p>
            <p className="auth-footer">Your restaurant will be listed after admin approval.</p>
        </div>
    );
};

export default Register;
