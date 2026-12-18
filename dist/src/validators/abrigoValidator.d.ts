import { z } from "zod";
export declare const criarAbrigoValidator: z.ZodObject<{
    nome: z.ZodString;
    endereco: z.ZodObject<{
        rua: z.ZodString;
        bairro: z.ZodString;
        numero: z.ZodNumber;
        complemento: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>;
    avaliacao: z.ZodNumber;
}, z.core.$strip>;
export declare const atualizarAbrigoValidator: z.ZodObject<{
    nome: z.ZodOptional<z.ZodString>;
    endereco: z.ZodOptional<z.ZodObject<{
        rua: z.ZodString;
        bairro: z.ZodString;
        numero: z.ZodNumber;
        complemento: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
    avaliacao: z.ZodOptional<z.ZodNumber>;
}, z.core.$strip>;
//# sourceMappingURL=abrigoValidator.d.ts.map