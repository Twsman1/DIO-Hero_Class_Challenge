class Heroi {
  constructor(nome, idade, tipo) {
    this.nome = nome;
    this.idade = idade;
    this.tipo = tipo;
  }

  atacar(detalhe = "") {
    let complemento = detalhe ? ` ${detalhe}` : "";
    switch (this.tipo) {
      case "mago":
        console.log(`o ${this.tipo} ${this.nome} atacou usando magia${complemento}`);
        break;
      case "guerreiro":
        console.log(`o ${this.tipo} ${this.nome} atacou usando espada${complemento}`);
        break;
      case "monge":
        console.log(`o ${this.tipo} ${this.nome} atacou usando artes marciais${complemento}`);
        break;
      case "ninja":
        console.log(`o ${this.tipo} ${this.nome} atacou usando shuriken${complemento}`);
        break;
      case "dragão":
        console.log(`o ${this.tipo} ${this.nome} atacou usando fogo${complemento}`);
        break;
      case "arqueiro":
        console.log(`o ${this.tipo} ${this.nome} atacou usando flechas${complemento}`);
        break;
      case "bardo":
        console.log(`o ${this.tipo} ${this.nome} atacou usando música${complemento}`);
        break;
      default:
        console.log("tipo de herói desconhecido");
    }
  }
}

const mago = new Heroi("Gandalf", 25, "mago");
const guerreiro = new Heroi("Conan", 30, "guerreiro");
const monge = new Heroi("Liu", 28, "monge");
const ninja = new Heroi("Ryu", 27, "ninja");
const dragao = new Heroi("Smaug", 100, "dragão");
const arqueiro = new Heroi("Legolas", 150, "arqueiro");
const bardo = new Heroi("Minestrel do Fogarel", 35, "bardo");