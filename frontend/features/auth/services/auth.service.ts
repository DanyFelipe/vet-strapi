import { fetcher } from "@/services/api";
import { AuthResponse, LoginCredentials, RegisterCredentials, User } from "../types";

export const AuthService = {
    async login(credentials: LoginCredentials): Promise<AuthResponse> {
        return fetcher("/auth/local", {
            method: "POST",
            body: JSON.stringify(credentials),
        });
    },

    async register(credentials: RegisterCredentials): Promise<AuthResponse> {
        return fetcher("/auth/local/register", {
            method: "POST",
            body: JSON.stringify(credentials),
        });
    },

    async getMe(token: string): Promise<User> {
        return fetcher("/users/me", {
            method: "GET",
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });
    }
    // Nota: Strapi no tiene un endpoint de "logout" por defecto ya que usa JWT.
    // El logout se maneja en el cliente eliminando el token.
};
