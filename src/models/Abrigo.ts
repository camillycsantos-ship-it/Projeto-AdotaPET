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

const abrigoSchema = new mongoose.Schema<Abrigo>({

    nome: {
        type: String,
        required: true,
        trim: true
    },

    endereco: {
        rua: { type: String, required: true, trim: true },
        bairro: { type: String, required: true, trim: true },
        numero: {
            type: Number,
            required: true,
            min: 0,
            validate: {
                validator: Number.isInteger,
                message: "O número do endereço deve ser um número inteiro."
            }
        },
        complemento: { type: String, trim: true }
    },

    avaliacao: {
        type: Number,
        required: true,
        min: 0
    }

}, { timestamps: true });

const Abrigo = mongoose.model("Abrigo", abrigoSchema);

export default Abrigo;
