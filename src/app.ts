import express from "express";
import session from "express-session";
import path from "node:path";
import type { NextFunction, Request, Response } from "express";
import usuarioRoutes from "./routes/usuarioRoutes.js";
import animalRoutes from "./routes/animalRoutes.js";
import abrigoRoutes from "./routes/abrigoRoutes.js";
import { swaggerDocument } from "./docs/swagger.js";
import swaggerUi from "swagger-ui-express";

declare module "express-session" {
    interface SessionData {
        userId?: string;
    }
}

const isProduction = process.env.NODE_ENV === "production";
const sessionSecret = process.env.SESSION_SECRET;

if (!sessionSecret && isProduction) {
    throw new Error("SESSION_SECRET não definido. Defina a variável de ambiente antes de iniciar em produção.");
}

const publicDir = path.resolve("public");

const app = express();

if (isProduction) {
    // Necessário para o cookie "secure" funcionar atrás de proxy/load balancer (Render, Heroku, Nginx...)
    app.set("trust proxy", 1);
}

app.use(express.static(publicDir));
app.use(express.json({ limit: "100kb" }));
app.set("json spaces", 2);
app.use(session({
    secret: sessionSecret || "dev-session-secret-change-before-deploy",
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        sameSite: "lax",
        secure: isProduction,
        maxAge: 24 * 60 * 60 * 1000
    }
}));

app.use(usuarioRoutes);
app.use(animalRoutes);
app.use(abrigoRoutes);

app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.get("/", (req: Request, res: Response) => {
    res.status(200).sendFile("index.html", { root: publicDir });
});

app.get("/conta", (req: Request, res: Response) => {
    res.status(200).sendFile("conta.html", { root: publicDir });
});

app.get("/minha-conta", (req: Request, res: Response) => {
    if (!req.session.userId) {
        return res.redirect("/login");
    }

    return res.status(200).sendFile("minha-conta.html", { root: publicDir });
});

app.get("/cadastro", (req: Request, res: Response) => {
    res.status(200).sendFile("cadastro.html", { root: publicDir });
});

app.get("/login", (req: Request, res: Response) => {
    res.status(200).sendFile("login.html", { root: publicDir });
});

app.get("/abrigos", (req: Request, res: Response) => {
    res.status(200).sendFile("abrigos.html", { root: publicDir });
});

app.get("/contact", (req: Request, res: Response) => {
    res.status(200).sendFile("contact.html", { root: publicDir });
});

app.get("/animais", (req: Request, res: Response) => {
    res.status(200).sendFile("animais.html", { root: publicDir });
});

// Rota inexistente (deve ficar depois de todas as rotas)
app.use((req: Request, res: Response) => {
    res.status(404).json({ mensagem: "Rota não encontrada." });
});

// Tratamento centralizado de erros (deve ser o último middleware)
app.use((erro: unknown, req: Request, res: Response, _next: NextFunction) => {
    if (erro instanceof SyntaxError && "status" in erro && erro.status === 400) {
        return res.status(400).json({ mensagem: "JSON inválido no corpo da requisição." });
    }

    console.error("Erro não tratado: ", erro);
    return res.status(500).json({ mensagem: "Erro interno do servidor." });
});

export default app;
