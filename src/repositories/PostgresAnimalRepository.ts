import  prisma  from "../config/dbConnectPostgres.js";
import type { IAnimalRepository, AnimalDTO, FiltroAnimalDTO } from "./IAnimalRepository.js";
import type { Prisma } from "../generated/prisma/client.js";

const PRISMA_RECORD_NOT_FOUND = "P2025";

function formatarAnimal<T extends { id: string }>(animal: T) {
    return {
        ...animal,
        _id: animal.id
    };
}

function registroNaoEncontrado(error: unknown): boolean {
    return (
        typeof error === "object" &&
        error !== null &&
        (error as { code?: string }).code === PRISMA_RECORD_NOT_FOUND
    );
}

function limparDados(dados: Partial<AnimalDTO>): Prisma.AnimalUpdateInput {
    const { id: _id, ...resto } = dados;
    return Object.fromEntries(
        Object.entries(resto).filter(([, valor]) => valor !== undefined)
    ) as Prisma.AnimalUpdateInput;
}

export class PostgresAnimalRepository implements IAnimalRepository {

    async listar() {
        const animais = await prisma.animal.findMany();

    return animais.map(formatarAnimal);
}

async buscaPorId(id: string) {
    const animal = await prisma.animal.findUnique({
        where: { id }
    });

    return animal ? formatarAnimal(animal) : null;
}

    async buscaPorFiltro(filtros: FiltroAnimalDTO) {

    const where: {
        situacao?: string;
        idade?: number;
        especie?: {
            contains: string;
            mode: "insensitive";
        };
    } = {};

    if (filtros.disponibilidade) {
        where.situacao = filtros.disponibilidade;
    }

    if (filtros.anos !== undefined) {
        where.idade = filtros.anos;
    }

    if (filtros.animal) {
        where.especie = {
            contains: filtros.animal,
            mode: "insensitive"
        };
    }

    const animais = await prisma.animal.findMany({ where });

    return animais.map(formatarAnimal);
}
        async cadastrar(dados: AnimalDTO, userId?: string) {

    if (!userId) {
        throw new Error(
            "O ID do usuário é obrigatório para cadastrar um animal."
        );
    }

    return await prisma.$transaction(async (tx) => {

        await tx.$queryRaw`
            SELECT set_config(
                'app.current_user_id',
                ${userId},
                true
            )
        `;

        return await tx.animal.create({
            data: {
                nome: dados.nome,
                especie: dados.especie,
                idade: dados.idade,
                situacao: dados.situacao,
                userId: userId,
                ...(dados.cover !== undefined
                    ? { cover: dados.cover }
                    : {}),
            },
        });
    });
}

    async atualizar(id: string, dados: AnimalDTO) {
        try {
            return await prisma.animal.update({
                where: { id },
                data: limparDados(dados),
            });
        } catch (error) {
            if (registroNaoEncontrado(error)) return null;
            throw error;
        }
    }

    async atualizarParcialmente(id: string, dados: Partial<AnimalDTO>) {
        try {
            return await prisma.animal.update({
                where: { id },
                data: limparDados(dados),
            });
        } catch (error) {
            if (registroNaoEncontrado(error)) return null;
            throw error;
        }
    }

    async deletar(id: string) {
        try {
            await prisma.animal.delete({ where: { id } });
            return true;
        } catch (error) {
            if (registroNaoEncontrado(error)) return false;
            throw error;
        }
    }
}