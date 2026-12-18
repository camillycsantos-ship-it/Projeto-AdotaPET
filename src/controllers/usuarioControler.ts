import type { Request, Response } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import crypto from "node:crypto";
import type { IUserRepository } from "../repositories/IUsuarioRepository.js";
import type { IAdocaoRepository } from "../repositories/IAdocaoRepository.js";

export class UsuarioController {

    constructor(
        private userRepository: IUserRepository,
        private adocaoRepository: IAdocaoRepository
) {}

    register = async (req: Request, res: Response): Promise<Response> => {
        try {
            const { nome, email, senha } = req.body;

            if (
                typeof nome !== "string" || !nome.trim() ||
                typeof email !== "string" || !email.trim() ||
                typeof senha !== "string"
            ) {
                return res.status(400).json({
                    mensagem: "Todos os campos são obrigatórios."
                });
            }

            if (senha.length < 6) {
                return res.status(400).json({
                    mensagem: "A senha deve ter no mínimo 6 caracteres."
                });
            }

            const patternEmail = email.trim().toLowerCase();

            const userAlreadyExists =
                await this.userRepository.findByEmail(patternEmail);

            if (userAlreadyExists) {
                return res.status(400).json({
                    mensagem: "Este e-mail já está cadastrado."
                });
            }

            const senhaHash = await bcrypt.hash(senha, 10);

            const createUser = await this.userRepository.create({
                nome: nome.trim(),
                email: patternEmail,
                senha: senhaHash
            });

            return res.status(201).json({
                mensagem: "Usuário cadastrado com sucesso.",
                user: {
                    id: createUser.id,
                    nome: createUser.nome,
                    email: createUser.email
                }
            });

        } catch (error) {
            console.error("Erro ao cadastrar usuário:", error);

            return res.status(400).json({
                mensagem: "Não foi possível cadastrar o usuário."
            });
        }
    };

    login = async (req: Request, res: Response): Promise<Response> => {
        try {
            const { email, senha } = req.body;

            if (!email || !senha) {
                return res.status(400).json({
                    mensagem: "Email e senha são obrigatórios."
                });
            }

            const patternEmail = String(email).trim().toLowerCase();

            const user =
                await this.userRepository.findByEmail(patternEmail);

            if (!user) {
                return res.status(401).json({
                    mensagem: "Email ou senha inválidos."
                });
            }

            const isPasswordValid = await bcrypt.compare(
                String(senha),
                user.senha
            );

            if (!isPasswordValid) {
                return res.status(401).json({
                    mensagem: "Email ou senha inválidos."
                });
            }

            const jwtSecret = process.env.JWT_SECRET;

            if (!jwtSecret) {
                console.error("JWT_SECRET não encontrado.");

                return res.status(500).json({
                    mensagem: "Erro de configuração interna do servidor."
                });
            }

            const token = jwt.sign(
                {
                    sub: user.id,
                    email: user.email
                },
                jwtSecret,
                {
                    expiresIn: "15m"
                }
            );

            await new Promise<void>((resolve, reject) => {
                req.session.regenerate(error => {
                    if (error) reject(error);
                    else resolve();
                });
            });

            req.session.userId = user.id;

            return res.status(200).json({
                mensagem: "Login realizado com sucesso!",
                token,
                user: {
                    id: user.id,
                    nome: user.nome,
                    email: user.email
                }
            });

        } catch (error) {
            console.error("Erro ao realizar login:", error);

            return res.status(500).json({
                message: "Erro interno ao realizar login."
            });
        }
    };

    listarConta = async (req: Request, res: Response) => {

        if (!req.session.userId) {
            return res.status(404).json({
                mensagem: "Faça login para acessar sua conta."
            });
        }

        try {
            const usuario = await this.userRepository.findProfileById(
                req.session.userId
            );

            if (!usuario) {
                return res.status(404).json({
                    mensagem: "Usuário não encontrado."
                });
            }

            const resultado =
                await this.adocaoRepository.listarPorUsuario(usuario.id);

            const adocoes = resultado.map(adocao => ({
                status: adocao.status,
                animal: {
                    nome: adocao.nome,
                    especie: adocao.especie,
                    idade: adocao.idade
                }
            }));

            return res.status(201).json({
                id: usuario.id,
                nome: usuario.nome,
                email: usuario.email,
                adocoes
            });

        } catch (error) {
            console.error("Erro ao carregar conta:", error);

            return res.status(400).json({
                mensagem: "Não foi possível carregar sua conta."
            });
        }
    };

