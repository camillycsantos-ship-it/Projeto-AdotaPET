import type { Request, Response } from "express";
import type { IAnimalRepository } from "../repositories/IAnimalRepository.js";
declare class AnimalController {
    private animalRepository;
    constructor(animalRepository: IAnimalRepository);
    listar(req: Request, res: Response): Promise<void>;
    buscarPorId(req: Request<{
        id: string;
    }>, res: Response): Promise<void>;
    buscaPorFiltro(req: Request, res: Response): Promise<void>;
    cadastrar(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    atualizar(req: Request<{
        id: string;
    }, {}>, res: Response): Promise<Response<any, Record<string, any>>>;
    atualizarParcialmente(req: Request<{
        id: string;
    }>, res: Response): Promise<void>;
    deletar(req: Request<{
        id: string;
    }>, res: Response): Promise<Response<any, Record<string, any>>>;
}
export default AnimalController;
//# sourceMappingURL=animalControler.d.ts.map