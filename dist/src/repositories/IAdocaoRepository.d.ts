export type StatusAdocao = "Em processo" | "Adotado";
export interface AdocaoDTO {
    animalId: string;
    nome: string;
    especie: string;
    idade: number;
    cover?: string;
    status: StatusAdocao;
}
export type ResultadoAdocao = "sucesso" | "usuario_nao_encontrado" | "animal_nao_encontrado" | "animal_indisponivel" | "adocao_existente";
export interface IAdocaoRepository {
    listarPorUsuario(usuarioId: string): Promise<AdocaoDTO[]>;
    cadastrar(usuarioId: string, animalId: string): Promise<ResultadoAdocao>;
}
//# sourceMappingURL=IAdocaoRepository.d.ts.map