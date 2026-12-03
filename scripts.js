/* =====================================================================
   Portal do Estudante – scripts.js
   Projeto 6 – Portal de acompanhamento acadêmico (PWF)

   Organização do arquivo:
   1. Constantes (regras fictícias e limites das repetições)
   2. Funções auxiliares (localizar, formatar, validar, exibir resultados)
   3. Funcionalidades adicionais (nome, tema, exibir/ocultar, limpeza)
   4. Funcionalidades do projeto (1 a 6)
   5. Associação dos eventos
   ===================================================================== */


/* ---------------------------------------------------------------------
   1. CONSTANTES
   --------------------------------------------------------------------- */
const MEDIA_APROVACAO = 7;          // média mínima para aprovação direta
const FREQUENCIA_MINIMA = 75;       // frequência mínima (%) para aprovação
const LIMITE_DIAS = 31;             // máximo de dias do cronograma (limita o for)
const LIMITE_SEMANAS = 104;         // máximo de semanas simuladas (limita o while)
const LIMITE_META_HORAS = 10000;    // maior meta de estudos aceita
const LIMITE_HORAS_SEMANA = 168;    // horas que existem em uma semana


/* ---------------------------------------------------------------------
   2. FUNÇÕES AUXILIARES
   --------------------------------------------------------------------- */

// Função anônima guardada em uma constante: localiza um elemento pelo id.
const getById = function (id) {
  return document.getElementById(id);
};

// Formata um número no padrão brasileiro (vírgula decimal, até 2 casas).
function formatarNumero(valor) {
  return valor.toLocaleString("pt-BR", { maximumFractionDigits: 2 });
}