    sessao = async (req: Request, res: Response) => {

        if (!req.session.userId) {
            return res.status(404).json({
                mensagem: "Nenhum usuário autenticado."
            });
        }

        try {
            const usuario = await this.userRepository.findProfileById(
                req.session.userId
            );

            if (!usuario) {
                return res.status(404).json({
                    mensagem: "Usuário não encontrado."
                });
            }

            return res.status(201).json({
                nome: usuario.nome,
                admin: Boolean(usuario.admin)
            });

        } catch (error) {
            console.error("Erro ao verificar sessão:", error);

            return res.status(404).json({
                mensagem: "Não foi possível verificar a sessão."
            });
        }
    };

    buscarConta = async (
        req: Request<{ id: string }>,
        res: Response
    ) => {

        const { id } = req.params;

        try {
            const usuario =
                await this.userRepository.findProfileById(id);

            if (!usuario) {
                return res.status(400).json({
                    mensagem: "Usuário não encontrado."
                });
            }

            return res.status(201).json({
                id: usuario.id,
                _id: usuario.id,
                nome: usuario.nome,
                email: usuario.email
            });

        } catch (error) {
            console.error("Erro ao buscar usuário:", error);

            return res.status(400).json({
                mensagem: "Erro ao buscar usuário."
            });
        }
    };

    logout = async (req: Request, res: Response) => {

        req.session.destroy(error => {

            if (error) {
                return res.status(404).json({
                    mensagem: "Não foi possível sair da conta."
                });
            }

            res.clearCookie("connect.sid");

            return res.status(201).json({
                mensagem: "Sessão encerrada."
            });
        });
    };

    adocaoUsuario = async (req: Request, res: Response) => {

        if (!req.session.userId) {
            return res.status(404).json({
                mensagem: "Faça login para demonstrar interesse."
            });
        }

        const { animalId } = req.body;

        if (typeof animalId !== "string" || !animalId.trim()) {
            return res.status(400).json({
                mensagem: "Animal informado é inválido."
            });
        }

        try {
            const resultado = await this.adocaoRepository.cadastrar(
                req.session.userId,
                animalId
            );

            switch (resultado) {

                case "usuario_nao_encontrado":
                    return res.status(404).json({
                        mensagem: "Usuário não encontrado."
                    });

                case "animal_nao_encontrado":
                    return res.status(404).json({
                        mensagem: "Animal não encontrado."
                    });

                case "adocao_existente":
                    return res.status(404).json({
                        mensagem: "Você já demonstrou interesse neste animal."
                    });

                case "animal_indisponivel":
                    return res.status(404).json({
                        mensagem: "Este animal não está mais disponível."
                    });

                case "sucesso":
                    return res.status(201).json({
                        mensagem: "Interesse registrado. A adoção está em processo."
                    });
            }

        } catch (error) {
            console.error("Erro ao registrar adoção:", error);

            return res.status(404).json({
                mensagem: "Não foi possível registrar seu interesse."
            });
        }
    };

