export interface CreateUserDTO {
    nome: string;
    email: string;
    senha: string;
}
export interface UserData {
    id: string;
    nome: string;
    email: string;
    senha: string;
    adocoes: Adocao;
    createAd: Date;
}

export interface Adocao {
    adocao: UserData;
}

export interface IUserRepository {
    findByEmail(email: string): Promise<UserData | null >;
    create(date: CreateUserDTO): Promise<UserData>;
}