import type { Request, Response } from "express";
import Usuario from "../models/Usuario.js";
import mongoose from "mongoose";
import Animal from "../models/Animal.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import crypto from "node:crypto";
import type { IUserRepository } from "../repositories/IUsuarioRepository.js";

export class UsuarioController{

    private userRepository: IUserRepository;
    constructor(userRepository: IUserRepository) {
        this.userRepository = userRepository;
    }

    register = async (req: Request, res: Response): Promise<Response> => {
        try{
            const { nome, email, senha } = req.body;

            if(!nome || !email || !senha){
                return res.status(400).json({
                    mensagem: "Todos os campos são obrigatórios."
                });
            }
            if(senha.length < 6){
                return res.status(400).json({
                    mensagem: "A senha deve ter no mínimo 6 caracteres."
                });
            }
            const patternEmail = String(email).trim().toLowerCase();
            const userAlreadyExists = await this.userRepository.findByEmail(patternEmail);
            if(userAlreadyExists){
                return res.status(400).json({
                    mensagem: "Este e-mail já está cadastrado."
                });
            }

            const saltRounds = 10;
            const senhaHash = await bcrypt.hash(senha, saltRounds);
            const createUser = await this.userRepository.create({
                nome: String(nome).trim(),
                email: patternEmail,
                senha: senhaHash,
            });
            return res.status(201).json({
                mensagem: "Usuário cadastrado com sucesso.",
                user: {
                    id: createUser.id,
                    nome: createUser.nome,
                    email: createUser.email,
                }
            });
        }catch (error) {
            console.error("Erro ao cadastrar usuário:", error);
            return res.status(400).json({
                mensagem: "Não foi possível cadastrar o usuário."
            });
        }
    }
        login = async (req: Request, res: Response): Promise<Response> => {
            try{
                const { email, senha } = req.body;

                if(!email || !senha ){
                    return res.status(400).json({
                        mensagem: "Email e senha são obrigatórios."
                    });
                }

                const patternEmail = String(email).trim().toLowerCase();

                const user = await this.userRepository.findByEmail(patternEmail);

                if(!user){
                    return res.status(400).json({
                        mensagem: "Email ou senha inválidos."
                    });
                }

                const isPasswordValid = await bcrypt.compare(
                    String(senha),
                    user.senha
                );

                if(!isPasswordValid){
                    return res.status(401).json({
                        mensagem: "Email ou senha inválidos."
                    })
                }

                req.session.userId = user.id;

                const jwtSecret = process.env.JWT_SECRET;

                if(!jwtSecret){
                    console.error("JWT_SECRET não encontrado.")
                    return res.status(500).json({
                        mensagem: "Erro de configuração interna do servidor."
                    })
                }
                const token = jwt.sign(
                    {
                        sub: user.id,
                        email: user.email,
                    },

                    jwtSecret, {
                        expiresIn: "15m",
                    }
                );
                return res.status(200).json({
                    mensagem: "Login realizado com sucesso!",
                    token,
                    user:{
                        id: user.id,
                        nome: user.nome,
                        email: user.email
                    },
                });
            }catch(error){
                console.error("Erro ao realizar login.", error);
                return res.status(500).json({
                    message: "Erro interno ao realizar login."
                })
            }
        }

    static async listarConta (req: Request, res: Response) {
        if (!req.session.userId) {
            return res.status(404).json({ mensagem: "Faça login para acessar sua conta." });
        }
        try {
            const usuario = await Usuario.findById(req.session.userId);
        if (!usuario) {
            return res.status(404).json({ mensagem: "Usuário não encontrado." });
        }
            const animais = await Animal.find({
                _id: { $in: usuario.adocoes.map((adocao) => adocao.animal) }
        }).select("nome especie idade situacao").lean();
            const adocoes = usuario.adocoes.flatMap((adocao) => {
            const animal = animais.find((item) => item._id.toString() === adocao.animal.toString());
        if (!animal) {
            return [];
        }
            return [{
                status: animal.situacao === "Adotado" ? "Adotado" : adocao.status,
                animal: {
                    nome: animal.nome,
                    especie: animal.especie,
                    idade: animal.idade
                }
            }];
        });
        return res.status(201).json({ id: usuario._id.toString(), nome: usuario.nome, email: usuario.email, adocoes });
        }catch (error) {
            console.error("Erro ao carregar conta:", error);
            return res.status(400).json({ mensagem: "Não foi possível carregar sua conta." });
        }
    }

    static async sessao (req: Request, res: Response) {
        if (!req.session.userId) {
            return res.status(404).json({ mensagem: "Nenhum usuário autenticado." });
        }

        try {
            const usuario = await Usuario.findById(req.session.userId).select("nome admin");
            if (!usuario) {
                return res.status(404).json({ mensagem: "Usuário não encontrado." });
            }

            return res.status(201).json({ nome: usuario.nome, admin: Boolean(usuario.admin) });
        } catch (error) {
            console.error("Erro ao verificar sessão:", error);
            return res.status(404).json({ mensagem: "Não foi possível verificar a sessão." });
        }
    }

