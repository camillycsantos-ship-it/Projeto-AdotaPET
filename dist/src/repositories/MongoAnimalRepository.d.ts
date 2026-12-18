import type { IAnimalRepository, AnimalDTO, FiltroAnimalDTO } from "./IAnimalRepository.js";
export declare class MongoAnimalRepository implements IAnimalRepository {
    listar(): Promise<(import("mongoose").Document<unknown, {}, import("../models/Animal.js").Animal, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<import("../models/Animal.js").Animal & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>)[]>;
    buscaPorId(id: string): Promise<(import("mongoose").Document<unknown, {}, import("../models/Animal.js").Animal, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<import("../models/Animal.js").Animal & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>) | null>;
    buscaPorFiltro(filtros: FiltroAnimalDTO): Promise<(import("mongoose").Document<unknown, {}, import("../models/Animal.js").Animal, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<import("../models/Animal.js").Animal & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>)[]>;
    cadastrar(dados: AnimalDTO): Promise<import("mongoose").Document<unknown, {}, import("../models/Animal.js").Animal, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<import("../models/Animal.js").Animal & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>>;
    atualizar(id: string, dados: AnimalDTO): Promise<(import("mongoose").Document<unknown, {}, import("../models/Animal.js").Animal, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<import("../models/Animal.js").Animal & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>) | null>;
    atualizarParcialmente(id: string, dados: Partial<AnimalDTO>): Promise<(import("mongoose").Document<unknown, {}, import("../models/Animal.js").Animal, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<import("../models/Animal.js").Animal & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>) | null>;
    deletar(id: string): Promise<boolean>;
}
//# sourceMappingURL=MongoAnimalRepository.d.ts.map