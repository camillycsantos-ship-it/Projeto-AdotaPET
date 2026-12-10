import mongoose from "mongoose";
import type { Document } from "mongoose";

export const SITUACOES_ANIMAL = ["Disponivel", "Em processo", "Adotado"] as const;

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

const animalSchema = new mongoose.Schema<Animal>({

    nome: {
        type: String,
        required: true,
        trim: true
    },

    especie: {
        type: String,
        required: true,
        trim: true
    },

    idade: {
        type: Number,
        required: true,
        min: 0,
        validate: {
            validator: Number.isInteger,
            message: "A idade deve ser um número inteiro."
        }
    },

    situacao: {
        type: String,
        enum: SITUACOES_ANIMAL,
        default: "Disponivel"
    },

    cover: { type: String, default: "https://placehold.co/300x450?text=No+Cover" },

}, { timestamps: true });

const Animal = mongoose.model("Animal", animalSchema);

export default Animal;
