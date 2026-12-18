import type { IAdocaoRepository, AdocaoDTO, ResultadoAdocao } from "./IAdocaoRepository.js";
export declare class PostgresAdocaoRepository implements IAdocaoRepository {
    listarPorUsuario(usuarioId: string): Promise<AdocaoDTO[]>;
    cadastrar(usuarioId: string, animalId: string): Promise<ResultadoAdocao>;
}
//# sourceMappingURL=PostgresAdocaoRepository.d.ts.map