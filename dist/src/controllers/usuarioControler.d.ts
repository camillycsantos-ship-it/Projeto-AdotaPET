import type { Request, Response } from "express";
import type { IUserRepository } from "../repositories/IUsuarioRepository.js";
import type { IAdocaoRepository } from "../repositories/IAdocaoRepository.js";
export declare class UsuarioController {
    private userRepository;
    private adocaoRepository;
    constructor(userRepository: IUserRepository, adocaoRepository: IAdocaoRepository);
    register: (req: Request, res: Response) => Promise<Response>;
    login: (req: Request, res: Response) => Promise<Response>;
    listarConta: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
    sessao: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
    buscarConta: (req: Request<{
        id: string;
    }>, res: Response) => Promise<Response<any, Record<string, any>>>;
    logout: (req: Request, res: Response) => Promise<void>;
    adocaoUsuario: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
    atualizarPerfil: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
    atualizarEmail: (req: Request<{
        id: string;
    }>, res: Response) => Promise<Response<any, Record<string, any>>>;
    deletarUsuario: (req: Request<{
        id: string;
    }>, res: Response) => Promise<Response<any, Record<string, any>> | (import("express-session").Session & Partial<import("express-session").SessionData>)>;
    alterarSenha: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
    solicitarRecuperacaoSenha: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
    redefinirSenha: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
}
export default UsuarioController;
//# sourceMappingURL=usuarioControler.d.ts.map