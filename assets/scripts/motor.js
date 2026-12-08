export class Vaga {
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
      classificacao = "Media compatibilidade";
    } else {
      classificacao = "Baixa compatibilidade";
    }

    return { encontradas: encontradas, faltantes: faltantes, percentual: percentual, classificacao: classificacao };
  }

  getRotulo() {
    return this.cargo + " - " + this.empresa;
  }
}

export class VagaFrontEnd extends Vaga {
  constructor(id, empresa, cargo, requisitos, salario, modalidade, stack) {
    super(id, empresa, cargo, requisitos, salario, modalidade);
    this.stack = stack;
  }

  getRotulo() {
    return super.getRotulo() + " [" + this.stack + "]";
  }
}

export function analisarVagas(vagas, funcaoAnalise) {
  const resultados = vagas.map(function(vaga) {
    return funcaoAnalise(vaga);
  });
  return resultados;
}

export function criarContadorAnalises() {
  let total = 0;
  function contar() {
    total = total + 1;
    return total;
  }
  return contar;
}

export function gerarRecomendacao(resultados) {
  const todas = [];
  for (let i = 0; i < resultados.length; i++) {
    for (let j = 0; j < resultados[i].faltantes.length; j++) {
      todas.push(resultados[i].faltantes[j]);
    }
  }
  if (todas.length === 0) {
    return "Voce já cobre todas as vagas!";
  }
  let top = todas[0];
  let max = 0;
  for (let k = 0; k < todas.length; k++) {
    let cont = 0;
    for (let m = 0; m < todas.length; m++) {
      if (todas[m] === todas[k]) {
        cont = cont + 1;
      }
    }
    if (cont > max) {
      max = cont;
      top = todas[k];
    }
  }
  return "Prioridade: estudar " + top;
}