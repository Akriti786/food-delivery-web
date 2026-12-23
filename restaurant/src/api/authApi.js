import api from "./api";

export const registerRestaurant = async (registrationData) => {
    const response = await api.post("/auth/register", registrationData);

    return response.data;
};

export const loginRestaurant = async (loginData) => {
    const response = await api.post(
        "/auth/login",
        loginData
    );

    return response.data;
};