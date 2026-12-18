import type { IAnimalRepository, AnimalDTO, FiltroAnimalDTO } from "./IAnimalRepository.js";
export declare class PostgresAnimalRepository implements IAnimalRepository {
    listar(): Promise<({
        nome: string;
        userId: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        especie: string;
        idade: number;
        situacao: string;
        cover: string;
    } & {
        _id: string;
    })[]>;
    buscaPorId(id: string): Promise<({
        nome: string;
        userId: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        especie: string;
        idade: number;
        situacao: string;
        cover: string;
    } & {
        _id: string;
    }) | null>;
    buscaPorFiltro(filtros: FiltroAnimalDTO): Promise<({
        nome: string;
        userId: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        especie: string;
        idade: number;
        situacao: string;
        cover: string;
    } & {
        _id: string;
    })[]>;
    cadastrar(dados: AnimalDTO, userId?: string): Promise<{
        nome: string;
        userId: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        especie: string;
        idade: number;
        situacao: string;
        cover: string;
    }>;
    atualizar(id: string, dados: AnimalDTO): Promise<{
        nome: string;
        userId: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        especie: string;
        idade: number;
        situacao: string;
        cover: string;
    } | null>;
    atualizarParcialmente(id: string, dados: Partial<AnimalDTO>): Promise<{
        nome: string;
        userId: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        especie: string;
        idade: number;
        situacao: string;
        cover: string;
    } | null>;
    deletar(id: string): Promise<boolean>;
}
//# sourceMappingURL=PostgresAnimalRepository.d.ts.map