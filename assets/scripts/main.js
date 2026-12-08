import { VagaFrontEnd, analisarVagas, criarContadorAnalises } from "./motor.js";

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
  const expCampo = document.querySelector("#experiencia").value;
  let experiencia = parseFloat(expCampo);
  if (isNaN(experiencia)) {
    experiencia = 0;
  }

  if (nome === "" || area === "" || habilidades.length === 0) {
    erro.hidden = false;
    erro.textContent = "Preencha nome, area e marque ao menos 1 habilidade.";
    return;
  }
  erro.hidden = true;

  salvarPerfil({ nome: nome, area: area, habilidades: habilidades, experiencia: experiencia });

  carregarVagas().then(function(vagasJson) {
    if (vagasJson === null) {
      return;
    }
    if (vagasJson.length === 0) {
      return;
    }

    const vagas = vagasJson.map(function(v) {
      return new VagaFrontEnd(v.id, v.empresa, v.cargo, v.requisitos, v.salario, v.modalidade, v.stack);
    });

    const resultados = analisarVagas(vagas, function(vaga) {
      const conta = vaga.calcularCompatibilidade(habilidades);
      return { vaga: vaga, encontradas: conta.encontradas, faltantes: conta.faltantes, percentual: conta.percentual, classificacao: conta.classificacao };
    });

    let melhorVaga = resultados[0];
    for (let i = 1; i < resultados.length; i++) {
      if (resultados[i].percentual > melhorVaga.percentual) {
        melhorVaga = resultados[i];
      }
    }

    const numero = contar();
    status.textContent = "Analise " + numero + " para " + nome;

    let textoMelhor = "Melhor vaga: " + melhorVaga.vaga.getRotulo() + " - " + melhorVaga.percentual + "%";
    melhor.textContent = textoMelhor;

    renderCards(resultados);
  });
});