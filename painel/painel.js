class PainelAutomotivo {
  constructor() {
    this.luzes = {
      alerta: false,
      farol: false,
      seta: false
    };

    this.estados = {
      alerta: ["ACESO", "APAGADO"],
      farol: ["ACESO", "APAGADO"],
      seta: ["ESQUERDA", "DIREITA"]
    };

    this.contador = 0;

    setInterval(() => {
      this.contador++;
    }, 1000);
  }

  status() {
    return {
      alerta: this.luzes.alerta
        ? this.estados.alerta[this.contador % 2]
        : "DESLIGADO",

      farol: this.luzes.farol
        ? this.estados.farol[this.contador % 2]
        : "DESLIGADO",

      seta: this.luzes.seta
        ? this.estados.seta[this.contador % 2]
        : "DESLIGADO"
    };
  }

  alternar(luz) {
    if (this.luzes[luz] !== undefined) {
      this.luzes[luz] = !this.luzes[luz];
    }
  }
}

module.exports = new PainelAutomotivo();
