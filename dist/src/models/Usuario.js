import mongoose from "mongoose";
const adocaoSchema = new mongoose.Schema({
    animal: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Animal",
        required: true
    },
    status: {
        type: String,
        enum: ["Em processo", "Adotado"],
        default: "Em processo",
        required: true
    }
}, { _id: false, timestamps: true });
const usuarioSchema = new mongoose.Schema({
    nome: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },
    senha: {
        type: String,
        required: true
    },
    adocoes: {
        type: [adocaoSchema],
        default: []
    },
    admin: {
        type: Boolean,
        default: false
    },
    resetTokenHash: { type: String },
    resetTokenExpiresAt: { type: Date }
}, { timestamps: true });
const Usuario = mongoose.model("Usuario", usuarioSchema);
export default Usuario;
//# sourceMappingURL=Usuario.js.map