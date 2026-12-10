import "dotenv/config";
import { PrismaClient } from "../generated/prisma/client.js";
import { PrismaPg } from "@prisma/adapter-pg";
import pg from "pg";

const connectionString = process.env.POSTGRES_URL;

if (!connectionString) {
    throw new Error(
        "Variável POSTGRES_URL não encontrada no arquivo .env",
    );
}

const pool = new pg.Pool({ connectionString });

// Sem este listener, um erro em uma conexão ociosa do pool derruba o processo
pool.on("error", (erro) => {
    console.error("Erro inesperado no pool do PostgreSQL: ", erro);
});

const adapter = new PrismaPg(pool);

export const prisma = new PrismaClient({ adapter });

export default prisma;