    static async buscarConta (req: Request<{id: string}>, res: Response) {
            const { id } = req.params;
        if (!mongoose.isValidObjectId(id)) {
                return res.status(400).json({ mensagem: "ID inválido." });
            }
        try {
            const usuario = await Usuario.findById(id).select("nome email");
        if (!usuario) {
            return res.status(400).json({ mensagem: "Usuário não encontrado." });
        }
            return res.status(201).json(usuario);
        }catch (error) {
            console.error("Erro ao buscar usuário:", error);
            return res.status(400).json({ mensagem: "Erro ao buscar usuário." });
        }
    }


    static async logout (req: Request, res: Response) {
        req.session.destroy((error) => {
        if (error) {
            return res.status(404).json({ mensagem: "Não foi possível sair da conta." });
        }
            res.clearCookie("connect.sid");
            return res.status(201).json({ mensagem: "Sessão encerrada." });
        });
    }

    static async adocaoUsuario (req: Request, res: Response) {
        if (!req.session.userId) {
                return res.status(404).json({ mensagem: "Faça login para demonstrar interesse." });
            }
            const { animalId } = req.body;
        if (typeof animalId !== "string" || !mongoose.isValidObjectId(animalId)) {
            return res.status(400).json({ mensagem: "Animal informado é inválido." });
        }
        try {
            const usuario = await Usuario.findById(req.session.userId);
        if (!usuario) {
            return res.status(404).json({ mensagem: "Usuário não encontrado." });
        }
        if (usuario.adocoes.some((adocao) => adocao.animal.toString() === animalId)) {
            return res.status(404).json({ mensagem: "Você já demonstrou interesse neste animal." });
        }
        const animal = await Animal.findOneAndUpdate(
            { _id: animalId, situacao: "Disponivel" },
            { situacao: "Em processo" },
            { new: true }
        );
        
        if (!animal) {
            return res.status(404).json({ mensagem: "Este animal não está mais disponível." });
        }
            usuario.adocoes.push({ animal: animal._id, status: "Em processo" });
                await usuario.save();
                return res.status(201).json({ mensagem: "Interesse registrado. A adoção está em processo." });
        }catch (error) {
                console.error("Erro ao registrar adoção:", error);
                return res.status(404).json({ mensagem: "Não foi possível registrar seu interesse." });
        }
    }

    static async atualizarPerfil (req: Request, res: Response) {
        if (!req.session.userId) {
            return res.status(404).json({ mensagem: "Faça login para atualizar sua conta." });
        }

        const { nome, email } = req.body;
        if (
            typeof nome !== "string" || !nome.trim() ||
            typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
        ) {
            return res.status(400).json({ mensagem: "Informe um nome e um e-mail válidos." });
        }

        try {
            const usuario = await Usuario.findByIdAndUpdate(
                req.session.userId,
                { $set: { nome: nome.trim(), email: email.trim().toLowerCase() } },
                { new: true, runValidators: true }
            ).select("nome email");

            if (!usuario) {
                return res.status(404).json({ mensagem: "Usuário não encontrado." });
            }

            return res.status(201).json({
                mensagem: "Perfil atualizado com sucesso.",
                usuario
            });
        } catch (error) {
            if (typeof error === "object" && error !== null && "code" in error && error.code === 11000) {
                return res.status(404).json({ mensagem: "Este e-mail já está cadastrado." });
            }

            console.error("Erro ao atualizar perfil:", error);
            return res.status(404).json({ mensagem: "Não foi possível atualizar o perfil." });
        }
    }

    static async atualizarEmail (req: Request<{ id: string }>, res: Response) {
        const { id } = req.params;
        const email = req.body.email;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(404).json({ mensagem: "ID inválido." });
    }

        if (typeof email !== "string" || !email.trim()) {
            return res.status(404).json({ mensagem: "Informe um e-mail válido." });
    }

