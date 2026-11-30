import 'dotenv/config';
import app from './src/app.js';
import conectaNaDatabase from './src/config/dbConnect.js';
import prisma from './src/config/dbConnectPostgres.js';

const port = process.env.PORT || 3000;
const dbType = (process.env.DB_TYPE || "mpngo").toLowerCase();

async function inicializarServidor(){

    try{

        if(dbType === "postgre"){
            await prisma.$connect();
            console.log("Conexão com o PostgreSQL realizada com sucesso")
        }else{
                const conexao = await conectaNaDatabase();

                console.log("Conexão com o banco de dados MongoDB realizada com sucesso!");

                conexao.on("error", (erro) => {
                console.error("Erro ao conectar com Banco de Dados MongoDB: ", erro);
            });
        };
    app.listen(port, () => {
    console.log("Servidor em execução na porta ${porta} utilizando [${dbType.toUpperCase()}]...")
    });
} catch (erro) {
    console.error("Falha ao inicializar o servidor ou Banco de Dados: ", erro);
}
}

inicializarServidor();