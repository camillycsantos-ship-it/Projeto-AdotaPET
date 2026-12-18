import Animal from "../models/Animal.js";
import { SITUACOES_ANIMAL } from "../models/Animal.js";
function validarSituacao(situacao) {
    if (!SITUACOES_ANIMAL.includes(situacao)) {
        throw new Error(`Situação de animal inválida: "${situacao}".`);
    }
    return situacao;
}
export class MongoAnimalRepository {
    async listar() {
        return await Animal.find({});
    }
    async buscaPorId(id) {
        return await Animal.findById(id);
    }
    async buscaPorFiltro(filtros) {
        const filtro = {};
        if (filtros.disponibilidade)
            filtro.situacao = filtros.disponibilidade;
        if (filtros.anos)
            filtro.idade = filtros.anos;
        if (filtros.animal) {
            filtro.especie = { $regex: filtros.animal, $options: "i" };
        }
        return await Animal.find(filtro);
    }
    async cadastrar(dados) {
        return await Animal.create({
            nome: dados.nome,
            especie: dados.especie,
            idade: dados.idade,
            ...(dados.cover !== undefined ? { cover: dados.cover } : {}),
            situacao: validarSituacao(dados.situacao)
        });
    }
    async atualizar(id, dados) {
        return await Animal.findByIdAndUpdate(id, { $set: {
                nome: dados.nome,
                especie: dados.especie,
                idade: dados.idade,
                situacao: validarSituacao(dados.situacao),
                ...(dados.cover !== undefined ? { cover: dados.cover } : {}),
            } }, { new: true });
    }
    async atualizarParcialmente(id, dados) {
        const atualizacao = {};
        if (dados.nome !== undefined)
            atualizacao.nome = dados.nome;
        if (dados.especie !== undefined)
            atualizacao.especie = dados.especie;
        if (dados.idade !== undefined)
            atualizacao.idade = dados.idade;
        if (dados.situacao !== undefined) {
            atualizacao.situacao = validarSituacao(dados.situacao);
        }
        if (dados.cover !== undefined)
            atualizacao.cover = dados.cover;
        return await Animal.findByIdAndUpdate(id, { $set: atualizacao }, { new: true });
    }
    async deletar(id) {
        const animalDeletado = await Animal.findByIdAndDelete(id);
        return Boolean(animalDeletado);
    }
}
//# sourceMappingURL=MongoAnimalRepository.js.map