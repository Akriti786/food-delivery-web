import { useEffect, useState } from "react";

import {
    createAdminUser,
    getAdminDashboard
} from "../api/adminApi.js";

const Dashboard = () => {

    const user = JSON.parse(
        localStorage.getItem("user")
    );

    const [dashboard, setDashboard] =
        useState(null);

    const [loading, setLoading] =
        useState(true);

    const [error, setError] =
        useState("");

    const [adminForm, setAdminForm] = useState({
        name: "",
        email: "",
        password: ""
    });

    const [adminNotice, setAdminNotice] = useState({
        message: "",
        isError: false
    });

    const [creatingAdmin, setCreatingAdmin] = useState(false);

    const fetchDashboard = async () => {

        try {

            const data =
                await getAdminDashboard();

            console.log(
                "Admin dashboard:",
                data
            );

            setDashboard(data);

        } catch (error) {

            console.error(
                "Dashboard error:",
                error
            );

            setError(
                error.response?.data?.message ||
                "Failed to load dashboard"
            );

        } finally {

            setLoading(false);
        }
    };

    useEffect(() => {

        fetchDashboard();

    }, []);

    const handleAdminFormChange = (event) => {
        const { name, value } = event.target;
        setAdminForm((current) => ({
            ...current,
            [name]: value
        }));
    };

    const handleCreateAdmin = async (event) => {
        event.preventDefault();
        setCreatingAdmin(true);
        setAdminNotice({ message: "", isError: false });

        try {
            const data = await createAdminUser(adminForm);
            setAdminNotice({
                message: data.message,
                isError: false
            });
            setAdminForm({
                name: "",
                email: "",
                password: ""
            });
        } catch (createError) {
            setAdminNotice({
                message: createError.response?.data?.message || "Failed to create admin account",
                isError: true
            });
        } finally {
            setCreatingAdmin(false);
        }
    };

    if (loading) {

        return (
            <h2>
                Loading admin dashboard...
            </h2>
        );
    }

    return (
        <div className="admin-dashboard">

            <div className="dashboard-header">

                <h1>
                    Admin Dashboard 👨‍💼
                </h1>

                <p>
                    Welcome, {user?.name}
                </p>

            </div>

            {error && (
                <p>
                    {error}
                </p>
            )}

            {dashboard && (
                <div className="stats-container">

                    <div className="stat-card">

                        <h3>
                            👥 Users
                        </h3>

                        <p>
                            {dashboard.totalUsers}
                        </p>

                    </div>

                    <div className="stat-card">

                        <h3>
                            🍽️ Restaurants
                        </h3>

                        <p>
                            {dashboard.totalRestaurants}
                        </p>

                    </div>

                    <div className="stat-card">

                        <h3>
                            📦 Orders
                        </h3>

                        <p>
                            {dashboard.totalOrders}
                        </p>

                    </div>

                    <div className="stat-card">

                        <h3>
                            🚴 Delivery Partners
                        </h3>

                        <p>
                            {dashboard.totalDeliveryPartners}
                        </p>

                    </div>

                </div>
            )}

            <section className="admin-user-card">
                <h2>Create another admin</h2>
                <p>Only a signed-in admin can add another admin account.</p>
                {adminNotice.message && (
                    <p className={adminNotice.isError ? "auth-message" : "auth-success"} role="status">
                        {adminNotice.message}
                    </p>
                )}
                <form onSubmit={handleCreateAdmin}>
                    <input
                        name="name"
                        placeholder="Full name"
                        value={adminForm.name}
                        onChange={handleAdminFormChange}
                        required
                    />
                    <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        value={adminForm.email}
                        onChange={handleAdminFormChange}
                        required
                    />
                    <input
                        type="password"
                        name="password"
                        placeholder="Password (at least 8 characters)"
                        value={adminForm.password}
                        onChange={handleAdminFormChange}
                        minLength="8"
                        required
                    />
                    <button type="submit" disabled={creatingAdmin}>
                        {creatingAdmin ? "Creating..." : "Create admin"}
                    </button>
                </form>
            </section>

        </div>
    );
};

export default Dashboard;