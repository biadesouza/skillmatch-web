# skillmatch-web

O Skillmatch Web é um simulador de compatibilidade entre o perfil de uma pessoa candidata e vagas fictícias de front-end júnior. A pessoa preenche o próprio perfil, o sistema calcula o percentual de aderência com cada vaga, mostra o que falta e indica o que estudar.Este projeto é a evolução web do motor que eu construí no mini-projeto de console: Projeto_SkillMatch, para o curso SC TECH do Senai.

Qual problema o sistema resolve?
Quem está começando em front-end não sabe se o próprio perfil já atende às vagas júnior nem o que estudar primeiro. O SkillMatch Web responde três perguntas em uma tela:
•	quais habilidades eu tenho e quais a vaga exige;
•	qual é o meu percentual de compatibilidade com cada vaga;
•	o que eu devo estudar para aumentar minhas chances.

O que o sistema analisa?
•	habilidades que a pessoa candidata possui;
•	habilidades que cada vaga exige;
•	habilidades faltantes por vaga;
•	percentual de compatibilidade (0 a 100) por vaga;
•	vaga com maior compatibilidade;
•	recomendação de estudo.

Como o sistema funciona?
1.	Ao abrir, a aplicação tenta recuperar o perfil salvo no localStorage. Na primeira visita não há nada salvo (null) e o formulário fica vazio.
2.	A pessoa preenche nome, área de interesse, habilidades e tempo de experiência. O formulário valida os campos e mostra erro acessível se faltar algo.
3.	As vagas são carregadas com fetch a partir de assets/data/vagas.json, com feedback de carregando, vazio e erro.
4.	Cada objeto do JSON vira uma instância de VagaFrontEnd, e o motor calcula compatibilidade, classificação, habilidades encontradas e faltantes.
5.	A tela desenha os cards, destaca a melhor vaga e gera a recomendação de estudo.
6.	O perfil é salvo no localStorage e volta no próximo acesso.

Tecnologias e técnicas utilizadas:

Aplicação estática, sem framework, sem TypeScript, sem bundler e sem back-end.
Marcação:	HTML5 semântico: header, nav, main, section, footer, um único h1, hierarquia de títulos
Estilo:	CSS externo, box model, Flexbox (flex-wrap + gap), unidades relativas (rem, %), clamp, media queries, :focus-visible
Responsividade:	Mobile-first, testado de 360px ao desktop
Acessibilidade:	lang="pt-BR", label for, alt informativo na logo, foco visível, erro com role="alert" e aria-live
SEO: title descritivo, meta description, favicon; Lighthouse SEO 100
JavaScript:	let/const, condicionais, laços, funções, arrow functions, objetos, arrays
Métodos de array:	map, filter, reduce, every
POO:	Classe Vaga com construtor, atributos, método e this; VagaFrontEnd extends Vaga
Callback e closure:	analisarVagas(vagas, funcaoAnalise) e criarContadorAnalises()
Assincronismo:	async/await, Promise, try/catch, response.ok
Dados:	fetch de JSON local + localStorage com JSON.stringify/parse
Organização:	Módulos ES (import/export): motor, ui, dados e main

Estrutura de arquivos:
skillmatch-web/
├── index.html
├── README.md
└── assets/
    ├── styles/
    │   └── index.style.css
    ├── scripts/
    │   ├── main.js      # ponto de entrada (type="module")
    │   ├── motor.js     # regras: classes, cálculo, classificação, recomendação
    │   ├── ui.js        # tela: criação dos cards no DOM
    │   └── dados.js     # fetch do JSON + localStorage
    ├── data/
    │   └── vagas.json   # catálogo com 4 vagas fictícias
    └── img/
        └── logo.svg
A divisão segue a ideia dados × regras × tela: dados.js busca e persiste, motor.js decide, ui.js desenha e main.js orquestra o fluxo.

Critério de prioridade da recomendação:
Junto todas as habilidades faltantes de todas as vagas e conto a frequência com reduce. A habilidade que aparece em mais vagas vira prioridade, porque estudá-la destrava mais de uma oportunidade ao mesmo tempo. Quando nenhuma falta, a mensagem é "Você já cobre todas as vagas!".

