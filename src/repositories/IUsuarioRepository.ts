export interface CreateUserDTO {
    nome: string;
    email: string;
    senha: string;
}

export interface UserData {
    id: string;
    nome: string;
    email: string;
    senha: string;
}

export interface UserPermissionData {
    id: string;
    admin: boolean;
}

export interface UserProfileData {
    id: string;
    nome: string;
    email: string;
    admin: boolean;
}

export interface UpdateUserDTO {
    nome?: string;
    email?: string;
}

export interface IUserRepository {

    findByEmail(email: string): Promise<UserData | null>;

    findById(id: string): Promise<UserPermissionData | null>;

    create(data: CreateUserDTO): Promise<UserData>;

    findProfileById(id: string): Promise<UserProfileData | null>;

    findCredentialsById(id: string): Promise<UserData | null>;

    updateProfile(
        id: string,
        data: UpdateUserDTO
    ): Promise<UserProfileData | null>;

    updatePassword(
        id: string,
        senha: string
    ): Promise<boolean>;

    delete(id: string): Promise<boolean>;

    saveResetToken(
        id: string,
        tokenHash: string,
        expiresAt: Date
    ): Promise<void>;

    clearResetToken(id: string): Promise<void>;

    resetPassword(
        tokenHash: string,
        novaSenha: string
    ): Promise<boolean>;
}