import type { Request, Response } from "express";
import type { IAbrigoRepository } from "../repositories/IAbrigoRepository.js";
declare class AbrigoController {
    private abrigoRepository;
    constructor(abrigoRepository: IAbrigoRepository);
    listar: (_req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
    cadastrar: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
    atualizar: (req: Request<{
        id: string;
    }>, res: Response) => Promise<Response<any, Record<string, any>>>;
    atualizarParcialmente: (req: Request<{
        id: string;
    }>, res: Response) => Promise<Response<any, Record<string, any>>>;
    deletar: (req: Request<{
        id: string;
    }>, res: Response) => Promise<Response<any, Record<string, any>>>;
}
export default AbrigoController;
//# sourceMappingURL=abrigoControler.d.ts.map