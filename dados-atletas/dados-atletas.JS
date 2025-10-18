class Atleta {
    constructor(nome, idade, peso, altura, notas) {
        this.nome = nome;
        this.idade = idade;
        this.peso = peso;
        this.altura = altura;
        this.notas = notas;
        this.categoria = this.calculaCategoria(); // Calcula a categoria ao criar o atleta
        this.imc = this.calculaIMC();             // Calcula o IMC ao criar o atleta
        this.mediaValida = this.calculaMediaValida(); // Calcula a média válida ao criar
    }

    // Calcula a categoria do atleta
    calculaCategoria() {
        if (this.idade >= 9 && this.idade <= 11) return "Infantil";
        else if (this.idade >= 12 && this.idade <= 13) return "Juvenil";
        else if (this.idade >= 14 && this.idade <= 15) return "Intermediário";
        else if (this.idade >= 16 && this.idade <= 30) return "Adulto";
        else return "Sem categoria";
    }

    // Calcula o IMC do atleta
    calculaIMC() {
        return this.peso / (this.altura * this.altura);
    }

    // Calcula a média válida (remove menor e maior nota)
    calculaMediaValida() {
        let notasOrdenadas = this.notas.slice().sort((a, b) => a - b); // Ordena sem modificar original
        let notasDoMeio = notasOrdenadas.slice(1, 4); // Remove menor e maior
        let soma = 0;
        notasDoMeio.forEach(n => soma += n);
        return soma / notasDoMeio.length;
    }

    // Métodos para obter atributos
    obtemNomeAtleta() { return this.nome; }
    obtemIdadeAtleta() { return this.idade; }
    obtemPesoAtleta() { return this.peso; }
    obtemNotasAtleta() { return this.notas; }
    obtemCategoria() { return this.categoria; }
    obtemIMC() { return this.imc; }
    obtemMediaValida() { return this.mediaValida; }
}

// Criação do atleta
const atleta = new Atleta(
    "Cesar Abascal",
    30,
    80,
    1.7,
    [10, 9.34, 8.42, 10, 7.88]
);

// Exibição dos resultados
console.log("Nome:", atleta.obtemNomeAtleta());
console.log("Idade:", atleta.obtemIdadeAtleta());
console.log("Peso:", atleta.obtemPesoAtleta());
console.log("Altura:", atleta.altura);
console.log("Notas:", atleta.obtemNotasAtleta().join(","));
console.log("Categoria:", atleta.obtemCategoria());
console.log("IMC:", atleta.obtemIMC());
console.log("Média válida:", atleta.obtemMediaValida());
