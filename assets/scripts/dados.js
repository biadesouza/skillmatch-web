export async function carregarVagas() {
  const status = document.querySelector("#status-vagas");
  status.textContent = "Carregando vagas...";
  try {
    const resposta = await fetch("./assets/data/vagas.json");
    if (!resposta.ok) {
      status.textContent = "Erro ao carregar vagas. Tente recarregar a página.";
      return null;
    }
    const vagas = await resposta.json();
    if (vagas.length === 0) {
      status.textContent = "Nada encontrado.";
      return [];
    }
    return vagas;
  } catch (erro) {
    status.textContent = "Erro ao carregar vagas. Verifique sua conexão.";
    return null;
  }
}

export function salvarPerfil(perfil) {
  const texto = JSON.stringify(perfil);
  localStorage.setItem("skillmatch_perfil", texto);
}

export function lerPerfil() {
  const texto = localStorage.getItem("skillmatch_perfil");
  if (texto === null) {
    return null;
  }
  return JSON.parse(texto);
}
