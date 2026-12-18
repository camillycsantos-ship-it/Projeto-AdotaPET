import mongoose from "mongoose";
import Usuario from "../models/Usuario.js";
import Animal from "../models/Animal.js";
import type {IAdocaoRepository,AdocaoDTO,ResultadoAdocao} from "./IAdocaoRepository.js";

export class MongoAdocaoRepository implements IAdocaoRepository {

    async listarPorUsuario(usuarioId: string): Promise<AdocaoDTO[]> {

        if (!mongoose.isValidObjectId(usuarioId)) {
            return [];
        }

        const usuario = await Usuario.findById(usuarioId);

        if (!usuario) return [];

        const animais = await Animal.find({
            _id: {
                $in: usuario.adocoes.map(adocao => adocao.animal)
            }
        });

        const adocoes: AdocaoDTO[] = [];

        for (const adocao of usuario.adocoes) {

            const animal = animais.find(
                item => String(item._id) === String(adocao.animal)
            );

            if (!animal) continue;

            adocoes.push({
                animalId: String(animal._id),
                nome: animal.nome,
                especie: animal.especie,
                idade: animal.idade,
                cover: animal.cover,
                status: animal.situacao === "Adotado"
                    ? "Adotado"
                    : adocao.status as AdocaoDTO["status"]
            });
        }

        return adocoes;
    }

    async cadastrar(
        usuarioId: string,
        animalId: string
    ): Promise<ResultadoAdocao> {

        if (!mongoose.isValidObjectId(usuarioId)) {
            return "usuario_nao_encontrado";
        }

        if (!mongoose.isValidObjectId(animalId)) {
            return "animal_nao_encontrado";
        }

        const session = await mongoose.startSession();

        try {

            return await session.withTransaction(
                async (): Promise<ResultadoAdocao> => {

                    const usuario = await Usuario.findById(
                        usuarioId
                    ).session(session);

                    if (!usuario) {
                        return "usuario_nao_encontrado";
                    }

                    const animal = await Animal.findById(
                        animalId
                    ).session(session);

                    if (!animal) {
                        return "animal_nao_encontrado";
                    }

                    const adocaoExistente = usuario.adocoes.some(
                        adocao =>
                            String(adocao.animal) === animalId
                    );

                    if (adocaoExistente) {
                        return "adocao_existente";
                    }

                    const animalAtualizado =
                        await Animal.findOneAndUpdate(
                            {
                                _id: animalId,
                                situacao: "Disponivel"
                            },
                            {
                                $set: {
                                    situacao: "Em processo"
                                }
                            },
                            {
                                new: true,
                                session
                            }
                        );

                    if (!animalAtualizado) {
                        return "animal_indisponivel";
                    }

                    usuario.adocoes.push({
                        animal: new mongoose.Types.ObjectId(animalId),
                        status: "Em processo"
                    });

                    await usuario.save({ session });

                    return "sucesso";
                }
            );

        } finally {
            await session.endSession();
        }
    }
}