        try {
            const usuario = await Usuario.findByIdAndUpdate(
                id,
                { $set: { email: email.trim() } },
                { new: true, runValidators: true }
        ).select("nome email");

        if (!usuario) {
            return res.status(404).json({ mensagem: "Usuário não encontrado." });
        }

        return res.status(201).json({
            mensagem: "E-mail atualizado com sucesso.",
            usuario
        });
        }catch (error) {
            return res.status(404).json({ mensagem: "Não foi possível atualizar o e-mail." });
    }
}

    static async deletarUsuario (req: Request<{ id: string }>, res: Response) {
        const { id } = req.params;
        if (!mongoose.isValidObjectId(id)) {
            return res.status(404).json({ erro: "ID informado possui formato inválido." });
    }
        try {
            const usuarioRemovido = await Usuario.findByIdAndDelete(id);
            if (!usuarioRemovido) {
            return res.status(404).json({ erro: "Usuario não encontrado." });
        }
        if (id === req.session.userId) {
            return req.session.destroy(() => {
                res.clearCookie("connect.sid");
                return res.status(201).json({ mensagem: "Sua conta foi excluída." });
            });
        }
        return res.status(200).json({ mensagem: "Usuario deletado com sucesso." });
        }catch(error){
            console.error("Erro ao deletar usuario:", error);
            return res.status(404).json({ erro: "Não foi possível deletar o usuario." });
        }
    }

    static async alterarSenha (req: Request, res: Response) {
        if (!req.session.userId) return res.status(401).json({ mensagem: "Faça login para alterar sua senha." });
        const { senhaAtual, novaSenha } = req.body;
        if (typeof senhaAtual !== "string" || typeof novaSenha !== "string" || novaSenha.length < 6) {
            return res.status(400).json({ mensagem: "Informe a senha atual e uma nova senha com pelo menos 6 caracteres." });
        }
        try {
            const usuario = await Usuario.findById(req.session.userId);
            if (!usuario) return res.status(404).json({ mensagem: "Usuário não encontrado." });
            if (!(await bcrypt.compare(senhaAtual, usuario.senha))) {
                return res.status(400).json({ mensagem: "A senha atual está incorreta." });
            }
            usuario.senha = await bcrypt.hash(novaSenha, 10);
            await usuario.save();
            return res.status(200).json({ mensagem: "Senha alterada com sucesso." });
        } catch (error) {
            console.error("Erro ao alterar senha:", error);
            return res.status(500).json({ mensagem: "Não foi possível alterar a senha." });
        }
    }

    static async solicitarRecuperacaoSenha (req: Request, res: Response) {
        const email = typeof req.body.email === "string" ? req.body.email.trim().toLowerCase() : "";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            return res.status(400).json({ mensagem: "Informe um e-mail válido." });
        }
        const apiKey = process.env.RESEND_API_KEY;
        const from = process.env.RESEND_FROM_EMAIL;
        if (!apiKey || !from) {
            return res.status(503).json({ mensagem: "A recuperação por e-mail ainda não está configurada. Configure RESEND_API_KEY e RESEND_FROM_EMAIL no servidor." });
        }
        try {
            const usuario = await Usuario.findOne({ email });
            // Resposta genérica para não revelar se o e-mail está cadastrado.
            if (!usuario) return res.status(200).json({ mensagem: "Se o e-mail estiver cadastrado, você receberá as instruções de recuperação." });
            const token = crypto.randomBytes(32).toString("hex");
            usuario.set({
                resetTokenHash: crypto.createHash("sha256").update(token).digest("hex"),
                resetTokenExpiresAt: new Date(Date.now() + 30 * 60 * 1000)
            });
            await usuario.save();
            const baseUrl = (process.env.APP_BASE_URL || `${req.protocol}://${req.get("host")}`).replace(/\/$/, "");
            const resetUrl = `${baseUrl}/redefinir-senha?token=${token}`;
            const response = await fetch("https://api.resend.com/emails", {
                method: "POST",
                headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
                body: JSON.stringify({
                    from, to: [email], subject: "Redefinição de senha - AdotaPET",
                    html: `<p>Recebemos uma solicitação para redefinir sua senha.</p><p><a href="${resetUrl}">Clique aqui para criar uma nova senha</a>.</p><p>O link expira em 30 minutos. Se não foi você, ignore este e-mail.</p>`
                })
            });
            if (!response.ok) {
                usuario.set({ resetTokenHash: undefined, resetTokenExpiresAt: undefined });
                await usuario.save();
                console.error("Falha no envio do e-mail de recuperação:", await response.text());
                return res.status(502).json({ mensagem: "Não foi possível enviar o e-mail agora. Tente novamente mais tarde." });
            }
            return res.status(200).json({ mensagem: "Se o e-mail estiver cadastrado, você receberá as instruções de recuperação." });
        } catch (error) {
            console.error("Erro ao solicitar recuperação de senha:", error);
            return res.status(500).json({ mensagem: "Não foi possível solicitar a recuperação de senha." });
        }
    }

    static async redefinirSenha (req: Request, res: Response) {
        const { token, senha } = req.body;
        if (typeof token !== "string" || typeof senha !== "string" || senha.length < 6) {
            return res.status(400).json({ mensagem: "Link inválido ou senha com menos de 6 caracteres." });
        }
        try {
            const hash = crypto.createHash("sha256").update(token).digest("hex");
            const usuario = await Usuario.findOne({ resetTokenHash: hash, resetTokenExpiresAt: { $gt: new Date() } });
            if (!usuario) return res.status(400).json({ mensagem: "Link de recuperação inválido ou expirado. Solicite outro." });
            usuario.senha = await bcrypt.hash(senha, 10);
            usuario.set({ resetTokenHash: undefined, resetTokenExpiresAt: undefined });
            await usuario.save();
            return res.status(200).json({ mensagem: "Senha redefinida com sucesso. Faça login com sua nova senha." });
        } catch (error) {
            console.error("Erro ao redefinir senha:", error);
            return res.status(500).json({ mensagem: "Não foi possível redefinir sua senha." });
        }
    }

}

export default UsuarioController;