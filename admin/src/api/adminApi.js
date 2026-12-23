import api from "./api";

export const getAdminDashboard =
    async () => {

        const response =
            await api.get(
                "/admin/dashboard"
            );

        return response.data;
    };

export const createAdminUser = async (adminData) => {
    const response = await api.post("/admin/users", adminData);

    return response.data;
};