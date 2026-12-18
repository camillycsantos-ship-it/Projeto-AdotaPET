import prisma from "../config/dbConnectPostgres.js";
const PRISMA_RECORD_NOT_FOUND = "P2025";
function registroNaoEncontrado(error) {
    return (typeof error === "object" &&
        error !== null &&
        error.code === PRISMA_RECORD_NOT_FOUND);
}
function formatarAbrigo(abrigos) {
    const endereco = {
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
export class PostgresAbrigoRepository {
    async listar() {
        const abrigos = await prisma.abrigo.findMany({
            orderBy: { nome: "asc" },
        });
        return abrigos.map(formatarAbrigo);
    }
    async buscaPorId(id) {
        const abrigo = await prisma.abrigo.findUnique({
            where: { id },
        });
        return abrigo ? formatarAbrigo(abrigo) : null;
    }
    async cadastrar(dados) {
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
    async atualizar(id, dados) {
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
        }
        catch (error) {
            if (registroNaoEncontrado(error))
                return null;
            throw error;
        }
    }
    async atualizarParcialmente(id, dados) {
        try {
            const data = {};
            if (dados.nome !== undefined)
                data.nome = dados.nome;
            if (dados.avaliacao !== undefined)
                data.avaliacao = dados.avaliacao;
            if (dados.endereco?.rua !== undefined)
                data.rua = dados.endereco.rua;
            if (dados.endereco?.bairro !== undefined)
                data.bairro = dados.endereco.bairro;
            if (dados.endereco?.numero !== undefined)
                data.numero = dados.endereco.numero;
            if (dados.endereco?.complemento !== undefined) {
                data.complemento = dados.endereco.complemento;
            }
            const abrigo = await prisma.abrigo.update({
                where: { id },
                data,
            });
            return formatarAbrigo(abrigo);
        }
        catch (error) {
            if (registroNaoEncontrado(error))
                return null;
            throw error;
        }
    }
    async deletar(id) {
        try {
            await prisma.abrigo.delete({
                where: { id },
            });
            return true;
        }
        catch (error) {
            if (registroNaoEncontrado(error))
                return false;
            throw error;
        }
    }
}
//# sourceMappingURL=PostgresAbrigoRepository.js.map