import "dotenv/config";
import app from "./src/app.js";

const port = Number(process.env.PORT) || 3000;
const dbType = (process.env.DB_TYPE || "mongo").toLowerCase();

type DesconectarBanco = () => Promise<void>;

// Só importa a configuração do banco escolhido: assim o Prisma não exige
// DATABASE_URL quando o projeto está rodando com MongoDB (e vice-versa).
async function conectarBanco(): Promise<DesconectarBanco> {
    if (dbType === "postgre") {
        const { default: prisma } = await import("./src/config/dbConnectPostgres.js");

        await prisma.$connect();
        console.log("Conexão com o PostgreSQL realizada com sucesso!");

        return () => prisma.$disconnect();
    }

    if (dbType === "mongo") {
        const { default: conectaNaDatabase } = await import("./src/config/dbConnect.js");

        const conexao = await conectaNaDatabase();
        console.log("Conexão com o banco de dados MongoDB realizada com sucesso!");

        conexao.on("error", (erro) => {
            console.error("Erro na conexão com o MongoDB: ", erro);
        });

        return () => conexao.close();
    }

    throw new Error(`DB_TYPE inválido: "${dbType}". Use "mongo" ou "postgre".`);
}

async function inicializarServidor() {
    try {
        const desconectarBanco = await conectarBanco();

        const servidor = app.listen(port, () => {
            console.log(`Servidor em execução na porta ${port} utilizando [${dbType.toUpperCase()}]...`);
        });

        servidor.on("error", (erro) => {
            console.error("Erro no servidor HTTP: ", erro);
            process.exit(1);
        });

        const encerrar = (sinal: string) => {
            console.log(`${sinal} recebido. Encerrando servidor...`);

            servidor.close(async () => {
                try {
                    await desconectarBanco();
                    process.exit(0);
                } catch (erro) {
                    console.error("Erro ao desconectar do banco de dados: ", erro);
                    process.exit(1);
                }
            });
        };

        process.on("SIGINT", () => encerrar("SIGINT"));
        process.on("SIGTERM", () => encerrar("SIGTERM"));
    } catch (erro) {
        console.error("Falha ao inicializar o servidor ou Banco de Dados: ", erro);
        process.exit(1);
    }
}

inicializarServidor();
