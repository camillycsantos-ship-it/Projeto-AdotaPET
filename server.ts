import "dotenv/config";
import app from "./src/app.js";
const port = Number(process.env.PORT) || 3000;
const dbType = (process.env.DB_TYPE || "mongo").toLowerCase();

type DesconectarBanco = () => Promise<void>;

async function conectarBanco(): Promise<DesconectarBanco> {
    if (dbType === "postgre") {
        const { default: prisma } = await import(
            "./src/config/dbConnectPostgres.js"
        );

        await prisma.$connect();

        console.log(
            "Conexão com o PostgreSQL realizada com sucesso!"
        );

        return async () => {
            await prisma.$disconnect();
        };
    }

    if (dbType === "mongo") {
        const { default: conectaNaDatabase } = await import(
            "./src/config/dbConnect.js"
        );

        const conexao = await conectaNaDatabase();

        console.log(
            "Conexão com o MongoDB realizada com sucesso!"
        );

        conexao.on("error", (erro) => {
            console.error("Erro na conexão com MongoDB:", erro);
        });

        return async () => {
            await conexao.close();
        };
    }

    throw new Error(
        `DB_TYPE inválido: "${dbType}". Use "mongo" ou "postgre".`
    );
}

async function inicializarServidor() {
    let desconectarBanco: DesconectarBanco | undefined;

    try {
        desconectarBanco = await conectarBanco();

        const servidor = app.listen(port, () => {
            console.log(
                `Servidor em execução na porta ${port} utilizando [${dbType.toUpperCase()}]...`
            );
        });

        servidor.on("error", async (erro) => {
            console.error("Erro no servidor HTTP:", erro);

            await desconectarBanco?.();
            process.exit(1);
        });

        let encerrando = false;

        const encerrar = (sinal: string) => {
            if (encerrando) return;
            encerrando = true;

            console.log(
                `${sinal} recebido. Encerrando servidor...`
            );

            servidor.close(async () => {
                try {
                    await desconectarBanco?.();
                    console.log("Banco de dados desconectado.");
                    process.exit(0);
                } catch (erro) {
                    console.error(
                        "Erro ao desconectar do banco:",
                        erro
                    );
                    process.exit(1);
                }
            });
        };

        process.on("SIGINT", () => encerrar("SIGINT"));
        process.on("SIGTERM", () => encerrar("SIGTERM"));

    } catch (erro) {
        console.error(
            "Falha ao inicializar o servidor ou banco de dados:",
            erro
        );

        if (desconectarBanco) {
            await desconectarBanco().catch(console.error);
        }

        process.exit(1);
    }
}

inicializarServidor();
