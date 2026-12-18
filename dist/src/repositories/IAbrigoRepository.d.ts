export interface EnderecoDTO {
    rua: string;
    bairro: string;
    numero: number;
    complemento?: string;
}
export interface AbrigoDTO {
    id?: string;
    nome: string;
    endereco: EnderecoDTO;
    avaliacao: number;
}
export interface IAbrigoRepository {
    listar(): Promise<AbrigoDTO[]>;
    buscaPorId(id: string): Promise<AbrigoDTO | null>;
    cadastrar(dados: AbrigoDTO): Promise<AbrigoDTO>;
    atualizar(id: string, dados: AbrigoDTO): Promise<AbrigoDTO | null>;
    atualizarParcialmente(id: string, dados: Partial<AbrigoDTO>): Promise<AbrigoDTO | null>;
    deletar(id: string): Promise<boolean>;
}
//# sourceMappingURL=IAbrigoRepository.d.ts.map