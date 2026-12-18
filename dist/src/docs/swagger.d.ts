export declare const swaggerDocument: {
    openapi: string;
    info: {
        title: string;
        version: string;
        description: string;
    };
    servers: {
        url: string;
        description: string;
    }[];
    tags: {
        name: string;
        description: string;
    }[];
    paths: {
        "/api/animais": {
            get: {
                tags: string[];
                summary: string;
                description: string;
                parameters: {
                    $ref: string;
                }[];
                responses: {
                    "200": {
                        description: string;
                        content: {
                            "application/json": {
                                schema: {
                                    type: string;
                                    items: {
                                        $ref: string;
                                    };
                                };
                                example: {
                                    id: string;
                                    nome: string;
                                    especie: string;
                                    idade: number;
                                    situacao: string;
                                    cover: string;
                                }[];
                            };
                        };
                    };
                    "400": {
                        $ref: string;
                    };
                    "404": {
                        $ref: string;
                    };
                    "500": {
                        $ref: string;
                    };
                };
            };
        };
        "/api/animais/busca": {
            get: {
                tags: string[];
                summary: string;
                description: string;
                parameters: {
                    $ref: string;
                }[];
                responses: {
                    "200": {
                        description: string;
                        content: {
                            "application/json": {
                                schema: {
                                    type: string;
                                    items: {
                                        $ref: string;
                                    };
                                };
                                example: {
                                    id: string;
                                    nome: string;
                                    especie: string;
                                    idade: number;
                                    situacao: string;
                                    cover: string;
                                }[];
                            };
                        };
                    };
                    "400": {
                        $ref: string;
                    };
                    "404": {
                        $ref: string;
                    };
                    "500": {
                        $ref: string;
                    };
                };
            };
        };
        "/api/animais/{id}": {
            get: {
                tags: string[];
                summary: string;
                parameters: {
                    $ref: string;
                }[];
                responses: {
                    "200": {
                        description: string;
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: string;
                                };
                                example: {
                                    id: string;
                                    nome: string;
                                    especie: string;
                                    idade: number;
                                    situacao: string;
                                    cover: string;
                                };
                            };
                        };
                    };
                    "400": {
                        $ref: string;
                    };
                    "404": {
                        $ref: string;
                    };
                    "500": {
                        $ref: string;
                    };
                };
            };
            put: {
                tags: string[];
                summary: string;
                parameters: {
                    $ref: string;
                }[];
                requestBody: {
                    required: boolean;
                    content: {
                        "application/json": {
                            schema: {
                                $ref: string;
                            };
                            example: {
                                nome: string;
                                especie: string;
                                idade: number;
                                situacao: string;
                                cover: string;
                            };
                        };
                    };
                };
                responses: {
                    "200": {
                        description: string;
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: string;
                                };
                                example: {
                                    id: string;
                                    nome: string;
                                    especie: string;
                                    idade: number;
                                    situacao: string;
                                    cover: string;
                                };
                            };
                        };
                    };
                    "400": {
                        $ref: string;
                    };
                    "404": {
                        $ref: string;
                    };
                    "500": {
                        $ref: string;
                    };
                };
            };
            patch: {
                tags: string[];
                summary: string;
                parameters: {
                    $ref: string;
                }[];
                requestBody: {
                    required: boolean;
                    content: {
                        "application/json": {
                            schema: {
                                $ref: string;
                            };
                            example: {
                                situacao: string;
                            };
                        };
                    };
                };
                responses: {
                    "200": {
                        description: string;
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: string;
                                };
                                example: {
                                    id: string;
                                    nome: string;
                                    especie: string;
                                    idade: number;
                                    situacao: string;
                                    cover: string;
                                };
                            };
                        };
                    };
                    "400": {
                        $ref: string;
                    };
                    "404": {
                        $ref: string;
                    };
                    "500": {
                        $ref: string;
                    };
                };
            };
            delete: {
                tags: string[];
                summary: string;
                parameters: {
                    $ref: string;
                }[];
                responses: {
                    "200": {
                        description: string;
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: string;
                                };
                                example: {
                                    message: string;
                                };
                            };
                        };
                    };
                    "400": {
                        $ref: string;
                    };
                    "404": {
                        $ref: string;
                    };
                    "500": {
                        $ref: string;
                    };
                };
            };
        };
        "/animais": {
            post: {
                tags: string[];
                summary: string;
                requestBody: {
                    required: boolean;
                    content: {
                        "application/json": {
                            schema: {
                                $ref: string;
                            };
                            example: {
                                nome: string;
                                especie: string;
                                idade: number;
                                situacao: string;
                                cover: string;
                            };
                        };
                    };
                };
                responses: {
                    "201": {
                        description: string;
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: string;
                                };
                                example: {
                                    id: string;
                                    nome: string;
                                    especie: string;
                                    idade: number;
                                    situacao: string;
                                    cover: string;
                                };
                            };
                        };
                    };
                    "400": {
                        $ref: string;
                    };
                    "404": {
                        $ref: string;
                    };
                    "500": {
                        $ref: string;
                    };
                };
            };
        };
        "/api/abrigos": {
            get: {
                tags: string[];
                summary: string;
                parameters: ({
                    name: string;
                    in: string;
                    required: boolean;
                    description: string;
                    schema: {
                        type: string;
                    };
                    example: string;
                } | {
                    name: string;
                    in: string;
                    required: boolean;
                    description: string;
                    schema: {
                        type: string;
                    };
                    example: number;
                })[];
                responses: {
                    "200": {
                        description: string;
                        content: {
                            "application/json": {
                                schema: {
                                    type: string;
                                    items: {
                                        $ref: string;
                                    };
                                };
                                example: {
                                    id: string;
                                    nome: string;
                                    endereco: string;
                                    avaliacao: number;
                                }[];
                            };
                        };
                    };
                    "400": {
                        $ref: string;
                    };
                    "404": {
                        $ref: string;
                    };
                    "500": {
                        $ref: string;
                    };
                };
            };
            patch: {
                tags: string[];
                summary: string;
                parameters: {
                    name: string;
                    in: string;
                    required: boolean;
                    description: string;
                    schema: {
                        type: string;
                    };
                    example: string;
                }[];
                requestBody: {
                    required: boolean;
                    content: {
                        "application/json": {
                            schema: {
                                $ref: string;
                            };
                            example: {
                                avaliacao: number;
                            };
                        };
                    };
                };
                responses: {
                    "200": {
                        description: string;
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: string;
                                };
                                example: {
                                    id: string;
                                    nome: string;
                                    endereco: string;
                                    avaliacao: number;
                                };
                            };
                        };
                    };
                    "400": {
                        $ref: string;
                    };
                    "404": {
                        $ref: string;
                    };
                    "500": {
                        $ref: string;
                    };
                };
            };
        };
        "/abrigos": {
            post: {
                tags: string[];
                summary: string;
                requestBody: {
                    required: boolean;
                    content: {
                        "application/json": {
                            schema: {
                                $ref: string;
                            };
                            example: {
                                nome: string;
                                endereco: string;
                                avaliacao: number;
                            };
                        };
                    };
                };
                responses: {
                    "201": {
                        description: string;
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: string;
                                };
                                example: {
                                    id: string;
                                    nome: string;
                                    endereco: string;
                                    avaliacao: number;
                                };
                            };
                        };
                    };
                    "400": {
                        $ref: string;
                    };
                    "404": {
                        $ref: string;
                    };
                    "500": {
                        $ref: string;
                    };
                };
            };
        };
        "/api/abrigos/:id": {
            put: {
                tags: string[];
                summary: string;
                parameters: {
                    $ref: string;
                }[];
                requestBody: {
                    required: boolean;
                    content: {
                        "application/json": {
                            schema: {
                                $ref: string;
                            };
                            example: {
                                nome: string;
                                endereco: string;
                                avaliacao: number;
                            };
                        };
                    };
                };
                responses: {
                    "200": {
                        description: string;
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: string;
                                };
                                example: {
                                    id: string;
                                    nome: string;
                                    endereco: string;
                                    avaliacao: number;
                                };
                            };
                        };
                    };
                    "400": {
                        $ref: string;
                    };
                    "404": {
                        $ref: string;
                    };
                    "500": {
                        $ref: string;
                    };
                };
            };
        };
        "/abrigos/{id}": {
            delete: {
                tags: string[];
                summary: string;
                parameters: {
                    $ref: string;
                }[];
                responses: {
                    "200": {
                        description: string;
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: string;
                                };
                                example: {
                                    message: string;
                                };
                            };
                        };
                    };
                    "400": {
                        $ref: string;
                    };
                    "404": {
                        $ref: string;
                    };
                    "500": {
                        $ref: string;
                    };
                };
            };
        };
        "/api/sessao": {
            get: {
                tags: string[];
                summary: string;
                responses: {
                    "200": {
                        description: string;
                        content: {
                            "application/json": {
                                schema: {
                                    type: string;
                                    properties: {
                                        autenticado: {
                                            type: string;
                                        };
                                        usuario: {
                                            $ref: string;
                                        };
                                    };
                                };
                                example: {
                                    autenticado: boolean;
                                    usuario: {
                                        id: string;
                                        nome: string;
                                        email: string;
                                        adocoes: string;
                                    };
                                };
                            };
                        };
                    };
                    "400": {
                        $ref: string;
                    };
                    "404": {
                        $ref: string;
                    };
                    "500": {
                        $ref: string;
                    };
                };
            };
        };
        "/api/minha-conta": {
            get: {
                tags: string[];
                summary: string;
                responses: {
                    "200": {
                        description: string;
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: string;
                                };
                                example: {
                                    id: string;
                                    nome: string;
                                    email: string;
                                    adocoes: string;
                                };
                            };
                        };
                    };
                    "400": {
                        $ref: string;
                    };
                    "404": {
                        $ref: string;
                    };
                    "500": {
                        $ref: string;
                    };
                };
            };
            put: {
                tags: string[];
                summary: string;
                requestBody: {
                    required: boolean;
                    content: {
                        "application/json": {
                            schema: {
                                $ref: string;
                            };
                            example: {
                                nome: string;
                                email: string;
                                senha: number;
                                adocoes: string;
                            };
                        };
                    };
                };
                responses: {
                    "200": {
                        description: string;
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: string;
                                };
                                example: {
                                    id: string;
                                    nome: string;
                                    email: string;
                                    adocoes: string;
                                };
                            };
                        };
                    };
                    "400": {
                        $ref: string;
                    };
                    "404": {
                        $ref: string;
                    };
                    "500": {
                        $ref: string;
                    };
                };
            };
        };
        "/api/usuarios/{id}": {
            get: {
                tags: string[];
                summary: string;
                parameters: {
                    $ref: string;
                }[];
                responses: {
                    "200": {
                        description: string;
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: string;
                                };
                                example: {
                                    id: string;
                                    nome: string;
                                    email: string;
                                    adocoes: string;
                                };
                            };
                        };
                    };
                    "400": {
                        $ref: string;
                    };
                    "404": {
                        $ref: string;
                    };
                    "500": {
                        $ref: string;
                    };
                };
            };
        };
        "/cadastro": {
            post: {
                tags: string[];
                summary: string;
                requestBody: {
                    required: boolean;
                    content: {
                        "application/json": {
                            schema: {
                                $ref: string;
                            };
                            example: {
                                nome: string;
                                email: string;
                                senha: number;
                                adocoes: string;
                            };
                        };
                    };
                };
                responses: {
                    "201": {
                        description: string;
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: string;
                                };
                                example: {
                                    id: string;
                                    nome: string;
                                    email: string;
                                    adocoes: string;
                                };
                            };
                        };
                    };
                    "400": {
                        $ref: string;
                    };
                    "404": {
                        $ref: string;
                    };
                    "500": {
                        $ref: string;
                    };
                };
            };
        };
        "/login": {
            post: {
                tags: string[];
                summary: string;
                requestBody: {
                    required: boolean;
                    content: {
                        "application/json": {
                            schema: {
                                $ref: string;
                            };
                            example: {
                                email: string;
                                senha: number;
                            };
                        };
                    };
                };
                responses: {
                    "200": {
                        description: string;
                        content: {
                            "application/json": {
                                schema: {
                                    type: string;
                                    properties: {
                                        message: {
                                            type: string;
                                        };
                                    };
                                };
                                example: {
                                    message: string;
                                };
                            };
                        };
                    };
                    "400": {
                        $ref: string;
                    };
                    "404": {
                        $ref: string;
                    };
                    "500": {
                        $ref: string;
                    };
                };
            };
        };
        "/logout": {
            post: {
                tags: string[];
                summary: string;
                responses: {
                    "200": {
                        description: string;
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: string;
                                };
                                example: {
                                    message: string;
                                };
                            };
                        };
                    };
                    "400": {
                        $ref: string;
                    };
                    "404": {
                        $ref: string;
                    };
                    "500": {
                        $ref: string;
                    };
                };
            };
        };
        "/api/adocoes": {
            post: {
                tags: string[];
                summary: string;
                requestBody: {
                    required: boolean;
                    content: {
                        "application/json": {
                            schema: {
                                $ref: string;
                            };
                            example: {
                                animalId: string;
                                usuarioId: string;
                                adocoes: string;
                            };
                        };
                    };
                };
                responses: {
                    "201": {
                        description: string;
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: string;
                                };
                                example: {
                                    message: string;
                                };
                            };
                        };
                    };
                    "400": {
                        $ref: string;
                    };
                    "404": {
                        $ref: string;
                    };
                    "500": {
                        $ref: string;
                    };
                };
            };
        };
        "/api/usuarios/{id}/email": {
            patch: {
                tags: string[];
                summary: string;
                parameters: {
                    $ref: string;
                }[];
                requestBody: {
                    required: boolean;
                    content: {
                        "application/json": {
                            schema: {
                                $ref: string;
                            };
                            example: {
                                email: string;
                            };
                        };
                    };
                };
                responses: {
                    "200": {
                        description: string;
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: string;
                                };
                                example: {
                                    id: string;
                                    nome: string;
                                    email: string;
                                    adocoes: string;
                                };
                            };
                        };
                    };
                    "400": {
                        $ref: string;
                    };
                    "404": {
                        $ref: string;
                    };
                    "500": {
                        $ref: string;
                    };
                };
            };
        };
        "/minha-conta/{id}": {
            delete: {
                tags: string[];
                summary: string;
                parameters: {
                    $ref: string;
                }[];
                responses: {
                    "200": {
                        description: string;
                        content: {
                            "application/json": {
                                schema: {
                                    $ref: string;
                                };
                                example: {
                                    message: string;
                                };
                            };
                        };
                    };
                    "400": {
                        $ref: string;
                    };
                    "404": {
                        $ref: string;
                    };
                    "500": {
                        $ref: string;
                    };
                };
            };
        };
    };
    components: {
        parameters: {
            IdParam: {
                name: string;
                in: string;
                required: boolean;
                description: string;
                schema: {
                    type: string;
                };
                example: string;
            };
            FiltroAnimalNome: {
                name: string;
                in: string;
                required: boolean;
                description: string;
                schema: {
                    type: string;
                    minLength: number;
                };
                example: string;
            };
            FiltroAnimalEspecie: {
                name: string;
                in: string;
                required: boolean;
                description: string;
                schema: {
                    type: string;
                    minLength: number;
                };
                example: string;
            };
            FiltroAnimalIdade: {
                name: string;
                in: string;
                required: boolean;
                description: string;
                schema: {
                    type: string;
                };
                example: number;
            };
            FiltroAnimalSituacao: {
                name: string;
                in: string;
                required: boolean;
                description: string;
                schema: {
                    type: string;
                    minLength: number;
                };
                example: string;
            };
        };
        schemas: {
            CriarAnimalInput: {
                type: string;
                required: string[];
                properties: {
                    nome: {
                        type: string;
                        minLength: number;
                        description: string;
                        example: string;
                    };
                    especie: {
                        type: string;
                        minLength: number;
                        description: string;
                        example: string;
                    };
                    idade: {
                        type: string;
                        description: string;
                        example: number;
                    };
                    situacao: {
                        type: string;
                        minLength: number;
                        description: string;
                        example: string;
                    };
                    cover: {
                        type: string;
                        format: string;
                        nullable: boolean;
                        description: string;
                        example: string;
                    };
                };
            };
            AtualizarAnimalInput: {
                type: string;
                properties: {
                    nome: {
                        type: string;
                        minLength: number;
                        example: string;
                    };
                    especie: {
                        type: string;
                        minLength: number;
                        example: string;
                    };
                    idade: {
                        type: string;
                        example: number;
                    };
                    situacao: {
                        type: string;
                        minLength: number;
                        example: string;
                    };
                    cover: {
                        type: string;
                        format: string;
                        nullable: boolean;
                        example: string;
                    };
                };
            };
            Animal: {
                allOf: ({
                    type: string;
                    properties: {
                        id: {
                            type: string;
                            example: string;
                        };
                    };
                    $ref?: never;
                } | {
                    $ref: string;
                    type?: never;
                    properties?: never;
                })[];
            };
            CriarAbrigoInput: {
                type: string;
                required: string[];
                properties: {
                    nome: {
                        type: string;
                        minLength: number;
                        description: string;
                        example: string;
                    };
                    endereco: {
                        type: string;
                        minLength: number;
                        description: string;
                        example: string;
                    };
                    avaliacao: {
                        type: string;
                        description: string;
                        example: number;
                    };
                };
            };
            AtualizarAbrigoInput: {
                type: string;
                properties: {
                    nome: {
                        type: string;
                        minLength: number;
                        example: string;
                    };
                    endereco: {
                        type: string;
                        minLength: number;
                        example: string;
                    };
                    avaliacao: {
                        type: string;
                        example: number;
                    };
                };
            };
            Abrigo: {
                allOf: ({
                    type: string;
                    properties: {
                        id: {
                            type: string;
                            example: string;
                        };
                    };
                    $ref?: never;
                } | {
                    $ref: string;
                    type?: never;
                    properties?: never;
                })[];
            };
            CriarUsuarioInput: {
                type: string;
                required: string[];
                properties: {
                    nome: {
                        type: string;
                        minLength: number;
                        description: string;
                        example: string;
                    };
                    email: {
                        type: string;
                        format: string;
                        minLength: number;
                        description: string;
                        example: string;
                    };
                    senha: {
                        type: string;
                        description: string;
                        example: number;
                    };
                    adocoes: {
                        type: string;
                        minLength: number;
                        description: string;
                        example: string;
                    };
                };
            };
            AtualizarUsuarioInput: {
                type: string;
                properties: {
                    nome: {
                        type: string;
                        minLength: number;
                        example: string;
                    };
                    email: {
                        type: string;
                        format: string;
                        minLength: number;
                        example: string;
                    };
                    senha: {
                        type: string;
                        example: number;
                    };
                    adocoes: {
                        type: string;
                        minLength: number;
                        example: string;
                    };
                };
            };
            Usuario: {
                type: string;
                properties: {
                    id: {
                        type: string;
                        example: string;
                    };
                    nome: {
                        type: string;
                        example: string;
                    };
                    email: {
                        type: string;
                        format: string;
                        example: string;
                    };
                    adocoes: {
                        type: string;
                        example: string;
                    };
                };
            };
            LoginInput: {
                type: string;
                required: string[];
                properties: {
                    email: {
                        type: string;
                        format: string;
                        minLength: number;
                        example: string;
                    };
                    senha: {
                        type: string;
                        example: number;
                    };
                };
            };
            AtualizarEmailInput: {
                type: string;
                required: string[];
                properties: {
                    email: {
                        type: string;
                        format: string;
                        minLength: number;
                        example: string;
                    };
                };
            };
            AdocaoInput: {
                type: string;
                required: string[];
                properties: {
                    animalId: {
                        type: string;
                        example: string;
                    };
                    usuarioId: {
                        type: string;
                        example: string;
                    };
                    adocoes: {
                        type: string;
                        minLength: number;
                        example: string;
                    };
                };
            };
            SuccessMessage: {
                type: string;
                properties: {
                    message: {
                        type: string;
                        example: string;
                    };
                };
            };
            ErrorResponse: {
                type: string;
                properties: {
                    error: {
                        type: string;
                        example: string;
                    };
                    details: {
                        type: string;
                        items: {
                            type: string;
                            properties: {
                                campo: {
                                    type: string;
                                    example: string;
                                };
                                mensagem: {
                                    type: string;
                                    example: string;
                                };
                            };
                        };
                    };
                };
            };
        };
        responses: {
            BadRequest: {
                description: string;
                content: {
                    "application/json": {
                        schema: {
                            $ref: string;
                        };
                        example: {
                            error: string;
                            details: {
                                campo: string;
                                mensagem: string;
                            }[];
                        };
                    };
                };
            };
            NotFound: {
                description: string;
                content: {
                    "application/json": {
                        schema: {
                            $ref: string;
                        };
                        example: {
                            error: string;
                        };
                    };
                };
            };
            InternalServerError: {
                description: string;
                content: {
                    "application/json": {
                        schema: {
                            $ref: string;
                        };
                        example: {
                            error: string;
                        };
                    };
                };
            };
        };
    };
};
//# sourceMappingURL=swagger.d.ts.map