import { z } from "zod";
export const criarUsuarioValidator = z.object({
    nome: z.string().min(1, "O nome do usuário deve ter pelo menos 1 caractere."),
    email: z.email("Informe um e-mail válido."),
    senha: z.string().min(6, "A senha do usuário deve ter pelo menos 6 caracteres."),
}).strict();
export const atualizarPerfilValidator = z.object({
    nome: z.string().min(1, "O nome do usuário deve ter pelo menos 1 caractere."),
    email: z.email("Informe um e-mail válido."),
}).strict();
export const atualizarEmailValidator = z.object({
    email: z.email("Informe um e-mail válido."),
}).strict();
export const atualizarUsuarioValidator = criarUsuarioValidator.partial();
//# sourceMappingURL=usuarioValidador.js.map