import { z } from "zod";
import { SITUACOES_ANIMAL } from "../models/Animal.js";
export const criarAnimalValidator = z.object({
    nome: z.string().min(1, "O nome do animal deve ter pelo menos 1 caractere."),
    especie: z.string().min(3, "A especie do animal deve ter pelo menos 3 caracteres."),
    idade: z.number().int().min(0, "A idade do animal não pode ser negativa."),
    situacao: z.enum(SITUACOES_ANIMAL, "Situação inválida."),
    cover: z
        .string()
        .url("A foto do animal deve ser uma URL válida.")
        .optional()
        .or(z.literal(""))
        .transform((val) => (val === "" ? undefined : val)),
});
export const atualizarAnimalValidator = criarAnimalValidator.partial();
//# sourceMappingURL=animalValidator.js.map