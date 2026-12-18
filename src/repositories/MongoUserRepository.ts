import mongoose from "mongoose";
import Usuario from "../models/Usuario.js";
import type {CreateUserDTO,IUserRepository,UserData,UserPermissionData,UserProfileData,UpdateUserDTO} from "./IUsuarioRepository.js";

export class MongoUserRepository implements IUserRepository {

    async findByEmail(email: string): Promise<UserData | null> {

        const usuario = await Usuario.findOne({ email })
            .select("nome email senha")
            .lean();

        if (!usuario) return null;

        return {
            id: String(usuario._id),
            nome: usuario.nome,
            email: usuario.email,
            senha: usuario.senha
        };
    }

    async findById(id: string): Promise<UserPermissionData | null> {

        if (!mongoose.isValidObjectId(id)) return null;

        const usuario = await Usuario.findById(id)
            .select("admin")
            .lean();

        if (!usuario) return null;

        return {
            id: String(usuario._id),
            admin: usuario.admin
        };
    }

    async create(data: CreateUserDTO): Promise<UserData> {

        const usuario = await Usuario.create(data);

        return {
            id: String(usuario._id),
            nome: usuario.nome,
            email: usuario.email,
            senha: usuario.senha
        };
    }

    async findProfileById(
        id: string
    ): Promise<UserProfileData | null> {

        if (!mongoose.isValidObjectId(id)) return null;

        const usuario = await Usuario.findById(id)
            .select("nome email admin")
            .lean();

        if (!usuario) return null;

        return {
            id: String(usuario._id),
            nome: usuario.nome,
            email: usuario.email,
            admin: usuario.admin
        };
    }

    async findCredentialsById(
        id: string
    ): Promise<UserData | null> {

        if (!mongoose.isValidObjectId(id)) return null;

        const usuario = await Usuario.findById(id)
            .select("nome email senha")
            .lean();

        if (!usuario) return null;

        return {
            id: String(usuario._id),
            nome: usuario.nome,
            email: usuario.email,
            senha: usuario.senha
        };
    }

    async updateProfile(
        id: string,
        data: UpdateUserDTO
    ): Promise<UserProfileData | null> {

        if (!mongoose.isValidObjectId(id)) return null;

        const atualizacao: UpdateUserDTO = {};

        if (data.nome !== undefined) {
            atualizacao.nome = data.nome;
        }

        if (data.email !== undefined) {
            atualizacao.email = data.email;
        }

        const usuario = await Usuario.findByIdAndUpdate(
            id,
            { $set: atualizacao },
            {
                new: true,
                runValidators: true
            }
        ).select("nome email admin").lean();

        if (!usuario) return null;

        return {
            id: String(usuario._id),
            nome: usuario.nome,
            email: usuario.email,
            admin: usuario.admin
        };
    }

    async updatePassword(
        id: string,
        senha: string
    ): Promise<boolean> {

        if (!mongoose.isValidObjectId(id)) return false;

        const resultado = await Usuario.updateOne(
            { _id: id },
            {
                $set: { senha },
                $unset: {
                    resetTokenHash: "",
                    resetTokenExpiresAt: ""
                }
            }
        );

        return resultado.matchedCount > 0;
    }

    async delete(id: string): Promise<boolean> {

        if (!mongoose.isValidObjectId(id)) return false;

        const usuario = await Usuario.findByIdAndDelete(id);

        return Boolean(usuario);
    }

    async saveResetToken(
        id: string,
        tokenHash: string,
        expiresAt: Date
    ): Promise<void> {

        const resultado = await Usuario.updateOne(
            { _id: id },
            {
                $set: {
                    resetTokenHash: tokenHash,
                    resetTokenExpiresAt: expiresAt
                }
            }
        );

        if (resultado.matchedCount === 0) {
            throw new Error("Usuário não encontrado.");
        }
    }

    async clearResetToken(id: string): Promise<void> {

        await Usuario.updateOne(
            { _id: id },
            {
                $unset: {
                    resetTokenHash: "",
                    resetTokenExpiresAt: ""
                }
            }
        );
    }

    async resetPassword(
        tokenHash: string,
        novaSenha: string
    ): Promise<boolean> {

        const resultado = await Usuario.updateOne(
            {
                resetTokenHash: tokenHash,
                resetTokenExpiresAt: {
                    $gt: new Date()
                }
            },
            {
                $set: {
                    senha: novaSenha
                },
                $unset: {
                    resetTokenHash: "",
                    resetTokenExpiresAt: ""
                }
            }
        );

        return resultado.matchedCount > 0;
    }
}