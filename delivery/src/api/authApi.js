import api from "./api";

export const registerDelivery = async (registrationData) => {
    const response = await api.post(
        "/auth/register",
        registrationData
    );

    return response.data;
};

export const loginDelivery = async (loginData) => {
    const response = await api.post(
        "/auth/login",
        loginData
    );

    return response.data;
};