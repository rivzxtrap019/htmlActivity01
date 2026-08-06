# 📝 Defesa do Código — Respostas da Autoavaliação

**Aluno:** Rivzxtrap
**Turma:** DS39 - 2026
**Atividade:** Revisão HTML, CSS e JavaScript  

---

## 📌 Sumário
- [Respostas ao Questionário de Autoavaliação](#1-respostas-ao-questionário-de-autoavaliação)
  - [Pergunta 1: Inserção de HTML no DOM](#pergunta-1-inserção-de-html-no-dom)
  - [Pergunta 2: Validação de Campos em Branco](#pergunta-2-validação-de-campos-em-branco)
  - [Pergunta 3: Card Fixo no HTML vs. Card Gerado pelo JavaScript](#pergunta-3-card-fixo-no-html-vs-card-gerado-pelo-javascript)

---

## 1. Respostas ao Questionário de Autoavaliação

### Pergunta 1: Inserção de HTML no DOM
> **Na Etapa 2, qual propriedade do DOM você utilizou para inserir o HTML dos cards dentro do contêiner da página?**

**Resposta:**  
Utilizei a propriedade **`innerHTML`**. Através dela, selecionei o elemento contêiner `<section id="galeria">` no JavaScript e atribuí a ele a *string* acumulada com toda a estrutura HTML dos cards (`<div class="card">...</div>`) gerada dinamicamente.

---

### Pergunta 2: Validação de Campos em Branco
> **Caso o usuário clique no botão de cadastrar com algum campo em branco, como você poderia validar isso no JavaScript para que o card não seja criado vazio?**

**Resposta:**  
A validação é realizada capturando os valores digitados nos inputs e aplicando a função `.trim()` em cada um para remover espaços em branco nas pontas. Em seguida, utiliza-se a estrutura condicional `if (!titulo || !categoria || !imagem || !descricao)`. Caso qualquer campo esteja em branco, o script exibe uma mensagem de alerta via `alert()` e encerra a execução com `return false`, impedindo a inserção do objeto incompleto no array e evitando a criação de cards vazios.

---

### Pergunta 3: Card Fixo no HTML vs. Card Gerado pelo JavaScript
> **Qual é a diferença prática entre ter o card escrito fixo no arquivo .html (Etapa 1) e gerar o card através do JavaScript (Etapa 2/3)?**

**Resposta:**  
A diferença prática está na **flexibilidade e escalabilidade**:
* **Card Fixo no HTML (Estático):** Exige a alteração manual do código-fonte do arquivo `.html` toda vez que um novo item precisar ser cadastrado, editado ou removido.
* **Card Gerado via JavaScript (Dinâmico):** Separa completamente a camada de dados da interface. Os itens ficam salvos em um array de objetos em memória, e a página é desenhada dinamicamente pelo JavaScript. Isso possibilita interatividade em tempo real, permitindo que o usuário cadastre dados via formulário diretamente no navegador sem alterar o código do arquivo `.html`.

---


Eu utilizei IA para me ajudar a formatar o arquivo `.md` para ficar mais organizado, mas todas as respostas são minhas e
com minhas próprias palavras, a IA foi utilizada para criar o sumário da linha 1 até a linha 15 e as áreas onde colocar 
as respostas das questões (só pra não acabar dando problema)

