import prisma from "../config/dbConnectPostgres.js";
export class PostgresAdocaoRepository {
    async listarPorUsuario(usuarioId) {
        const adocoes = await prisma.adocao.findMany({
            where: {
                usuarioId
            },
            include: {
                animal: true
            }
        });
        return adocoes.map(adocao => ({
            animalId: adocao.animal.id,
            nome: adocao.animal.nome,
            especie: adocao.animal.especie,
            idade: adocao.animal.idade,
            cover: adocao.animal.cover,
            status: adocao.animal.situacao === "Adotado"
                ? "Adotado"
                : adocao.status
        }));
    }
    async cadastrar(usuarioId, animalId) {
        return await prisma.$transaction(async (tx) => {
            await tx.$queryRaw `
                    SELECT set_config(
                    'app.current_user_id',
                    ${usuarioId},
                    true)`;
            const usuario = await tx.user.findUnique({
                where: {
                    id: usuarioId
                }
            });
            if (!usuario) {
                return "usuario_nao_encontrado";
            }
            const animal = await tx.animal.findUnique({
                where: {
                    id: animalId
                }
            });
            if (!animal) {
                return "animal_nao_encontrado";
            }
            const adocaoExistente = await tx.adocao.findFirst({
                where: {
                    usuarioId,
                    animalId
                }
            });
            if (adocaoExistente) {
                return "adocao_existente";
            }
            const animalAtualizado = await tx.animal.updateMany({
                where: {
                    id: animalId,
                    situacao: "Disponivel"
                },
                data: {
                    situacao: "Em processo"
                }
            });
            if (animalAtualizado.count === 0) {
                return "animal_indisponivel";
            }
            await tx.adocao.create({
                data: {
                    usuarioId,
                    animalId,
                    status: "Em processo"
                }
            });
            return "sucesso";
        });
    }
}
//# sourceMappingURL=PostgresAdocaoRepository.js.map