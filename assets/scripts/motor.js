class Vaga {
  constructor(id, empresa, cargo, requisitos, salario, modalidade) {
    this.id = id;
    this.empresa = empresa;
    this.cargo = cargo;
    this.requisitos = requisitos;
    this.salario = salario;
    this.modalidade = modalidade;
  }

  calcularCompatibilidade(habilidades) {
    const encontradas = [];
    const faltantes = [];

    for (let i = 0; i < this.requisitos.length; i++) {
      const req = this.requisitos[i];
      if (habilidades.includes(req)) {
        encontradas.push(req);
      } else {
        faltantes.push(req);
      }
    }

    const percentual = Math.round((encontradas.length / this.requisitos.length) * 100);

    let classificacao = "";
    if (percentual >= 80) {
      classificacao = "Alta compatibilidade";
    } else if (percentual >= 50) {
      classificacao = "Média compatibilidade";
    } else {
      classificacao = "Baixa compatibilidade";
    }

    return { encontradas: encontradas, faltantes: faltantes, percentual: percentual, classificacao: classificacao };
  }

  getRotulo() {
    return this.cargo + " - " + this.empresa;
  }
}

class VagaFrontEnd extends Vaga {
  constructor(id, empresa, cargo, requisitos, salario, modalidade, stack) {
    super(id, empresa, cargo, requisitos, salario, modalidade);
    this.stack = stack;
  }

  getRotulo() {
    return super.getRotulo() + " [" + this.stack + "]";
  }
}

function analisarVagas(vagas, funcaoAnalise) {
  const resultados = vagas.map(function(vaga) {
    return funcaoAnalise(vaga);
  });
  return resultados;
}

function criarContadorAnalises() {
  let total = 0;
  function contar() {
    total = total + 1;
    return total;
  }
  return contar;
}