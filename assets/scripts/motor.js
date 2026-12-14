export class Vaga {
  constructor(id, empresa, cargo, requisitos, salario, modalidade, experienciaMinima) {
    this.id = id;
    this.empresa = empresa;
    this.cargo = cargo;
    this.requisitos = requisitos;
    this.salario = salario;
    this.modalidade = modalidade;
    this.experienciaMinima = experienciaMinima;
  }

  calcularCompatibilidade(habilidades) {
    // filter: separa o que o candidato tem do que falta
    const encontradas = this.requisitos.filter(function (req) {
      return habilidades.includes(req);
    });
    const faltantes = this.requisitos.filter(function (req) {
      return !habilidades.includes(req);
    });

    const percentual = Math.round((encontradas.length / this.requisitos.length) * 100);

    let classificacao = "";
    if (percentual >= 80) {
      classificacao = "Alta compatibilidade";
    } else if (percentual >= 50) {
      classificacao = "Média compatibilidade";
    } else {
      classificacao = "Baixa compatibilidade";
    }

    return {
      encontradas: encontradas,
      faltantes: faltantes,
      percentual: percentual,
      classificacao: classificacao
    };
  }

  atendeExperiencia(anos) {
    return anos >= this.experienciaMinima;
  }

  getRotulo() {
    return this.cargo + " - " + this.empresa;
  }
}

export class VagaFrontEnd extends Vaga {
  constructor(id, empresa, cargo, requisitos, salario, modalidade, experienciaMinima, stack) {
    super(id, empresa, cargo, requisitos, salario, modalidade, experienciaMinima);
    this.stack = stack;
  }

  getRotulo() {
    return super.getRotulo() + " [" + this.stack + "]";
  }
}

export function analisarVagas(vagas, funcaoAnalise) {
  return vagas.map(funcaoAnalise);
}


export function criarContadorAnalises() {
  let total = 0;
  return function () {
    total = total + 1;
    return total;
  };
}

export function encontrarMelhorVaga(resultados, experiencia) {
  return resultados.reduce(function (melhor, atual) {
    if (atual.percentual > melhor.percentual) {
      return atual;
    }
    if (atual.percentual === melhor.percentual) {
      const atualAtende = atual.vaga.atendeExperiencia(experiencia);
      const melhorAtende = melhor.vaga.atendeExperiencia(experiencia);
      if (atualAtende && !melhorAtende) {
        return atual;
      }
    }
    return melhor;
  });
}

export function gerarRecomendacao(resultados) {
  const todasFaltantes = resultados.reduce(function (lista, resultado) {
    return lista.concat(resultado.faltantes);
  }, []);

  if (todasFaltantes.length === 0) {
    return "Você já cobre todas as vagas!";
  }

  const contagem = todasFaltantes.reduce(function (mapa, habilidade) {
    mapa[habilidade] = (mapa[habilidade] || 0) + 1;
    return mapa;
  }, {});

  const prioridade = Object.keys(contagem).reduce(function (top, habilidade) {
    if (contagem[habilidade] > contagem[top]) {
      return habilidade;
    }
    return top;
  });

  return "Prioridade: estudar " + prioridade + " (aparece em " + contagem[prioridade] + " vaga(s))";
}