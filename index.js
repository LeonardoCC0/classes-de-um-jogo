class Heroi {
    constructor(nome, idade, tipo) {
        this.nome = nome;
        this.idade = idade;
        this.tipo = tipo.toLowerCase();
    }

    atacar() {
        let ataque = "";

        switch (this.tipo) {
            case "mago":
                ataque = "magia";
                break;
            case "guerreiro":
                ataque = "espada";
                break;
            case "monge":
                ataque = "artes marciais";
                break;
            case "ninja":
                ataque = "shuriken";
                break;
            default:
                ataque = "um ataque indefinido";
        }

        console.log(`o ${this.tipo} atacou usando ${ataque}`);
    }
}


const mago = new Heroi("Gandalf", 2000, "mago");
const guerreiro = new Heroi("Aragorn", 87, "guerreiro");
const monge = new Heroi("Aang", 112, "monge");
const ninja = new Heroi("Naruto", 17, "ninja");

mago.atacar();
guerreiro.atacar();
monge.atacar();
ninja.atacar();