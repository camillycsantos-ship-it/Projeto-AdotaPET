import type { Request, Response, NextFunction } from "express";
import { z } from "zod";
export declare function validarDados(validador: z.ZodType): (req: Request, res: Response, next: NextFunction) => void;
//# sourceMappingURL=dataValidator.d.ts.map