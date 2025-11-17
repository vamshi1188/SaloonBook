import Constants from "expo-constants";

const { apiUrl } = Constants.expoConfig?.extra ?? {};

export const API_URL = typeof apiUrl === "string" ? apiUrl : "http://localhost:5000";
