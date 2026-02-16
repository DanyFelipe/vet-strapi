export interface User {
    id: number;
    username: string;
    email: string;
    confirmed: boolean;
    blocked: boolean;
    createdAt: string;
    updatedAt: string;
}

export interface AuthResponse {
    jwt: string;
    user: User;
}

export interface LoginCredentials {
    identifier: string; // Puede ser email o username en Strapi
    password: string;
}

export interface RegisterCredentials {
    username: string;
    email: string;
    password: string;
}
