import mongoose from "mongoose";
declare const Usuario: mongoose.Model<{
    nome: string;
    email: string;
    senha: string;
    adocoes: mongoose.Types.DocumentArray<{
        animal: mongoose.Types.ObjectId;
        status: "Em processo" | "Adotado";
    } & mongoose.DefaultTimestampProps, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        animal: mongoose.Types.ObjectId;
        status: "Em processo" | "Adotado";
    } & mongoose.DefaultTimestampProps, {}, {}> & {
        animal: mongoose.Types.ObjectId;
        status: "Em processo" | "Adotado";
    } & mongoose.DefaultTimestampProps>;
    admin: boolean;
    resetTokenHash?: string | null;
    resetTokenExpiresAt?: NativeDate | null;
} & mongoose.DefaultTimestampProps, {}, {}, {
    id: string;
}, mongoose.Document<unknown, {}, {
    nome: string;
    email: string;
    senha: string;
    adocoes: mongoose.Types.DocumentArray<{
        animal: mongoose.Types.ObjectId;
        status: "Em processo" | "Adotado";
    } & mongoose.DefaultTimestampProps, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        animal: mongoose.Types.ObjectId;
        status: "Em processo" | "Adotado";
    } & mongoose.DefaultTimestampProps, {}, {}> & {
        animal: mongoose.Types.ObjectId;
        status: "Em processo" | "Adotado";
    } & mongoose.DefaultTimestampProps>;
    admin: boolean;
    resetTokenHash?: string | null;
    resetTokenExpiresAt?: NativeDate | null;
} & mongoose.DefaultTimestampProps, {
    id: string;
}, {
    timestamps: true;
}> & Omit<{
    nome: string;
    email: string;
    senha: string;
    adocoes: mongoose.Types.DocumentArray<{
        animal: mongoose.Types.ObjectId;
        status: "Em processo" | "Adotado";
    } & mongoose.DefaultTimestampProps, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        animal: mongoose.Types.ObjectId;
        status: "Em processo" | "Adotado";
    } & mongoose.DefaultTimestampProps, {}, {}> & {
        animal: mongoose.Types.ObjectId;
        status: "Em processo" | "Adotado";
    } & mongoose.DefaultTimestampProps>;
    admin: boolean;
    resetTokenHash?: string | null;
    resetTokenExpiresAt?: NativeDate | null;
} & mongoose.DefaultTimestampProps & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, mongoose.Schema<any, mongoose.Model<any, any, any, any, any, any, any>, {}, {}, {}, {}, {
    timestamps: true;
}, {
    nome: string;
    email: string;
    senha: string;
    adocoes: mongoose.Types.DocumentArray<{
        animal: mongoose.Types.ObjectId;
        status: "Em processo" | "Adotado";
    } & mongoose.DefaultTimestampProps, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        animal: mongoose.Types.ObjectId;
        status: "Em processo" | "Adotado";
    } & mongoose.DefaultTimestampProps, {}, {}> & {
        animal: mongoose.Types.ObjectId;
        status: "Em processo" | "Adotado";
    } & mongoose.DefaultTimestampProps>;
    admin: boolean;
    resetTokenHash?: string | null;
    resetTokenExpiresAt?: NativeDate | null;
} & mongoose.DefaultTimestampProps, mongoose.Document<unknown, {}, {
    nome: string;
    email: string;
    senha: string;
    adocoes: mongoose.Types.DocumentArray<{
        animal: mongoose.Types.ObjectId;
        status: "Em processo" | "Adotado";
    } & mongoose.DefaultTimestampProps, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        animal: mongoose.Types.ObjectId;
        status: "Em processo" | "Adotado";
    } & mongoose.DefaultTimestampProps, {}, {}> & {
        animal: mongoose.Types.ObjectId;
        status: "Em processo" | "Adotado";
    } & mongoose.DefaultTimestampProps>;
    admin: boolean;
    resetTokenHash?: string | null;
    resetTokenExpiresAt?: NativeDate | null;
} & mongoose.DefaultTimestampProps, {
    id: string;
}, Omit<mongoose.DefaultSchemaOptions, "timestamps"> & {
    timestamps: true;
}> & Omit<{
    nome: string;
    email: string;
    senha: string;
    adocoes: mongoose.Types.DocumentArray<{
        animal: mongoose.Types.ObjectId;
        status: "Em processo" | "Adotado";
    } & mongoose.DefaultTimestampProps, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        animal: mongoose.Types.ObjectId;
        status: "Em processo" | "Adotado";
    } & mongoose.DefaultTimestampProps, {}, {}> & {
        animal: mongoose.Types.ObjectId;
        status: "Em processo" | "Adotado";
    } & mongoose.DefaultTimestampProps>;
    admin: boolean;
    resetTokenHash?: string | null;
    resetTokenExpiresAt?: NativeDate | null;
} & mongoose.DefaultTimestampProps & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, unknown, {
    nome: string;
    email: string;
    senha: string;
    adocoes: mongoose.Types.DocumentArray<{
        animal: mongoose.Types.ObjectId;
        status: "Em processo" | "Adotado";
        createdAt: NativeDate;
        updatedAt: NativeDate;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        animal: mongoose.Types.ObjectId;
        status: "Em processo" | "Adotado";
        createdAt: NativeDate;
        updatedAt: NativeDate;
    }, {}, {}> & {
        animal: mongoose.Types.ObjectId;
        status: "Em processo" | "Adotado";
        createdAt: NativeDate;
        updatedAt: NativeDate;
    }>;
    admin: boolean;
    resetTokenHash?: string | null;
    resetTokenExpiresAt?: NativeDate | null;
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>, {
    nome: string;
    email: string;
    senha: string;
    adocoes: mongoose.Types.DocumentArray<{
        animal: mongoose.Types.ObjectId;
        status: "Em processo" | "Adotado";
        createdAt: NativeDate;
        updatedAt: NativeDate;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        animal: mongoose.Types.ObjectId;
        status: "Em processo" | "Adotado";
        createdAt: NativeDate;
        updatedAt: NativeDate;
    }, {}, {}> & {
        animal: mongoose.Types.ObjectId;
        status: "Em processo" | "Adotado";
        createdAt: NativeDate;
        updatedAt: NativeDate;
    }>;
    admin: boolean;
    resetTokenHash?: string | null;
    resetTokenExpiresAt?: NativeDate | null;
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
} & Required<{
    _id: mongoose.Types.ObjectId;
}>>;
export default Usuario;
//# sourceMappingURL=Usuario.d.ts.map