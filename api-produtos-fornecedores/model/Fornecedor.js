export class Fornecedor {
    constructor(nome, cnpj) {
        this.nome = nome;
        this.cnpj = cnpj;
    }

    validar() {
        if (typeof this.nome !== 'string' || this.nome.trim().length < 3) {
            return 'O nome deve ter pelo menos 3 caracteres.';
        }

        if (typeof this.cnpj !== 'string' || !/^\d{14}$/.test(this.cnpj)) {
            return 'O CNPJ deve ter exatamente 14 números.';
        }

        return null;
    }

    validarAtualizacao() {
        if (this.nome !== undefined &&
            (typeof this.nome !== 'string' || this.nome.trim().length < 3)) {
            return 'O nome deve ter pelo menos 3 caracteres.';
        }

        if (this.cnpj !== undefined &&
            (typeof this.cnpj !== 'string' || !/^\d{14}$/.test(this.cnpj))) {
            return 'O CNPJ deve ter exatamente 14 números.';
        }

        return null;
    }

    static validarId(id) {
        return Number.isInteger(Number(id)) && Number(id) > 0;
    }
}
