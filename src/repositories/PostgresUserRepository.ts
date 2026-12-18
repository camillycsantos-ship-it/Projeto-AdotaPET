import prisma from "../config/dbConnectPostgres.js";
import type {CreateUserDTO,IUserRepository,UserData,UserPermissionData,UserProfileData,UpdateUserDTO} from "./IUsuarioRepository.js";

export class PostgresUserRepository implements IUserRepository {

    async findByEmail(email: string): Promise<UserData | null> {

        return await prisma.user.findUnique({
            where: { email },
            select: {
                id: true,
                nome: true,
                email: true,
                senha: true
            }
        });
    }

    async findById(id: string): Promise<UserPermissionData | null> {

        return await prisma.user.findUnique({
            where: { id },
            select: {
                id: true,
                admin: true
            }
        });
    }

    async create(data: CreateUserDTO): Promise<UserData> {

        return await prisma.user.create({
            data: {
                nome: data.nome,
                email: data.email,
                senha: data.senha
            },
            select: {
                id: true,
                nome: true,
                email: true,
                senha: true
            }
        });
    }

    async findProfileById(
        id: string
    ): Promise<UserProfileData | null> {

        return await prisma.user.findUnique({
            where: { id },
            select: {
                id: true,
                nome: true,
                email: true,
                admin: true
            }
        });
    }

    async findCredentialsById(
        id: string
    ): Promise<UserData | null> {

        return await prisma.user.findUnique({
            where: { id },
            select: {
                id: true,
                nome: true,
                email: true,
                senha: true
            }
        });
    }

    async updateProfile(
        id: string,
        data: UpdateUserDTO
    ): Promise<UserProfileData | null> {

        try {

            return await prisma.user.update({
                where: { id },
                data: {
                    ...(data.nome !== undefined
                        ? { nome: data.nome }
                        : {}),

                    ...(data.email !== undefined
                        ? { email: data.email }
                        : {})
                },
                select: {
                    id: true,
                    nome: true,
                    email: true,
                    admin: true
                }
            });

        } catch (error) {

            if (
                typeof error === "object" &&
                error !== null &&
                "code" in error &&
                error.code === "P2025"
            ) {
                return null;
            }

            throw error;
        }
    }

    async updatePassword(
        id: string,
        senha: string
    ): Promise<boolean> {

        const resultado = await prisma.user.updateMany({
            where: { id },
            data: {
                senha,
                resetTokenHash: null,
                resetTokenExpiresAt: null
            }
        });

        return resultado.count > 0;
    }

    async delete(id: string): Promise<boolean> {

        const resultado = await prisma.user.deleteMany({
            where: { id }
        });

        return resultado.count > 0;
    }

    async saveResetToken(
        id: string,
        tokenHash: string,
        expiresAt: Date
    ): Promise<void> {

        await prisma.user.update({
            where: { id },
            data: {
                resetTokenHash: tokenHash,
                resetTokenExpiresAt: expiresAt
            }
        });
    }

    async clearResetToken(id: string): Promise<void> {

        await prisma.user.updateMany({
            where: { id },
            data: {
                resetTokenHash: null,
                resetTokenExpiresAt: null
            }
        });
    }

    async resetPassword(
        tokenHash: string,
        novaSenha: string
    ): Promise<boolean> {

        const resultado = await prisma.user.updateMany({
            where: {
                resetTokenHash: tokenHash,
                resetTokenExpiresAt: {
                    gt: new Date()
                }
            },
            data: {
                senha: novaSenha,
                resetTokenHash: null,
                resetTokenExpiresAt: null
            }
        });

        return resultado.count > 0;
    }
}