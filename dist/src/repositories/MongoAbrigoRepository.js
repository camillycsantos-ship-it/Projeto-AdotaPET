import Abrigo from "../models/Abrigo.js";
function formatarAbrigo(abrigo) {
    const endereco = {
        rua: abrigo.endereco.rua,
        bairro: abrigo.endereco.bairro,
        numero: abrigo.endereco.numero,
    };
    if (abrigo.endereco.complemento !== undefined) {
        endereco.complemento = abrigo.endereco.complemento;
    }
    return {
        id: abrigo._id.toString(),
        nome: abrigo.nome,
        endereco,
        avaliacao: abrigo.avaliacao,
    };
}
export class MongoAbrigoRepository {
    async listar() {
        const abrigos = await Abrigo.find({}).sort({ nome: 1 }).lean();
        return abrigos.map((abrigo) => formatarAbrigo(abrigo));
    }
    async buscaPorId(id) {
        const abrigo = await Abrigo.findById(id).lean();
        return abrigo ? formatarAbrigo(abrigo) : null;
    }
    async cadastrar(dados) {
        const abrigo = await Abrigo.create({
            nome: dados.nome,
            endereco: {
                rua: dados.endereco.rua,
                bairro: dados.endereco.bairro,
                numero: dados.endereco.numero,
                ...(dados.endereco.complemento !== undefined
                    ? { complemento: dados.endereco.complemento }
                    : {}),
            },
            avaliacao: dados.avaliacao,
        });
        return formatarAbrigo(abrigo);
    }
    async atualizar(id, dados) {
        const abrigo = await Abrigo.findByIdAndUpdate(id, {
            $set: {
                nome: dados.nome,
                endereco: {
                    rua: dados.endereco.rua,
                    bairro: dados.endereco.bairro,
                    numero: dados.endereco.numero,
                    ...(dados.endereco.complemento !== undefined
                        ? { complemento: dados.endereco.complemento }
                        : {}),
                },
                avaliacao: dados.avaliacao,
            },
        }, { new: true });
        return abrigo ? formatarAbrigo(abrigo) : null;
    }
    async atualizarParcialmente(id, dados) {
        const atualizacao = {};
        if (dados.nome !== undefined)
            atualizacao.nome = dados.nome;
        if (dados.avaliacao !== undefined)
            atualizacao.avaliacao = dados.avaliacao;
        if (dados.endereco?.rua !== undefined) {
            atualizacao["endereco.rua"] = dados.endereco.rua;
        }
        if (dados.endereco?.bairro !== undefined) {
            atualizacao["endereco.bairro"] = dados.endereco.bairro;
        }
        if (dados.endereco?.numero !== undefined) {
            atualizacao["endereco.numero"] = dados.endereco.numero;
        }
        if (dados.endereco?.complemento !== undefined) {
            atualizacao["endereco.complemento"] = dados.endereco.complemento;
        }
        const abrigo = await Abrigo.findByIdAndUpdate(id, { $set: atualizacao }, { new: true });
        return abrigo ? formatarAbrigo(abrigo) : null;
    }
    async deletar(id) {
        const abrigo = await Abrigo.findByIdAndDelete(id);
        return Boolean(abrigo);
    }
}
//# sourceMappingURL=MongoAbrigoRepository.js.map