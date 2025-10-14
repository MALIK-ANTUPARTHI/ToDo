export interface Task {
    name: string;
    description: string;
}

export interface Signup {
    userName?: string;
    phoneNumber: string;
    password: string;
    confirmPassword?: string;
}

export interface jwtPayLoad {
    id: number;
    userName: string;
    phoneNumber: string;
}