// Formata notas e médias com pelo menos uma casa decimal (ex.: 8,0 e 8,5).
function formatarNota(valor) {
  return valor.toLocaleString("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 2 });
}

// Evita erros de arredondamento ao somar valores decimais (ex.: 0,1 + 0,2).
function arredondar(valor) {
  return Math.round(valor * 1000) / 1000;
}

// Devolve o texto no singular quando a quantidade é 1 e no plural nos demais casos.
function plural(quantidade, textoSingular, textoPlural) {
  if (quantidade === 1) {
    return textoSingular;
  }
  return textoPlural;
}

// Apaga o resultado anterior de uma área e devolve o elemento já vazio.
function iniciarResultado(idResultado) {
  const area = getById(idResultado);
  area.innerText = "";
  getById("mensagemLimpeza").innerText = "";
  return area;
}

// Cria um parágrafo com o texto e as classes informadas dentro da área.
function adicionarParagrafo(area, texto, classes) {
  const paragrafo = document.createElement("p");
  paragrafo.className = classes;
  paragrafo.innerText = texto;
  area.appendChild(paragrafo);
}

// Exibe uma única mensagem na página. O tipo define a cor do destaque:
// "sucesso" (verde), "info" (azul), "aviso" (laranja) ou "erro" (vermelho).
function mostrarMensagem(idResultado, texto, tipo) {
  const area = iniciarResultado(idResultado);
  adicionarParagrafo(area, texto, "mensagem " + tipo);
}

// Cria uma tabela de duas colunas dentro da área e devolve o <tbody>,
// para que as linhas sejam acrescentadas dentro das repetições for/while.
function criarTabela(area, titulo1, titulo2) {
  const envoltorio = document.createElement("div");
  envoltorio.className = "tabela-rolagem";

  const tabela = document.createElement("table");
  const linhaTitulos = tabela.createTHead().insertRow();

  const th1 = document.createElement("th");
  th1.scope = "col";
  th1.innerText = titulo1;
  linhaTitulos.appendChild(th1);

  const th2 = document.createElement("th");
  th2.scope = "col";
  th2.innerText = titulo2;
  linhaTitulos.appendChild(th2);

  const corpo = tabela.createTBody();
  envoltorio.appendChild(tabela);
  area.appendChild(envoltorio);
  return corpo;
}

// Acrescenta uma linha de duas células ao corpo da tabela.
function adicionarLinha(corpo, valor1, valor2) {
  const linha = corpo.insertRow();
  linha.insertCell().innerText = valor1;
  linha.insertCell().innerText = valor2;
}

/*
  Lê e valida um campo numérico.
  - Se o valor for válido, devolve o número.
  - Se for inválido, exibe a mensagem de erro na área de resultado e devolve NaN.

  Regras (objeto "regras"):
    maximo        valor máximo permitido (obrigatório)
    maiorQueZero  true quando zero não é permitido (o mínimo passa a ser "maior que zero")
    inteiro       true quando o campo exige número inteiro
*/
function lerNumero(idResultado, idCampo, rotulo, regras) {
  // Aceita vírgula ou ponto como separador decimal.
  const texto = getById(idCampo).value.trim().replace(",", ".");
  let mensagem = "";

  if (texto === "") {
    // Number("") devolveria 0, por isso o campo vazio é tratado antes.
    mensagem = "campo obrigatório, preencha este valor.";
  } else {
    const numero = Number(texto);

    if (isNaN(numero)) {
      mensagem = "informe um valor numérico.";
    } else if (numero < 0) {
      mensagem = "valores negativos não são permitidos.";
    } else if (regras.maiorQueZero && numero === 0) {
      mensagem = "informe um valor maior que zero.";
    } else if (numero > regras.maximo) {
      if (regras.maiorQueZero) {
        mensagem = "informe um valor maior que zero e de no máximo " + formatarNumero(regras.maximo) + ".";
      } else {
        mensagem = "informe um valor entre 0 e " + formatarNumero(regras.maximo) + ".";
      }
    } else if (regras.inteiro && parseInt(numero) !== numero) {
      // parseInt(3.5) devolve 3, então a diferença revela que havia casas decimais.
      mensagem = "informe um número inteiro, sem casas decimais.";
    } else {
      return numero;
    }
  }

  mostrarMensagem(idResultado, rotulo + ": " + mensagem, "erro");
  return NaN;
}


/* ---------------------------------------------------------------------
   3. FUNCIONALIDADES ADICIONAIS
   --------------------------------------------------------------------- */

// Personalização: exibe uma saudação com o nome informado.
function cumprimentar() {
  const nome = getById("nomeUsuario").value.trim();

  if (nome === "") {
    mostrarMensagem("resultadoSaudacao", "Campo obrigatório: informe seu nome.", "erro");
  } else if (!isNaN(Number(nome))) {
    mostrarMensagem("resultadoSaudacao", "Informe um nome válido, e não apenas números.", "erro");
  } else {
    mostrarMensagem("resultadoSaudacao", "Olá, " + nome + "! Seja bem-vindo(a) ao Portal do Estudante.", "sucesso");
  }
}

function limparSaudacao() {
  getById("nomeUsuario").value = "";
  iniciarResultado("resultadoSaudacao");
}

// Alterna entre o tema claro e o tema escuro.
function alternarTema() {
  const botao = getById("btnTema");
  document.body.classList.toggle("tema-escuro");

  if (document.body.classList.contains("tema-escuro")) {
    botao.innerText = "Ativar tema claro";
  } else {
    botao.innerText = "Ativar tema escuro";
  }
}

// Mostra ou oculta a seção de informações.
function alternarInformacoes() {
  const secao = getById("informacoes");
  const botao = getById("btnInformacoes");
  secao.classList.toggle("oculto");

  if (secao.classList.contains("oculto")) {
    botao.innerText = "Mostrar informações";
  } else {
    botao.innerText = "Ocultar informações";
  }
}

// Limpa os campos e o resultado de um simulador.
function limparSimulador(idFormulario, idResultado) {
  const campos = getById(idFormulario).querySelectorAll("input");

  for (let i = 0; i < campos.length; i++) {
    if (campos[i].type === "checkbox") {
      campos[i].checked = false;
    } else {
      campos[i].value = "";
    }
  }

  iniciarResultado(idResultado);
}

// Limpeza geral: limpa os seis simuladores de uma só vez.
function limparTudo() {
  limparSimulador("formMedia", "resultadoMedia");
  limparSimulador("formDesempenho", "resultadoDesempenho");
  limparSimulador("formAprovacao", "resultadoAprovacao");
  limparSimulador("formDisciplina", "resultadoDisciplina");
  limparSimulador("formCronograma", "resultadoCronograma");
  limparSimulador("formMeta", "resultadoMeta");

  getById("mensagemLimpeza").innerText = "Todos os campos e resultados dos simuladores foram limpos.";
}


/* ---------------------------------------------------------------------
   4. FUNCIONALIDADES DO PROJETO 6
   --------------------------------------------------------------------- */

// Funcionalidade 1 – Calcular média aritmética de duas notas (0 a 10).
function calcularMedia() {
  const area = "resultadoMedia";

  const nota1 = lerNumero(area, "nota1", "Primeira nota", { maximo: 10 });
  if (isNaN(nota1)) {
    return;
  }
  const nota2 = lerNumero(area, "nota2", "Segunda nota", { maximo: 10 });
  if (isNaN(nota2)) {
    return;
  }

  const media = (nota1 + nota2) / 2; // divisão sempre por 2 (nunca por zero)

  mostrarMensagem(
    area,
    "Notas: " + formatarNota(nota1) + " e " + formatarNota(nota2) + " • Média aritmética: " + formatarNota(media),
    "info"
  );
}

// Funcionalidade 2 – Classificar o desempenho pela média (if/else).
function classificarDesempenho() {
  const area = "resultadoDesempenho";

  const media = lerNumero(area, "mediaDesempenho", "Média", { maximo: 10 });
  if (isNaN(media)) {
    return;
  }

  let classificacao;
  let tipo; // define a cor do destaque

  if (media >= 9) {
    classificacao = "Excelente";
    tipo = "sucesso";
  } else if (media >= 7) {
    classificacao = "Bom desempenho";
    tipo = "info";
  } else if (media >= 4) {
    classificacao = "Regular";
    tipo = "aviso";
  } else {
    classificacao = "Insuficiente";
    tipo = "erro";
  }

  mostrarMensagem(area, "Média " + formatarNota(media) + ": " + classificacao + ".", tipo);
}

// Funcionalidade 3 – Verificar aprovação (operadores &&, || e !).
function verificarAprovacao() {
  const area = "resultadoAprovacao";

  const media = lerNumero(area, "mediaAprovacao", "Média", { maximo: 10 });
  if (isNaN(media)) {
    return;
  }
  const frequencia = lerNumero(area, "frequenciaAprovacao", "Frequência", { maximo: 100 });
  if (isNaN(frequencia)) {
    return;
  }

  const aprovadoRecuperacao = getById("chkRecuperacao").checked;
  const matriculaCancelada = getById("chkCancelada").checked;

  // Média a partir de 7 OU aprovação em recuperação,
  // E frequência mínima de 75%, E matrícula NÃO cancelada.
  const notaSuficiente = media >= MEDIA_APROVACAO || aprovadoRecuperacao;
  const frequenciaSuficiente = frequencia >= FREQUENCIA_MINIMA;
  const aprovado = notaSuficiente && frequenciaSuficiente && !matriculaCancelada;

  if (aprovado) {
    mostrarMensagem(
      area,
      "Aprovado(a). Média " + formatarNota(media) + " e frequência de " + formatarNumero(frequencia) + "%.",
      "sucesso"
    );
  } else {
    let motivos = "";

    if (!notaSuficiente) {
      motivos += "\n• média abaixo de " + MEDIA_APROVACAO + " e sem aprovação em recuperação";
    }
    if (!frequenciaSuficiente) {
      motivos += "\n• frequência abaixo de " + FREQUENCIA_MINIMA + "%";
    }
    if (matriculaCancelada) {
      motivos += "\n• matrícula cancelada";
    }

    mostrarMensagem(area, "Não aprovado(a). Motivo(s):" + motivos, "erro");
  }
}

// Funcionalidade 4 – Consultar disciplina pelo código (switch).
function consultarDisciplina() {
  const area = "resultadoDisciplina";
  const codigo = getById("codigoDisciplina").value.trim().toUpperCase();

  if (codigo === "") {
    mostrarMensagem(area, "Código da disciplina: campo obrigatório, preencha este valor.", "erro");
    return;
  }

  let nome;
  let cargaHoraria;
  let professor;

  switch (codigo) {
    case "PWF":
      nome = "PWF – Programação para a Web Front-End";
      cargaHoraria = 60;
      professor = "Prof. Carlos Almeida";
      break;
    case "POO":
      nome = "POO – Programação Orientada a Objetos";
      cargaHoraria = 80;
      professor = "Profa. Marina Souza";
      break;
    case "BD":
      nome = "BD – Banco de Dados";
      cargaHoraria = 60;
      professor = "Prof. Rafael Lima";
      break;
    case "ES":
      nome = "ES – Engenharia de Software";
      cargaHoraria = 60;
      professor = "Profa. Helena Costa";
      break;
    default:
      mostrarMensagem(area, "Código inexistente. Use um destes códigos: PWF, POO, BD ou ES.", "erro");
      return;
  }

  mostrarMensagem(
    area,
    nome + "\nCarga horária: " + cargaHoraria + " horas\nProfessor(a): " + professor,
    "info"
  );
}

// Funcionalidade 5 – Cronograma de estudos (for).
function gerarCronograma() {
  const area = "resultadoCronograma";

  const dias = lerNumero(area, "diasEstudo", "Quantidade de dias", {
    maiorQueZero: true,
    maximo: LIMITE_DIAS,
    inteiro: true
  });
  if (isNaN(dias)) {
    return;
  }
  const horasPorDia = lerNumero(area, "horasDia", "Horas de estudo por dia", {
    maiorQueZero: true,
    maximo: 24
  });
  if (isNaN(horasPorDia)) {
    return;
  }

  const resultado = iniciarResultado(area);
  adicionarParagrafo(resultado, "Funcionalidade 5 – Cronograma de estudos.", "titulo-resultado");
  adicionarParagrafo(
    resultado,
    "Dias de estudo: " + dias + " " + plural(dias, "dia", "dias") + " • Horas por dia: " + formatarNumero(horasPorDia) + " h",
    "detalhe"
  );

  const corpo = criarTabela(resultado, "Dia", "Horas de estudo");
  let totalHoras = 0;

  // O número de repetições é limitado pela validação (no máximo LIMITE_DIAS).
  for (let dia = 1; dia <= dias; dia++) {
    totalHoras = arredondar(totalHoras + horasPorDia);
    adicionarLinha(corpo, dia, formatarNumero(horasPorDia) + " h");
  }

  adicionarParagrafo(
    resultado,
    "Total: " + formatarNumero(totalHoras) + " " + plural(totalHoras, "hora", "horas") + " de estudo.",
    "mensagem sucesso"
  );
}

// Funcionalidade 6 – Meta de estudos (while).
function calcularMetaEstudos() {
  const area = "resultadoMeta";

  const meta = lerNumero(area, "metaHoras", "Meta de estudos", {
    maiorQueZero: true,
    maximo: LIMITE_META_HORAS
  });
  if (isNaN(meta)) {
    return;
  }
  const horasSemanais = lerNumero(area, "horasSemana", "Disponibilidade semanal", {
    maiorQueZero: true,
    maximo: LIMITE_HORAS_SEMANA
  });
  if (isNaN(horasSemanais)) {
    return;
  }

  const resultado = iniciarResultado(area);
  adicionarParagrafo(resultado, "Funcionalidade 6 – Meta de estudos.", "titulo-resultado");
  adicionarParagrafo(
    resultado,
    "Meta de estudos: " + formatarNumero(meta) + " " + plural(meta, "hora", "horas") +
      " • Disponibilidade semanal: " + formatarNumero(horasSemanais) + " " + plural(horasSemanais, "hora", "horas"),
    "detalhe"
  );

  const corpo = criarTabela(resultado, "Semana", "Horas acumuladas");
  let semanas = 0;
  let acumulado = 0;

  // Como horasSemanais é sempre maior que zero e o limite de semanas
  // também é verificado, a repetição nunca se torna infinita.
  while (acumulado < meta && semanas < LIMITE_SEMANAS) {
    semanas++;
    acumulado = arredondar(acumulado + horasSemanais);
    adicionarLinha(corpo, semanas, formatarNumero(acumulado) + " h");
  }

  if (acumulado >= meta) {
    adicionarParagrafo(
      resultado,
      "Tempo necessário: " + semanas + " " + plural(semanas, "semana", "semanas") + ".",
      "mensagem sucesso"
    );
  } else {
    adicionarParagrafo(
      resultado,
      "A meta informada ainda não foi atingida em " + LIMITE_SEMANAS + " semanas. Aumente a disponibilidade semanal ou reduza a meta.",
      "mensagem aviso"
    );
  }
}


/* ---------------------------------------------------------------------
   5. ASSOCIAÇÃO DOS EVENTOS
   --------------------------------------------------------------------- */

// Personalização, tema, exibição e limpeza geral (funções nomeadas como tratadores).
getById("btnLimparNome").addEventListener("click", limparSaudacao);
getById("btnTema").addEventListener("click", alternarTema);
getById("btnInformacoes").addEventListener("click", alternarInformacoes);
getById("btnLimparTudo").addEventListener("click", limparTudo);

// Envio dos formulários (funções anônimas). O preventDefault impede que a
// página seja recarregada e permite usar a tecla Enter nos campos.
getById("formSaudacao").addEventListener("submit", function (evento) {
  evento.preventDefault();
  cumprimentar();
});

getById("formMedia").addEventListener("submit", function (evento) {
  evento.preventDefault();
  calcularMedia();
});

getById("formDesempenho").addEventListener("submit", function (evento) {
  evento.preventDefault();
  classificarDesempenho();
});

getById("formAprovacao").addEventListener("submit", function (evento) {
  evento.preventDefault();
  verificarAprovacao();
});

getById("formDisciplina").addEventListener("submit", function (evento) {
  evento.preventDefault();
  consultarDisciplina();
});

getById("formCronograma").addEventListener("submit", function (evento) {
  evento.preventDefault();
  gerarCronograma();
});

getById("formMeta").addEventListener("submit", function (evento) {
  evento.preventDefault();
  calcularMetaEstudos();
});

// Botões "Limpar" de cada simulador.
getById("btnLimparMedia").addEventListener("click", function () {
  limparSimulador("formMedia", "resultadoMedia");
});

getById("btnLimparDesempenho").addEventListener("click", function () {
  limparSimulador("formDesempenho", "resultadoDesempenho");
});

getById("btnLimparAprovacao").addEventListener("click", function () {
  limparSimulador("formAprovacao", "resultadoAprovacao");
});

getById("btnLimparDisciplina").addEventListener("click", function () {
  limparSimulador("formDisciplina", "resultadoDisciplina");
});

getById("btnLimparCronograma").addEventListener("click", function () {
  limparSimulador("formCronograma", "resultadoCronograma");
});

getById("btnLimparMeta").addEventListener("click", function () {
  limparSimulador("formMeta", "resultadoMeta");
});
