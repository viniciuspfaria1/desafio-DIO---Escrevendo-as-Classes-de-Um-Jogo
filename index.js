class FormaDoHeroi {
  constructor(nome, tipo, idade, ataque) {
    this.nome = nome;
    this.tipo = tipo.toLowerCase();
    this.idade = idade;
    this.ataque = ataque;
  }

  executaAtaque() {
    if (this.tipo === "mago") {
      this.ataque = "magia";
    } else if (this.tipo === "guerreiro") {
      this.ataque = "espada";
    } else if (this.tipo === "monge") {
      this.ataque = "artes marciais";
    } else if (this.tipo === "ninja") {
      this.ataque = "shuriken";
    } else {
      this.ataque = "ataque desconhecido";
    }
    console.log(`O ${this.tipo} atacou usando ${this.ataque}`);
  }
}

function main() {
  // Teste com dados fixos para rodar no Node.js
  const nome = "Carlos";
  const idade = "30";
  const tipo = "guerreiro";

  let heroi = new FormaDoHeroi(nome, tipo, idade, "");
  heroi.executaAtaque();
}

main();
