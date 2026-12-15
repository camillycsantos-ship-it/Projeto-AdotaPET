import Animal from "../models/Animal.js";
import { SITUACOES_ANIMAL } from "../models/Animal.js";
import type { SituacaoAnimal } from "../models/Animal.js";
import type { IAnimalRepository, AnimalDTO, FiltroAnimalDTO } from "./IAnimalRepository.js";

function validarSituacao(situacao: string): SituacaoAnimal {
    if (!(SITUACOES_ANIMAL as readonly string[]).includes(situacao)) {
        throw new Error(`Situação de animal inválida: "${situacao}".`);
    }

    return situacao as SituacaoAnimal;
}

export class MongoAnimalRepository implements IAnimalRepository{

    async listar() {
        return await Animal.find({});
    }

    async buscaPorId(id: string){
        return await Animal.findById(id);
    }

    async buscaPorFiltro(filtros: FiltroAnimalDTO){
        const filtro: Record<string, any> = {};
        if(filtros.disponibilidade) filtro.situacao = filtros.disponibilidade;
        if(filtros.anos) filtro.idade = filtros.anos;
        if(filtros.animal){
            filtro.especie = {$regex: filtros.animal, $options: "i"};
        }
        return await Animal.find(filtro);
    }

    async cadastrar (dados: AnimalDTO) {
        return await Animal.create({
            nome: dados.nome,
            especie: dados.especie,
            idade: dados.idade,
            ...(dados.cover !== undefined ? { cover: dados.cover}: {}),
            situacao: validarSituacao(dados.situacao)
        });
    }

    async atualizar (id: string, dados: AnimalDTO) {
        return await Animal.findByIdAndUpdate(
            id,
            {$set: {
                nome: dados.nome,
                especie: dados.especie,
                idade: dados.idade,
                situacao: validarSituacao(dados.situacao),
                ...(dados.cover !== undefined ? { cover: dados.cover } : {}),
            }},
            {new: true }
        );
    }

    async atualizarParcialmente (id: string, dados:Partial<AnimalDTO>){
        const atualizacao: {
            nome?: string;
            especie?: string;
            idade?: number;
            situacao?: SituacaoAnimal;
            cover?: string;
        } = {};

        if (dados.nome !== undefined) atualizacao.nome = dados.nome;
        if (dados.especie !== undefined) atualizacao.especie = dados.especie;
        if (dados.idade !== undefined) atualizacao.idade = dados.idade;
        if (dados.situacao !== undefined) {
            atualizacao.situacao = validarSituacao(dados.situacao);
        }
        if (dados.cover !== undefined) atualizacao.cover = dados.cover;

        return await Animal.findByIdAndUpdate(
            id,
            {$set: atualizacao },
            {new: true }
        )
    }

    async deletar (id: string){
        const animalDeletado = await Animal.findByIdAndDelete(id);
        return Boolean(animalDeletado);
    }
}