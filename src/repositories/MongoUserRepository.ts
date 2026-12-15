import Usuario from "../models/Usuario.js";
import type { CreateUserDTO, IUserRepository, UserData } from "./IUsuarioRepository.js";

export class MongoUserRepository implements IUserRepository {
    async findByEmail(email: string): Promise<UserData | null> {
        const usuario = await Usuario.findOne({ email })
            .select("nome email senha")
            .lean();

        if (!usuario) return null;

        return {
            id: usuario._id.toString(),
            nome: usuario.nome,
            email: usuario.email,
            senha: usuario.senha,
        };
    }

    async create(data: CreateUserDTO): Promise<UserData> {
        const usuario = await Usuario.create(data);

        return {
            id: usuario._id.toString(),
            nome: usuario.nome,
            email: usuario.email,
            senha: usuario.senha,
        };
    }
}