import prisma from "../config/dbConnectPostgres.js";
import type { IAbrigoRepository, AbrigoDTO, EnderecoDTO } from "./IAbrigoRepository.js";

const PRISMA_RECORD_NOT_FOUND = "P2025";

function registroNaoEncontrado(error: unknown): boolean {
    return (
        typeof error === "object" &&
        error !== null &&
        (error as { code?: string }).code === PRISMA_RECORD_NOT_FOUND
    );
}

function formatarAbrigo(abrigos: {
    id: string;
    nome: string;
    rua: string;
    bairro: string;
    numero: number;
    complemento: string | null;
    avaliacao: number;
}): AbrigoDTO {
    const endereco: EnderecoDTO = {
        rua: abrigos.rua,
        bairro: abrigos.bairro,
        numero: abrigos.numero,
    };

    if (abrigos.complemento !== null) {
        endereco.complemento = abrigos.complemento;
    }

    return {
        id: abrigos.id,
        nome: abrigos.nome,
        endereco,
        avaliacao: abrigos.avaliacao,
    };
}

export class PostgresAbrigoRepository implements IAbrigoRepository {
    async listar(): Promise<AbrigoDTO[]> {
        const abrigos = await prisma.abrigo.findMany({
            orderBy: { nome: "asc" },
        });

        return abrigos.map(formatarAbrigo);
    }

    async buscaPorId(id: string): Promise<AbrigoDTO | null> {
        const abrigo = await prisma.abrigo.findUnique({
            where: { id },
        });

        return abrigo ? formatarAbrigo(abrigo) : null;
    }

    async cadastrar(dados: AbrigoDTO): Promise<AbrigoDTO> {
        const abrigo = await prisma.abrigo.create({
            data: {
                nome: dados.nome,
                rua: dados.endereco.rua,
                bairro: dados.endereco.bairro,
                numero: dados.endereco.numero,
                ...(dados.endereco.complemento !== undefined
                    ? { complemento: dados.endereco.complemento }
                    : {}),
                avaliacao: dados.avaliacao,
            },
        });

        return formatarAbrigo(abrigo);
    }

    async atualizar(id: string, dados: AbrigoDTO): Promise<AbrigoDTO | null> {
        try {
            const abrigo = await prisma.abrigo.update({
                where: { id },
                data: {
                    nome: dados.nome,
                    rua: dados.endereco.rua,
                    bairro: dados.endereco.bairro,
                    numero: dados.endereco.numero,
                    ...(dados.endereco.complemento !== undefined
                        ? { complemento: dados.endereco.complemento }
                        : {}),
                    avaliacao: dados.avaliacao,
                },
            });

            return formatarAbrigo(abrigo);
        } catch (error) {
            if (registroNaoEncontrado(error)) return null;
            throw error;
        }
    }

    async atualizarParcialmente(
        id: string,
        dados: Partial<AbrigoDTO>,
    ): Promise<AbrigoDTO | null> {
        try {
            const data: {
                nome?: string;
                rua?: string;
                bairro?: string;
                numero?: number;
                complemento?: string;
                avaliacao?: number;
            } = {};

            if (dados.nome !== undefined) data.nome = dados.nome;
            if (dados.avaliacao !== undefined) data.avaliacao = dados.avaliacao;
            if (dados.endereco?.rua !== undefined) data.rua = dados.endereco.rua;
            if (dados.endereco?.bairro !== undefined) data.bairro = dados.endereco.bairro;
            if (dados.endereco?.numero !== undefined) data.numero = dados.endereco.numero;
            if (dados.endereco?.complemento !== undefined) {
                data.complemento = dados.endereco.complemento;
            }

            const abrigo = await prisma.abrigo.update({
                where: { id },
                data,
            });

            return formatarAbrigo(abrigo);
        } catch (error) {
            if (registroNaoEncontrado(error)) return null;
            throw error;
        }
    }

    async deletar(id: string): Promise<boolean> {
        try {
            await prisma.abrigo.delete({
                where: { id },
            });
            return true;
        } catch (error) {
            if (registroNaoEncontrado(error)) return false;
            throw error;
        }
    }
}