import { z } from "zod";
export declare const criarAnimalValidator: z.ZodObject<{
    nome: z.ZodString;
    especie: z.ZodString;
    idade: z.ZodNumber;
    situacao: z.ZodEnum<{
        "Em processo": "Em processo";
        Adotado: "Adotado";
        Disponivel: "Disponivel";
    }>;
    cover: z.ZodPipe<z.ZodUnion<[z.ZodOptional<z.ZodString>, z.ZodLiteral<"">]>, z.ZodTransform<string | undefined, string | undefined>>;
}, z.core.$strip>;
export declare const atualizarAnimalValidator: z.ZodObject<{
    nome: z.ZodOptional<z.ZodString>;
    especie: z.ZodOptional<z.ZodString>;
    idade: z.ZodOptional<z.ZodNumber>;
    situacao: z.ZodOptional<z.ZodEnum<{
        "Em processo": "Em processo";
        Adotado: "Adotado";
        Disponivel: "Disponivel";
    }>>;
    cover: z.ZodOptional<z.ZodPipe<z.ZodUnion<[z.ZodOptional<z.ZodString>, z.ZodLiteral<"">]>, z.ZodTransform<string | undefined, string | undefined>>>;
}, z.core.$strip>;
//# sourceMappingURL=animalValidator.d.ts.map