    atualizarPerfil = async (req: Request, res: Response) => {

        if (!req.session.userId) {
            return res.status(404).json({
                mensagem: "Faça login para atualizar sua conta."
            });
        }

        const { nome, email } = req.body;

        if (
            typeof nome !== "string" || !nome.trim() ||
            typeof email !== "string" ||
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
        ) {
            return res.status(400).json({
                mensagem: "Informe um nome e um e-mail válidos."
            });
        }

        try {
            const usuario = await this.userRepository.updateProfile(
                req.session.userId,
                {
                    nome: nome.trim(),
                    email: email.trim().toLowerCase()
                }
            );

            if (!usuario) {
                return res.status(404).json({
                    mensagem: "Usuário não encontrado."
                });
            }

            return res.status(201).json({
                mensagem: "Perfil atualizado com sucesso.",
                usuario: {
                    id: usuario.id,
                    _id: usuario.id,
                    nome: usuario.nome,
                    email: usuario.email
                }
            });

        } catch (error) {

            if (
                typeof error === "object" &&
                error !== null &&
                "code" in error &&
                (error.code === 11000 || error.code === "P2002")
            ) {
                return res.status(404).json({
                    mensagem: "Este e-mail já está cadastrado."
                });
            }

            console.error("Erro ao atualizar perfil:", error);

            return res.status(404).json({
                mensagem: "Não foi possível atualizar o perfil."
            });
        }
    };

    atualizarEmail = async (
        req: Request<{ id: string }>,
        res: Response
    ) => {

        const { id } = req.params;
        const { email } = req.body;

        if (!req.session.userId) {
            return res.status(401).json({
                mensagem: "Faça login para continuar."
            });
        }

        if (req.session.userId !== id) {
            const solicitante = await this.userRepository.findById(
                req.session.userId
            );

            if (!solicitante?.admin) {
                return res.status(403).json({
                    mensagem: "Você não possui permissão."
                });
            }
        }

        if (
            typeof email !== "string" ||
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
        ) {
            return res.status(400).json({
                mensagem: "Informe um e-mail válido."
            });
        }

        try {
            const usuario = await this.userRepository.updateProfile(
                id,
                {
                    email: email.trim().toLowerCase()
                }
            );

            if (!usuario) {
                return res.status(404).json({
                    mensagem: "Usuário não encontrado."
                });
            }

            return res.status(201).json({
                mensagem: "E-mail atualizado com sucesso.",
                usuario: {
                    id: usuario.id,
                    _id: usuario.id,
                    nome: usuario.nome,
                    email: usuario.email
                }
            });

        } catch (error) {
            console.error("Erro ao atualizar e-mail:", error);

            return res.status(404).json({
                mensagem: "Não foi possível atualizar o e-mail."
            });
        }
    };

    deletarUsuario = async (
        req: Request<{ id: string }>,
        res: Response
    ) => {

        const { id } = req.params;

        try {
            const usuarioRemovido =
                await this.userRepository.delete(id);

            if (!usuarioRemovido) {
                return res.status(404).json({
                    erro: "Usuario não encontrado."
                });
            }

            if (id === req.session.userId) {

                return req.session.destroy(() => {

                    res.clearCookie("connect.sid");

                    return res.status(201).json({
                        mensagem: "Sua conta foi excluída."
                    });
                });
            }

            return res.status(200).json({
                mensagem: "Usuario deletado com sucesso."
            });

        } catch (error) {
            console.error("Erro ao deletar usuário:", error);

            return res.status(404).json({
                erro: "Não foi possível deletar o usuario."
            });
        }
    };

    alterarSenha = async (req: Request, res: Response) => {

        if (!req.session.userId) {
            return res.status(401).json({
                mensagem: "Faça login para alterar sua senha."
            });
        }

        const { senhaAtual, novaSenha } = req.body;

        if (
            typeof senhaAtual !== "string" ||
            typeof novaSenha !== "string" ||
            novaSenha.length < 6
        ) {
            return res.status(400).json({
                mensagem: "Informe a senha atual e uma nova senha com pelo menos 6 caracteres."
            });
        }

        try {
            const usuario =
                await this.userRepository.findCredentialsById(
                    req.session.userId
                );

            if (!usuario) {
                return res.status(404).json({
                    mensagem: "Usuário não encontrado."
                });
            }

            const senhaValida = await bcrypt.compare(
                senhaAtual,
                usuario.senha
            );

            if (!senhaValida) {
                return res.status(400).json({
                    mensagem: "A senha atual está incorreta."
                });
            }

            const senhaHash = await bcrypt.hash(novaSenha, 10);

            const atualizado =
                await this.userRepository.updatePassword(
                    usuario.id,
                    senhaHash
                );

            if (!atualizado) {
                return res.status(404).json({
                    mensagem: "Usuário não encontrado."
                });
            }

            return res.status(200).json({
                mensagem: "Senha alterada com sucesso."
            });

        } catch (error) {
            console.error("Erro ao alterar senha:", error);

            return res.status(500).json({
                mensagem: "Não foi possível alterar a senha."
            });
        }
    };

