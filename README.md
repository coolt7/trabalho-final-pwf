# Portal do Estudante

Trabalho final da disciplina **Programação para a Web Front-End (PWF)** – IFPI.
Projeto escolhido: **Projeto 6 – Portal de acompanhamento acadêmico**.

## Identificação do aluno

- **Nome:** Fernando de Sousa Silva
- **Usuário no GitHub:** coolt7

## Link da aplicação publicada (GitHub Pages)

https://coolt7.github.io/trabalho-final-pwf/

## Descrição resumida

Aplicação web responsiva, feita apenas com HTML, CSS e JavaScript puros, para acompanhar o desempenho acadêmico e planejar os estudos. A página apresenta as disciplinas do estudante em cartões, uma tabela de notas e frequência e, na área lateral, seis simuladores interativos. Nomes, professores, notas e regras acadêmicas são fictícios e têm finalidade didática.

## Funcionalidades implementadas
### Funcionalidades do Projeto 6 (área lateral)

| Nº | Funcionalidade | O que faz | Recurso em destaque |
|----|----------------|-----------|---------------------|
| 1 | Calcular média | Lê duas notas entre 0 e 10 e calcula a média aritmética. | `Number`, `isNaN` |
| 2 | Classificar desempenho | Excelente (≥ 9), bom desempenho (≥ 7), regular (≥ 4) ou insuficiente (< 4). | `if/else` |
| 3 | Verificar aprovação | Aprovado com média ≥ 7 **ou** aprovação em recuperação, **e** frequência ≥ 75%, **e não** estando com matrícula cancelada. Informa o motivo quando não aprovado. | `&&`, `\|\|`, `!` |
| 4 | Consultar disciplina | Mostra nome, carga horária e professor a partir do código (PWF, POO, BD ou ES). | `switch` |
| 5 | Cronograma de estudos | Lê dias e horas por dia e monta a tabela diária com o total de horas. | `for` |
| 6 | Meta de estudos | Calcula quantas semanas são necessárias para cumprir uma meta de horas, mostrando o acumulado semana a semana. | `while` |

### Funcionalidades adicionais

- **Personalização da página:** o usuário informa o nome e recebe uma saudação.
- **Alternância de tema:** botão para alternar entre tema claro e escuro.
- **Exibição de informações:** botão para mostrar ou ocultar a seção "Informações do portal".
- **Limpeza geral:** botão que limpa todos os campos e resultados dos seis simuladores (cada simulador também tem o seu botão **Limpar**).
- **Destaque de resultados:** a cor da mensagem muda conforme a condição verificada (verde, azul, laranja ou vermelho).

### Validação e tratamento de erros

Todas as mensagens aparecem na própria página (não há `alert`, `document.write` nem `console.log`). São tratados:

- campos obrigatórios não preenchidos;
- valores não numéricos;
- valores negativos e iguais a zero, quando não permitidos;
- valores fora dos intervalos (notas de 0 a 10, frequência de 0 a 100, dias de 1 a 31, horas por dia até 24, horas semanais até 168, meta até 10.000 horas);
- opções inexistentes (código de disciplina inválido);
- valores decimais em campo que exige inteiro (quantidade de dias);
- repetições infinitas e excessivas: o `for` é limitado a 31 dias e o `while` a 104 semanas; se a meta não for atingida nesse limite, a página avisa;
- resultados anteriores são substituídos a cada nova execução.

Divisão por zero não se aplica: a única divisão do programa é a da média, sempre por 2.

## Organização dos arquivos

```
trabalho-final-pwf/
├── index.html     Estrutura HTML
├── estilos.css    Estilização e responsividade
├── scripts.js     Funcionalidades JavaScript
├── README.md      Documentação do projeto
└── imagens/       Ilustrações das disciplinas (SVG)
```

## Ferramentas de inteligência artificial utilizadas

- **Claude** (Anthropic).

### Situações em que a IA auxiliou

1. **Estrutura e estilo da página:** a IA propôs o HTML semântico (`header`, `nav`, `main`, `section`, `article`, `aside`, `footer`) e o CSS com variáveis em `:root`, Flexbox, tabela zebrada e o ponto de quebra de 768px, além do tema escuro por meio da troca das variáveis de cor.
2. **Código JavaScript e validações:** a IA escreveu as seis funcionalidades, a função que lê e valida os campos numéricos e as mensagens de erro exibidas na página.
3. **Imagens:** a IA criou as quatro ilustrações em SVG usadas nos cartões das disciplinas, já que o Projeto 6 aceita "imagens ou ilustrações".
4. **Testes:** a IA ajudou a testar a página (valores válidos e inválidos, botões de limpeza, tema, tela de computador e de celular) e a conferir o contraste das cores.

### Situação em que foi necessário corrigir, adaptar ou melhorar uma solução

A forma mais comum de ler um campo é `parseInt(campo.value)` ou `Number(campo.value)`, mas isso não atendia à validação pedida: `Number("")` devolve `0` (um campo vazio seria tratado como zero) e `parseInt("3.5")` devolve `3` sem avisar que havia casas decimais. A solução foi adaptada: o campo vazio é verificado antes da conversão, o valor é convertido com `Number()`, `isNaN()` detecta texto e, nos campos inteiros, `parseInt(numero) !== numero` revela as casas decimais. Também foi adicionada a troca da vírgula pelo ponto, para aceitar valores como `8,5`.

## Principais conhecimentos adquiridos

- Uso de elementos semânticos do HTML e de `label` ligado a cada campo.
- Organização do CSS com variáveis em `:root`, Flexbox e `@media` para adaptar o leiaute a telas pequenas.
- Troca de tema alterando as variáveis de cor por meio de uma classe no `body`.
- Manipulação do DOM: localizar elementos, escutar eventos, ler `value` e escrever resultados com `innerText`.
- Validação de dados do usuário e importância de limitar repetições (`for` e `while`).
- Publicação de um projeto estático no GitHub Pages.
