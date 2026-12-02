export class Produto {
    constructor(descricao, preco, peso) {
        this.descricao = descricao;
        this.preco = preco;
        this.peso = peso;
    }

    validar() {
        if (typeof this.descricao !== 'string' || this.descricao.trim().length < 3) {
            return 'A descrição deve ter pelo menos 3 caracteres.';
        }

        if (!Number.isFinite(Number(this.preco)) || Number(this.preco) <= 0) {
            return 'O preço deve ser maior que zero.';
        }

        if (!Number.isFinite(Number(this.peso)) || Number(this.peso) <= 0) {
            return 'O peso deve ser maior que zero.';
        }

        return null;
    }

    validarAtualizacao() {
        if (this.descricao !== undefined &&
            (typeof this.descricao !== 'string' || this.descricao.trim().length < 3)) {
            return 'A descrição deve ter pelo menos 3 caracteres.';
        }

        if (this.preco !== undefined &&
            (!Number.isFinite(Number(this.preco)) || Number(this.preco) <= 0)) {
            return 'O preço deve ser maior que zero.';
        }

        if (this.peso !== undefined &&
            (!Number.isFinite(Number(this.peso)) || Number(this.peso) <= 0)) {
            return 'O peso deve ser maior que zero.';
        }

        return null;
    }

    static validarId(id) {
        return Number.isInteger(Number(id)) && Number(id) > 0;
    }
}
