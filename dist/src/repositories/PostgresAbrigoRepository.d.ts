import type { IAbrigoRepository, AbrigoDTO } from "./IAbrigoRepository.js";
export declare class PostgresAbrigoRepository implements IAbrigoRepository {
    listar(): Promise<AbrigoDTO[]>;
    buscaPorId(id: string): Promise<AbrigoDTO | null>;
    cadastrar(dados: AbrigoDTO): Promise<AbrigoDTO>;
    atualizar(id: string, dados: AbrigoDTO): Promise<AbrigoDTO | null>;
    atualizarParcialmente(id: string, dados: Partial<AbrigoDTO>): Promise<AbrigoDTO | null>;
    deletar(id: string): Promise<boolean>;
}
//# sourceMappingURL=PostgresAbrigoRepository.d.ts.map