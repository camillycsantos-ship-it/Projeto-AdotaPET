import type { CreateUserDTO, IUserRepository, UserData, UserPermissionData, UserProfileData, UpdateUserDTO } from "./IUsuarioRepository.js";
export declare class PostgresUserRepository implements IUserRepository {
    findByEmail(email: string): Promise<UserData | null>;
    findById(id: string): Promise<UserPermissionData | null>;
    create(data: CreateUserDTO): Promise<UserData>;
    findProfileById(id: string): Promise<UserProfileData | null>;
    findCredentialsById(id: string): Promise<UserData | null>;
    updateProfile(id: string, data: UpdateUserDTO): Promise<UserProfileData | null>;
    updatePassword(id: string, senha: string): Promise<boolean>;
    delete(id: string): Promise<boolean>;
    saveResetToken(id: string, tokenHash: string, expiresAt: Date): Promise<void>;
    clearResetToken(id: string): Promise<void>;
    resetPassword(tokenHash: string, novaSenha: string): Promise<boolean>;
}
//# sourceMappingURL=PostgresUserRepository.d.ts.map