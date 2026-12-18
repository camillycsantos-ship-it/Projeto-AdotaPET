import { z } from "zod";
export function validarDados(validador) {
    return (req, res, next) => {
        const resultado = validador.safeParse(req.body);
        if (!resultado.success) {
            const erroFormatado = resultado.error.issues.map((erro) => ({
                campo: erro.path.join("."),
                mensagem: erro.message,
            }));
            res.status(400).json({ mensagem: "Erro de validação dos dados.", erros: erroFormatado });
            return;
        }
        req.body = resultado.data;
        next();
    };
}
//# sourceMappingURL=dataValidator.js.map