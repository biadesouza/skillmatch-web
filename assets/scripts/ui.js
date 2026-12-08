function renderCards(resultados) {
  const area = document.querySelector("#cards-vagas");
  area.innerHTML = "";

  const cards = resultados.map(function(r) {
    const bloco = document.createElement("article");
    bloco.className = "card";

    const titulo = document.createElement("h3");
    titulo.textContent = r.vaga.getRotulo();

    const linha1 = document.createElement("p");
    linha1.textContent = r.percentual + "% - " + r.classificacao;

    const linha2 = document.createElement("p");
    linha2.textContent = "Encontradas: " + r.encontradas.join(", ");

    const linha3 = document.createElement("p");
    let textoFaltantes = "-";
    if (r.faltantes.length > 0) {
      textoFaltantes = r.faltantes.join(", ");
    }
    linha3.textContent = "Faltantes: " + textoFaltantes;

    const linha4 = document.createElement("p");
    linha4.textContent = r.vaga.salario + " - " + r.vaga.modalidade;

    bloco.appendChild(titulo);
    bloco.appendChild(linha1);
    bloco.appendChild(linha2);
    bloco.appendChild(linha3);
    bloco.appendChild(linha4);

    return bloco;
  });

  cards.forEach(function(c) {
    area.appendChild(c);
  });
}