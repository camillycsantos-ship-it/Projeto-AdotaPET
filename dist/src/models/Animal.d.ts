import mongoose from "mongoose";
import type { Document } from "mongoose";
export declare const SITUACOES_ANIMAL: readonly ["Disponivel", "Em processo", "Adotado"];
export type SituacaoAnimal = (typeof SITUACOES_ANIMAL)[number];
export interface Animal extends Document {
    nome: string;
    especie: string;
    idade: number;
    situacao: SituacaoAnimal;
    cover: string;
    createdAt: Date;
    updatedAt: Date;
}
declare const Animal: mongoose.Model<Animal, {}, {}, {
    id: string;
}, mongoose.Document<unknown, {}, Animal, {
    id: string;
}, mongoose.DefaultSchemaOptions> & Omit<Animal & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, mongoose.Schema<Animal, mongoose.Model<Animal, any, any, any, any, any, Animal & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, Animal, mongoose.Document<unknown, {}, Animal, {
    id: string;
}, mongoose.DefaultSchemaOptions> & Omit<Animal & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, {
    nome?: mongoose.SchemaDefinitionProperty<string, Animal, mongoose.Document<unknown, {}, Animal, {
        id: string;
    }, mongoose.DefaultSchemaOptions> & Omit<Animal & Required<{
        _id: mongoose.Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & mongoose.HydratedDocumentOverrides<{
        id: string;
    }>>;
    _id?: mongoose.SchemaDefinitionProperty<mongoose.Types.ObjectId, Animal, mongoose.Document<unknown, {}, Animal, {
        id: string;
    }, mongoose.DefaultSchemaOptions> & Omit<Animal & Required<{
        _id: mongoose.Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & mongoose.HydratedDocumentOverrides<{
        id: string;
    }>>;
    createdAt?: mongoose.SchemaDefinitionProperty<Date, Animal, mongoose.Document<unknown, {}, Animal, {
        id: string;
    }, mongoose.DefaultSchemaOptions> & Omit<Animal & Required<{
        _id: mongoose.Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & mongoose.HydratedDocumentOverrides<{
        id: string;
    }>>;
    updatedAt?: mongoose.SchemaDefinitionProperty<Date, Animal, mongoose.Document<unknown, {}, Animal, {
        id: string;
    }, mongoose.DefaultSchemaOptions> & Omit<Animal & Required<{
        _id: mongoose.Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & mongoose.HydratedDocumentOverrides<{
        id: string;
    }>>;
    especie?: mongoose.SchemaDefinitionProperty<string, Animal, mongoose.Document<unknown, {}, Animal, {
        id: string;
    }, mongoose.DefaultSchemaOptions> & Omit<Animal & Required<{
        _id: mongoose.Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & mongoose.HydratedDocumentOverrides<{
        id: string;
    }>>;
    idade?: mongoose.SchemaDefinitionProperty<number, Animal, mongoose.Document<unknown, {}, Animal, {
        id: string;
    }, mongoose.DefaultSchemaOptions> & Omit<Animal & Required<{
        _id: mongoose.Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & mongoose.HydratedDocumentOverrides<{
        id: string;
    }>>;
    situacao?: mongoose.SchemaDefinitionProperty<"Em processo" | "Adotado" | "Disponivel", Animal, mongoose.Document<unknown, {}, Animal, {
        id: string;
    }, mongoose.DefaultSchemaOptions> & Omit<Animal & Required<{
        _id: mongoose.Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & mongoose.HydratedDocumentOverrides<{
        id: string;
    }>>;
    cover?: mongoose.SchemaDefinitionProperty<string, Animal, mongoose.Document<unknown, {}, Animal, {
        id: string;
    }, mongoose.DefaultSchemaOptions> & Omit<Animal & Required<{
        _id: mongoose.Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & mongoose.HydratedDocumentOverrides<{
        id: string;
    }>>;
}, Animal>, Animal & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}>;
export default Animal;
//# sourceMappingURL=Animal.d.ts.map