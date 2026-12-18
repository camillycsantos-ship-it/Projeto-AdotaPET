import type { IAdocaoRepository, AdocaoDTO, ResultadoAdocao } from "./IAdocaoRepository.js";
export declare class MongoAdocaoRepository implements IAdocaoRepository {
    listarPorUsuario(usuarioId: string): Promise<AdocaoDTO[]>;
    cadastrar(usuarioId: string, animalId: string): Promise<ResultadoAdocao>;
}
//# sourceMappingURL=MongoAdocaoRepository.d.ts.map