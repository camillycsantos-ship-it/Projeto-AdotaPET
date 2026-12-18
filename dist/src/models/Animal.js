import mongoose from "mongoose";
export const SITUACOES_ANIMAL = ["Disponivel", "Em processo", "Adotado"];
const animalSchema = new mongoose.Schema({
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
//# sourceMappingURL=Animal.js.map