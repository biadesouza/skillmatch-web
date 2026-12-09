import { VagaFrontEnd, analisarVagas, criarContadorAnalises, gerarRecomendacao } from "./motor.js";
import { carregarVagas, salvarPerfil, lerPerfil } from "./dados.js";
import { renderCards } from "./ui.js";

const contar = criarContadorAnalises();
const form = document.querySelector("#form-perfil");
const erro = document.querySelector("#form-erro");
const status = document.querySelector("#status-vagas");
const melhor = document.querySelector("#melhor-vaga");

const salvo = lerPerfil();
if (salvo !== null) {
  document.querySelector("#nome").value = salvo.nome;
  document.querySelector("#area").value = salvo.area;
}

form.addEventListener("submit", function(evento) {
  evento.preventDefault();
  const nome = document.querySelector("#nome").value.trim();
  const area = document.querySelector("#area").value.trim();
  const marcadas = document.querySelectorAll("input[name='habs']:checked");
  const habilidades = [];
  for (let i = 0; i < marcadas.length; i++) {
    habilidades.push(marcadas[i].value);
  }
  if (nome === "" || area === "" || habilidades.length === 0) {
    erro.hidden = false;
    erro.textContent = "Preencha nome, area e marque ao menos 1 habilidade.";
    return;
  }
  erro.hidden = true;
  salvarPerfil({ nome: nome, area: area, habilidades: habilidades });

  carregarVagas().then(function(vagasJson) {
    if (vagasJson === null) {
      return;
    }
    if (vagasJson.length === 0) {
      return;
    }
    const vagas = vagasJson.map(function(v) {
      return new VagaFrontEnd(v.id, v.empresa, v.cargo, v.requisitos, v.salario, v.modalidade, "Front-End");
    });
    const resultados = analisarVagas(vagas, function(vaga) {
      const c = vaga.calcularCompatibilidade(habilidades);
      return { vaga: vaga, encontradas: c.encontradas, faltantes: c.faltantes, percentual: c.percentual, classificacao: c.classificacao };
    });
    let melhorVaga = resultados[0];
    for (let i = 1; i < resultados.length; i++) {
      if (resultados[i].percentual > melhorVaga.percentual) {
        melhorVaga = resultados[i];
      }
    }
    const numero = contar();
    status.textContent = "Analise " + numero + " para " + nome;
    melhor.textContent = "Melhor vaga: " + melhorVaga.vaga.getRotulo() + " - " + melhorVaga.percentual + "%. " + gerarRecomendacao(resultados);
    renderCards(resultados);
  });
});