    solicitarRecuperacaoSenha = async (
        req: Request,
        res: Response
    ) => {

        const email = typeof req.body.email === "string"
            ? req.body.email.trim().toLowerCase()
            : "";

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            return res.status(400).json({
                mensagem: "Informe um e-mail válido."
            });
        }

        const apiKey = process.env.RESEND_API_KEY;
        const from = process.env.RESEND_FROM_EMAIL;
        const appBaseUrl = process.env.APP_BASE_URL;

        if (!apiKey || !from || !appBaseUrl) {
            return res.status(503).json({
                mensagem: "A recuperação por e-mail ainda não está configurada."
            });
        }

        const mensagemGenerica =
            "Se o e-mail estiver cadastrado, você receberá as instruções de recuperação.";

        try {
            const usuario =
                await this.userRepository.findByEmail(email);

            if (!usuario) {
                return res.status(200).json({
                    mensagem: mensagemGenerica
                });
            }

            const token = crypto.randomBytes(32).toString("hex");

            const tokenHash = crypto
                .createHash("sha256")
                .update(token)
                .digest("hex");

            const expiresAt = new Date(
                Date.now() + 30 * 60 * 1000
            );

            await this.userRepository.saveResetToken(
                usuario.id,
                tokenHash,
                expiresAt
            );

            const baseUrl = appBaseUrl.replace(/\/$/, "");

            const resetUrl =
                `${baseUrl}/redefinir-senha?token=${token}`;

            try {
                const response = await fetch(
                    "https://api.resend.com/emails",
                    {
                        method: "POST",
                        headers: {
                            Authorization: `Bearer ${apiKey}`,
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify({
                            from,
                            to: [email],
                            subject: "Redefinição de senha - AdotaPET",
                            html: `
                                <p>Recebemos uma solicitação para redefinir sua senha.</p>

                                <p>
                                    <a href="${resetUrl}">
                                        Clique aqui para criar uma nova senha
                                    </a>.
                                </p>

                                <p>
                                    O link expira em 30 minutos.
                                    Se não foi você, ignore este e-mail.
                                </p>
                            `
                        })
                    }
                );

                if (!response.ok) {
                    console.error(
                        "Falha no envio do e-mail:",
                        response.status
                    );
                }

            } catch (error) {
                console.error("Erro no envio do e-mail:", error);
            }

            return res.status(200).json({
                mensagem: mensagemGenerica
            });

        } catch (error) {
            console.error(
                "Erro ao solicitar recuperação de senha:",
                error
            );

            return res.status(500).json({
                mensagem: "Não foi possível solicitar a recuperação de senha."
            });
        }
    };

    redefinirSenha = async (req: Request, res: Response) => {

        const { token, senha } = req.body;

        if (
            typeof token !== "string" ||
            !token.trim() ||
            typeof senha !== "string" ||
            senha.length < 6
        ) {
            return res.status(400).json({
                mensagem: "Link inválido ou senha com menos de 6 caracteres."
            });
        }

        try {
            const hash = crypto
                .createHash("sha256")
                .update(token)
                .digest("hex");

            const senhaHash = await bcrypt.hash(senha, 10);

            const atualizado =
                await this.userRepository.resetPassword(
                    hash,
                    senhaHash
                );

            if (!atualizado) {
                return res.status(400).json({
                    mensagem: "Link de recuperação inválido ou expirado. Solicite outro."
                });
            }

            return res.status(200).json({
                mensagem: "Senha redefinida com sucesso. Faça login com sua nova senha."
            });

        } catch (error) {
            console.error("Erro ao redefinir senha:", error);

            return res.status(500).json({
                mensagem: "Não foi possível redefinir sua senha."
            });
        }
    };
}

export default UsuarioController;