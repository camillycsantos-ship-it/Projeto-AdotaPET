import mongoose from "mongoose";
export interface Endereco {
    rua: string;
    bairro: string;
    numero: number;
    complemento?: string;
}
export interface Abrigo {
    nome: string;
    endereco: Endereco;
    avaliacao: number;
}
declare const Abrigo: mongoose.Model<Abrigo, {}, {}, {
    id: string;
}, mongoose.Document<unknown, {}, Abrigo, {
    id: string;
}, mongoose.DefaultSchemaOptions> & Omit<Abrigo & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, mongoose.Schema<Abrigo, mongoose.Model<Abrigo, any, any, any, any, any, Abrigo & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, Abrigo, mongoose.Document<unknown, {}, Abrigo, {
    id: string;
}, mongoose.DefaultSchemaOptions> & Omit<Abrigo & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, {
    nome?: mongoose.SchemaDefinitionProperty<string, Abrigo, mongoose.Document<unknown, {}, Abrigo, {
        id: string;
    }, mongoose.DefaultSchemaOptions> & Omit<Abrigo & {
        _id: mongoose.Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & mongoose.HydratedDocumentOverrides<{
        id: string;
    }>>;
    endereco?: mongoose.SchemaDefinitionProperty<Endereco, Abrigo, mongoose.Document<unknown, {}, Abrigo, {
        id: string;
    }, mongoose.DefaultSchemaOptions> & Omit<Abrigo & {
        _id: mongoose.Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & mongoose.HydratedDocumentOverrides<{
        id: string;
    }>>;
    avaliacao?: mongoose.SchemaDefinitionProperty<number, Abrigo, mongoose.Document<unknown, {}, Abrigo, {
        id: string;
    }, mongoose.DefaultSchemaOptions> & Omit<Abrigo & {
        _id: mongoose.Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & mongoose.HydratedDocumentOverrides<{
        id: string;
    }>>;
}, Abrigo>, Abrigo & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>;
export default Abrigo;
//# sourceMappingURL=Abrigo.d.ts.map