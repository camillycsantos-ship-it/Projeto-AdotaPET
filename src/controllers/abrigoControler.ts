import type { Request, Response } from "express";
import type {IAbrigoRepository,AbrigoDTO} from "../repositories/IAbrigoRepository.js";

class AbrigoController {
    constructor(
        private abrigoRepository: IAbrigoRepository
    ) {}

    listar = async (_req: Request, res: Response) => {
        try {
            const abrigos = await this.abrigoRepository.listar();
            return res.status(200).json(abrigos);
        } catch (error) {
            console.error("Erro ao buscar abrigos:", error);
            return res.status(500).json({
                mensagem: "Não foi possível carregar os abrigos."
            });
        }
    };

    cadastrar = async (req: Request, res: Response) => {
        try {
            const novoAbrigo = await this.abrigoRepository.cadastrar(
                req.body as AbrigoDTO
            );

            return res.status(201).json(novoAbrigo);
        } catch (error) {
            console.error("Erro ao salvar abrigo:", error);
            return res.status(500).json({
                mensagem: "Não foi possível salvar o abrigo."
            });
        }
    };

    atualizar = async (req: Request<{ id: string }>,res: Response) => {
        try {
            const abrigoAtualizado =
                await this.abrigoRepository.atualizar(
                    req.params.id,
                    req.body as AbrigoDTO
                );

            if (!abrigoAtualizado) {
                return res.status(404).json({
                    mensagem: "Abrigo não encontrado."
                });
            }

            return res.status(200).json(abrigoAtualizado);
        } catch (error) {
            console.error("Erro ao atualizar abrigo:", error);
            return res.status(500).json({
                mensagem: "Não foi possível atualizar o abrigo."
            });
        }
    };

    atualizarParcialmente = async (req: Request<{ id: string }>,res: Response) => {
        try {
            const abrigoAtualizado =
                await this.abrigoRepository.atualizarParcialmente(
                    req.params.id,
                    req.body
                );

            if (!abrigoAtualizado) {
                return res.status(404).json({
                    mensagem: "Abrigo não encontrado."
                });
            }

            return res.status(200).json({
                mensagem: "Abrigo atualizado parcialmente com sucesso!",
                abrigo: abrigoAtualizado
            });
        } catch (error) {
            console.error("Erro ao atualizar abrigo:", error);
            return res.status(500).json({
                mensagem: "Não foi possível atualizar o abrigo."
            });
        }
    };

    deletar = async (req: Request<{ id: string }>, res: Response) => {
        try {
            const removido = await this.abrigoRepository.deletar(
                req.params.id
            );

            if (!removido) {
                return res.status(404).json({
                    mensagem: "Abrigo não encontrado."
                });
            }

            return res.status(200).json({
                mensagem: "Abrigo deletado com sucesso."
            });
        } catch (error) {
            console.error("Erro ao deletar abrigo:", error);
            return res.status(500).json({
                mensagem: "Não foi possível deletar o abrigo."
            });
        }
    };
}

export default AbrigoController;
