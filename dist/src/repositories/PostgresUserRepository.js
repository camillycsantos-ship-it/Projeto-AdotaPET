import prisma from "../config/dbConnectPostgres.js";
export class PostgresUserRepository {
    async findByEmail(email) {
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
    async findById(id) {
        return await prisma.user.findUnique({
            where: { id },
            select: {
                id: true,
                admin: true
            }
        });
    }
    async create(data) {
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
    async findProfileById(id) {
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
    async findCredentialsById(id) {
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
    async updateProfile(id, data) {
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
        }
        catch (error) {
            if (typeof error === "object" &&
                error !== null &&
                "code" in error &&
                error.code === "P2025") {
                return null;
            }
            throw error;
        }
    }
    async updatePassword(id, senha) {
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
    async delete(id) {
        const resultado = await prisma.user.deleteMany({
            where: { id }
        });
        return resultado.count > 0;
    }
    async saveResetToken(id, tokenHash, expiresAt) {
        await prisma.user.update({
            where: { id },
            data: {
                resetTokenHash: tokenHash,
                resetTokenExpiresAt: expiresAt
            }
        });
    }
    async clearResetToken(id) {
        await prisma.user.updateMany({
            where: { id },
            data: {
                resetTokenHash: null,
                resetTokenExpiresAt: null
            }
        });
    }
    async resetPassword(tokenHash, novaSenha) {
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
//# sourceMappingURL=PostgresUserRepository.js.map