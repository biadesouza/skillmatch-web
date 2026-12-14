import {
  VagaFrontEnd,
  analisarVagas,
  criarContadorAnalises,
  encontrarMelhorVaga,
  gerarRecomendacao
} from "./motor.js";
import { carregarVagas, salvarPerfil, lerPerfil } from "./dados.js";
import { renderCards } from "./ui.js";

const contar = criarContadorAnalises();
const form = document.querySelector("#form-perfil");
const erro = document.querySelector("#form-erro");
const status = document.querySelector("#status-vagas");
const melhor = document.querySelector("#melhor-vaga");

// primeira visita: lerPerfil devolve null e nada é preenchido
const perfilSalvo = lerPerfil();
if (perfilSalvo !== null) {
  document.querySelector("#nome").value = perfilSalvo.nome;
  document.querySelector("#area").value = perfilSalvo.area;
  document.querySelector("#experiencia").value = perfilSalvo.experiencia;
}

form.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const nome = document.querySelector("#nome").value.trim();
  const area = document.querySelector("#area").value.trim();
  const experiencia = parseFloat(document.querySelector("#experiencia").value) || 0;

  const marcadas = document.querySelectorAll("input[name='habs']:checked");
  const habilidades = Array.from(marcadas).map(function (caixa) {
    return caixa.value;
  });

  // every: todos os campos obrigatórios precisam estar preenchidos
  const camposOk = [nome, area].every(function (valor) {
    return valor !== "";
  });

  if (!camposOk || habilidades.length === 0) {
    erro.hidden = false;
    erro.textContent = "Preencha nome, área e marque ao menos 1 habilidade.";
    return;
  }
  erro.hidden = true;

  salvarPerfil({
    nome: nome,
    area: area,
    habilidades: habilidades,
    experiencia: experiencia
  });

  carregarVagas().then(function (vagasJson) {
    if (vagasJson === null || vagasJson.length === 0) {
      return;
    }

    const vagas = vagasJson.map(function (v) {
      return new VagaFrontEnd(
        v.id,
        v.empresa,
        v.cargo,
        v.requisitos,
        v.salario,
        v.modalidade,
        v.experienciaMinima,
        "Front-End"
      );
    });

    const resultados = analisarVagas(vagas, function (vaga) {
      const conta = vaga.calcularCompatibilidade(habilidades);
      return {
        vaga: vaga,
        encontradas: conta.encontradas,
        faltantes: conta.faltantes,
        percentual: conta.percentual,
        classificacao: conta.classificacao
      };
    });

    const melhorVaga = encontrarMelhorVaga(resultados, experiencia);
    const numero = contar();

    status.textContent = "Análise " + numero + " para " + nome +
      " (" + area + ") - " + experiencia + " ano(s) de experiência";

    melhor.textContent = "Melhor vaga: " + melhorVaga.vaga.getRotulo() +
      " - " + melhorVaga.percentual + "%. " + gerarRecomendacao(resultados);

    renderCards(resultados);
  });
});