Uso do tempo de experiência:
O tempo de experiência aparece no perfil salvo e no texto da análise. Também é critério de desempate: se duas vagas empatam no percentual, o reduce prefere a vaga cuja experienciaMinima a pessoa já atende. Assim o campo tem função real, e não é apenas um dado guardado.

Escolha dos métodos de array:
•filter:	separar encontradas × faltantes	devolve só os itens que satisfazem a condição
•map: JSON → VagaFrontEnd; resultados; cards -transforma uma lista em outra lista do mesmo tamanho
•reduce: melhor vaga e contagem das faltantes - reduz a lista a um único resultado
•every:	validação do formulário - 	verifica se todos os campos obrigatórios estão preenchidos

POO e herança:
Vaga tem construtor, atributos, calcularCompatibilidade() e getRotulo(), usando this. VagaFrontEnd extends Vaga acrescenta a stack e sobrescreve getRotulo() para exibir a stack no card. A herança tem motivo: uma vaga de front-end carrega informação específica da área e um rótulo próprio, sem duplicar a classe base.

Callback e closure
•	Callback: analisarVagas(vagas, funcaoAnalise) recebe a função que calcula o resultado de cada vaga.
•	Closure: criarContadorAnalises() devolve uma função que guarda o total de análises feitas na sessão sem variável global. O contador aparece no texto "Análise 1 para ...".
fetch e os três estados
carregarVagas() usa async/await, try/catch e verifica response.ok:
•	carregando: "Carregando vagas...";
•	vazio: [] → "Nada encontrado.";
•	erro: rede falhou ou resposta inválida → "Erro ao carregar vagas...".
O caminho de sucesso renderiza os cards.

localStorage
salvarPerfil() grava JSON.stringify(perfil) e lerPerfil() faz JSON.parse. Se getItem devolver null (primeira visita), a função devolve null e o formulário não é preenchido. Nenhum dado sensível é salvo.

Acessibilidade e SEO
Um único h1, landmarks, label for em todos os campos, alt informativo na logo, foco visível e mensagem de erro anunciada. Lighthouse: Performance 99, Acessibilidade 91, Boas práticas 100, SEO 100.

Sobre o uso de IA
Usei IA como apoio em três pontos: rascunho do catálogo vagas.json, ajuda para localizar um erro de caminho no fetch e para verificação final. Todo o código foi revisado, testado no Live Server e reescrito no estilo do módulo. Não usei nada fora do escopo (sem React, TypeScript, build, Grid de layout, bibliotecas externas) e sei explicar cada parte do projeto.

Organização do trabalho:
•	Kanban no Trello com listas A fazer / Em andamento / Revisar / Concluído, um cartão por requisito, com prazos até 14/12.
•	Branches: main (versão final), develop (integração) e uma feature por frente:
–	feature/html-base — estrutura de pastas, HTML semântico, CSS e catálogo de vagas;
–	feature/motor-poo — classes, herança, cálculo, fetch, localStorage e render dos cards;
–	feature/layout-cards — ajuste do Flexbox dos cards lado a lado;
–	feature/logo-favicon — identidade visual, favicon, performance e ajustes finais do motor.
•	Commits descritivos no imperativo, com poucos arquivos por commit, por exemplo: Cria HTML semantico acessivel com SEO, Adiciona calculo de compatibilidade e recomendacao, Ajusta cards lado a lado com Flexbox.
•	Cada feature foi integrada à develop por Pull Request e as branches foram mantidas.

Melhorias futuras:
•	Filtro e ordenação de vagas por modalidade, salário ou compatibilidade.
•	Tema claro/escuro persistido no localStorage.
•	Deploy no GitHub Pages para rodar sem Live Server.
•	Comparação entre dois perfis e histórico das análises da sessão.
•	Uso de Geolocation para sugerir vagas próximas (bônus não implementado por prazo).

O que faltou
Não implementei os itens bônus (filtro, tema, deploy e geolocalização) para priorizar os requisitos obrigatórios e a qualidade dos testes. Também quero refinar o espaçamento dos cards em telas muito pequenas.

Links da entrega
•	Repositório: https://github.com/biadesouza/skillmatch-web
•	Kanban (Trello público): https://trello.com/b/bv2cLPVG/projeto-skillmatch-web
•	Vídeo de apresentação (até 7 min): https://drive.google.com/file/d/1EZQsL3x3MJWFToT6jFij3v_mait9DkTH/view?usp=drive_link



