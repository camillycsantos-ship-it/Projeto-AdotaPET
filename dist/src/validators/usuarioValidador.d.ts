import { z } from "zod";
export declare const criarUsuarioValidator: z.ZodObject<{
    nome: z.ZodString;
    email: z.ZodEmail;
    senha: z.ZodString;
}, z.core.$strict>;
export declare const atualizarPerfilValidator: z.ZodObject<{
    nome: z.ZodString;
    email: z.ZodEmail;
}, z.core.$strict>;
export declare const atualizarEmailValidator: z.ZodObject<{
    email: z.ZodEmail;
}, z.core.$strict>;
export declare const atualizarUsuarioValidator: z.ZodObject<{
    nome: z.ZodOptional<z.ZodString>;
    email: z.ZodOptional<z.ZodEmail>;
    senha: z.ZodOptional<z.ZodString>;
}, z.core.$strict>;
//# sourceMappingURL=usuarioValidador.d.ts.map