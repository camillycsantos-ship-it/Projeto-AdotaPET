import express from "express";
import session from "express-session";
import path from "node:path";
import usuarioRoutes from "./routes/usuarioRoutes.js";
import animalRoutes from "./routes/animalRoutes.js";
import abrigoRoutes from "./routes/abrigoRoutes.js";
import { swaggerDocument } from "./docs/swagger.js";
import swaggerUi from "swagger-ui-express";
import cors from "cors";
import helmet from "helmet";
import { notFoundHandler, errorHandler } from "./middlewares/errorHandler.js";
const isProduction = process.env.NODE_ENV === "production";
const sessionSecret = process.env.SESSION_SECRET;
if (!sessionSecret && isProduction) {
    throw new Error("SESSION_SECRET não definido. Defina a variável de ambiente antes de iniciar em produção.");
}
const publicDir = path.resolve("public");
const app = express();
//app.use(helmet());
app.use(helmet({
    contentSecurityPolicy: {
        directives: {
            scriptSrc: ["'self'", "'unsafe-inline'"],
            scriptSrcAttr: ["'unsafe-inline'"],
            imgSrc: ["'self'", "data:", "https:"],
        },
    },
}));
const allowedOrigins = process.env.CORS_ORIGIN
    ? process.env.CORS_ORIGIN.split(",").map((origin) => origin.trim()) : "*";
app.use(cors({
    origin: allowedOrigins,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
}));
if (isProduction) {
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
app.get("/", (req, res) => {
    res.status(200).sendFile("index.html", { root: publicDir });
});
app.get("/conta", (req, res) => {
    res.status(200).sendFile("conta.html", { root: publicDir });
});
app.get("/minha-conta", (req, res) => {
    if (!req.session.userId) {
        return res.redirect("/login");
    }
    return res.status(200).sendFile("minha-conta.html", { root: publicDir });
});
app.get("/cadastro", (req, res) => {
    res.status(200).sendFile("cadastro.html", { root: publicDir });
});
app.get("/recuperar-senha", (req, res) => { res.status(200).sendFile("recuperar-senha.html", { root: publicDir }); });
app.get("/redefinir-senha", (req, res) => { res.status(200).sendFile("redefinir-senha.html", { root: publicDir }); });
app.get("/login", (req, res) => {
    res.status(200).sendFile("login.html", { root: publicDir });
});
app.get("/abrigos", (req, res) => {
    res.status(200).sendFile("abrigos.html", { root: publicDir });
});
app.get("/contact", (req, res) => {
    res.status(200).sendFile("contact.html", { root: publicDir });
});
app.get("/animais", (req, res) => {
    res.status(200).sendFile("animais.html", { root: publicDir });
});
app.use((req, res) => {
    res.status(404).json({ mensagem: "Rota não encontrada." });
});
app.use(notFoundHandler);
app.use(errorHandler);
export default app;
//# sourceMappingURL=app.js.map