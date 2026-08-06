// Assinatura com nome e turma
const DESENVOLVEDOR = "Rivzxtrap - DS39 2026";

// Exibe a assinatura no rodapé da página
document.getElementById("rodape").textContent = `Desenvolvido por: ${DESENVOLVEDOR}`;

// Array inicial de itens
const meusItens = [
  {
    titulo: "Item 1",
    categoria: "Ação",
    imagem: "https://via.placeholder.com/150",
    descricao: "Descrição do primeiro item."
  },
  {
    titulo: "Item 2",
    categoria: "Aventura",
    imagem: "https://via.placeholder.com/150",
    descricao: "Descrição do segundo item."
  }
];

/*
 * Lógica de montagem da galeria:
 * 1. Leitura do Array: A função percorre 'meusItens' com o loop forEach e monta a estrutura 
 *    HTML de cada card preenchendo os dados com Template Literals.
 * 2. Injeção no HTML: Acumulamos o código dos cards na variável 'htmlCards' e inserimos
 *    tudo de uma vez dentro da <section id="galeria"> usando innerHTML.
 */
function renderizarGaleria() {
  const galeria = document.getElementById("galeria");
  let htmlCards = "";

  meusItens.forEach(item => {
    htmlCards += `
      <div class="card">
        <img src="${item.imagem}" alt="${item.titulo}">
        <h3>${item.titulo}</h3>
        <span class="categoria">${item.categoria}</span>
        <p>${item.descricao}</p>
      </div>
    `;
  });

  galeria.innerHTML = htmlCards;
}

// Renderiza a lista inicial ao carregar a página
renderizarGaleria();

// Captura do formulário de cadastro
const formCadastro = document.getElementById("form-cadastro");

formCadastro.addEventListener("submit", function(event) {
  event.preventDefault();

  const titulo = document.getElementById("input-titulo").value.trim();
  const categoria = document.getElementById("input-categoria").value.trim();
  const imagem = document.getElementById("input-imagem").value.trim();
  const descricao = document.getElementById("input-descricao").value.trim();

  // Validação para impedir campos em branco
  if (!titulo || !categoria || !imagem || !descricao) {
    alert("Por favor, preencha todos os campos antes de cadastrar!");
    return false;
  }

  const novoItem = { titulo, categoria, imagem, descricao };

  // Adiciona o novo item ao final da lista
  meusItens.push(novoItem);

  // Atualiza a galeria e limpa os campos
  renderizarGaleria();
  formCadastro.reset();
});