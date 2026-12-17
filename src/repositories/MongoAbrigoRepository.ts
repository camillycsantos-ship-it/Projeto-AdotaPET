import Abrigo from "../models/Abrigo.js";
import type {AbrigoDTO,EnderecoDTO,IAbrigoRepository,} from "./IAbrigoRepository.js";

interface AbrigoRecord {
    _id: { toString(): string };
    nome: string;
    endereco: {
        rua: string;
        bairro: string;
        numero: number;
        complemento?: string;
    };
    avaliacao: number;
}

function formatarAbrigo(abrigo: AbrigoRecord): AbrigoDTO {
    const endereco: EnderecoDTO = {
        rua: abrigo.endereco.rua,
        bairro: abrigo.endereco.bairro,
        numero: abrigo.endereco.numero,
    };

    if (abrigo.endereco.complemento !== undefined) {
        endereco.complemento = abrigo.endereco.complemento;
    }

    return {
        id: abrigo._id.toString(),
        nome: abrigo.nome,
        endereco,
        avaliacao: abrigo.avaliacao,
    };
}

export class MongoAbrigoRepository implements IAbrigoRepository {
    async listar(): Promise<AbrigoDTO[]> {
        const abrigos = await Abrigo.find({}).sort({ nome: 1 }).lean();
        return abrigos.map((abrigo) => formatarAbrigo(abrigo as AbrigoRecord));
    }

    async buscaPorId(id: string): Promise<AbrigoDTO | null> {
        const abrigo = await Abrigo.findById(id).lean();
        return abrigo ? formatarAbrigo(abrigo as AbrigoRecord) : null;
    }

    async cadastrar(dados: AbrigoDTO): Promise<AbrigoDTO> {
        const abrigo = await Abrigo.create({
            nome: dados.nome,
            endereco: {
                rua: dados.endereco.rua,
                bairro: dados.endereco.bairro,
                numero: dados.endereco.numero,
                ...(dados.endereco.complemento !== undefined
                    ? { complemento: dados.endereco.complemento }
                    : {}),
            },
            avaliacao: dados.avaliacao,
        });

        return formatarAbrigo(abrigo as unknown as AbrigoRecord);
    }

    async atualizar(id: string, dados: AbrigoDTO): Promise<AbrigoDTO | null> {
        const abrigo = await Abrigo.findByIdAndUpdate(
            id,
            {
                $set: {
                    nome: dados.nome,
                    endereco: {
                        rua: dados.endereco.rua,
                        bairro: dados.endereco.bairro,
                        numero: dados.endereco.numero,
                        ...(dados.endereco.complemento !== undefined
                            ? { complemento: dados.endereco.complemento }
                            : {}),
                    },
                    avaliacao: dados.avaliacao,
                },
            },
            { new: true },
        );

        return abrigo ? formatarAbrigo(abrigo as unknown as AbrigoRecord) : null;
    }

    async atualizarParcialmente(
        id: string,
        dados: Partial<AbrigoDTO>,
    ): Promise<AbrigoDTO | null> {
        const atualizacao: Record<string, unknown> = {};

        if (dados.nome !== undefined) atualizacao.nome = dados.nome;
        if (dados.avaliacao !== undefined) atualizacao.avaliacao = dados.avaliacao;
        if (dados.endereco?.rua !== undefined) {
            atualizacao["endereco.rua"] = dados.endereco.rua;
        }
        if (dados.endereco?.bairro !== undefined) {
            atualizacao["endereco.bairro"] = dados.endereco.bairro;
        }
        if (dados.endereco?.numero !== undefined) {
            atualizacao["endereco.numero"] = dados.endereco.numero;
        }
        if (dados.endereco?.complemento !== undefined) {
            atualizacao["endereco.complemento"] = dados.endereco.complemento;
        }

        const abrigo = await Abrigo.findByIdAndUpdate(
            id,
            { $set: atualizacao },
            { new: true },
        );

        return abrigo ? formatarAbrigo(abrigo as unknown as AbrigoRecord) : null;
    }

    async deletar(id: string): Promise<boolean> {
        const abrigo = await Abrigo.findByIdAndDelete(id);
        return Boolean(abrigo);
    }
}