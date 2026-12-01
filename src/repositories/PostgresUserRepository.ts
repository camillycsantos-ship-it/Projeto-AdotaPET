import prisma from "../config/dbConnectPostgres.js";
import type { CreateUserDTO, IUserRepository, UserData } from "./IUsuarioRepository.js";

export class PostgresUserRepository implements IUserRepository {
    async findByEmail(email: string): Promise<UserData | null> {
        const user = await prisma.user.findUnique({
            where: { email },
        });

        return user;
    }

    async create(data: CreateUserDTO): Promise<UserData> {
        const user = await prisma.user.create({
            data: {
                nome: data.nome,
                email: data.email,
                senha: data.senha,
            }
        });

        return user;
    }
}