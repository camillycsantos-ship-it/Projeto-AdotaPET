import mongoose from "mongoose";

async function conectaNaDatabase(): Promise<typeof mongoose.connection> {

    const dbURI = process.env.MONGODB_URL;

    if(!dbURI){
        throw new Error(
            "Variável MONGODB_URL não encontrada no arquivo .env",
        );
    }

    await mongoose.connect(dbURI, {
        serverSelectionTimeoutMS: 10000,
    });

    return mongoose.connection;
}

export default conectaNaDatabase;
