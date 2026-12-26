const produtos = [
  {
    id: 1,
    nome: "iphone 15",
    preco: 5999,
    precoAntigo: 6999,
    categoria: "celulares",
    imagem: "IMG/iphone.png",
    destaque: "Novo",
    avaliacoes: 87,
  },

  {
    id: 2,
    nome: "SmartWatch GPS, Alexa Integrada relogio smartwatch",
    preco: 280,
    precoAntigo: 380,
    categoria: "relogio",
    imagem: "IMG/relogio.jpg",
    destaque: "Oferta",
    avaliacoes: 65,
  },

  {
    id: 3,
    nome: "notebook",
    preco: 5999,
    precoAntigo: 6999,
    categoria: "notebook",
    imagem: "IMG/notebook.jpg",
    destaque: "oferta",
    avaliacoes: 135,
  },

  {
    id: 4,
    nome: "Headset Gamer",
    preco: 570,
    precoAntigo: 890,
    categoria: "fone",
    imagem: "IMG/Phone.jpg",
    destaque: "-30%",
    avaliacoes: 80,
  },

  {
    id: 5,
    nome: "TV LG ",
    preco: 1535,
    precoAntigo: 2535,
    categoria: "tv",
    imagem: "IMG/tv.jpg",
    destaque: "Oferta",
    avaliacoes: 87,
  },

  {
    id: 6,
    nome: "PlayStation®5 ",
    preco: 4999,
    precoAntigo: 6999,
    categoria: "playstation",
    imagem: "IMG/playstation.jpg",
    destaque: "-20%",
    avaliacoes: 87,
  },

  {
    id: 7,
    nome: "Bicicleta Ergométrica ",
    preco: 799,
    precoAntigo: 1199,
    categoria: "bicicleta",
    imagem: "IMG/playstation.jpg",
    destaque: " Oferta",
    avaliacoes: 57,
  },

  {
    id: 8,
    nome: "Grand Theft Auto VI: The Album ",
    preco: 799,
    precoAntigo: 1199,
    categoria: "gta",
    imagem: "IMG/gta.jpg",
    destaque: "-5%",
    avaliacoes: 57,
  },

  {
    id: 9,
    nome: "Massageador Elétrico Profissional",
    preco: 89,
    precoAntigo: 6999,
    categoria: "massageador",
    imagem: "IMG/massageador.jpg",
    destaque: "Mais vendido",
    avaliacoes: 87,
  },

  {
    id: 10,
    nome: "Hisense Ar Condicionado Split",
    preco: 1598.75,
    precoAntigo: 6999,
    categoria: "arcondicionado",
    imagem: "IMG/arCondicionado.jpg",
    destaque: "-15%",
    avaliacoes: 87,
  },

  {
    id: 11,
    nome: "Guarda-roupa Casal com Espelho 6 Portas 4 Gavetas Araplac Braga",
    preco: 1139.9,
    precoAntigo: 6999,
    categoria: "guardaroupa",
    imagem: "IMG/guardaRoupa.jpg",
    destaque: "Mais vendido",
    avaliacoes: 87,
  },

  {
    id: 12,
    nome: "WAP Robô Aspirador Robot W90 3 em 1",
    preco: 327.64,
    precoAntigo: 6999,
    categoria: "aspirador",
    imagem: "IMG/aspirador.jpg",
    destaque: "Oferta",
    avaliacoes: 87,
  },

  {
    id: 13,
    nome: "Cafeteira Espresso Automática Gaggia Cadorna Prestige",
    preco: 5810.27,
    precoAntigo: 6999,
    categoria: "cafeteira",
    imagem: "IMG/cafeteira.jpg",
    destaque: "Oferta",
    avaliacoes: 87,
  },

  {
    id: 14,
    nome: "Micro-ondas 33L Philco PMO39B Limpa Fácil",
    preco: 501.5,
    precoAntigo: 999,
    categoria: "eletrodomestico",
    imagem: "IMG/micro-ondas.jpg",
    destaque: "Oferta",
    avaliacoes: 87,
  },

  {
    id: 15,
    nome: "Fogão Consul 5 bocas Inox com mesa de vidro",
    preco: 999,
    precoAntigo: 1669,
    categoria: "eletrodomestico",
    imagem: "IMG/fogao.jpg",
    destaque: "Mais vendido",
    avaliacoes: 207,
  },
];

const container = document.querySelector(".produtos");

function mostrarProdutos(listaProdutos) {
  container.innerHTML = "";

  listaProdutos.forEach((produto) => {
    container.innerHTML += `

<article class="produto">

    <button class="botaoFavorito" data-id="${produto.id}" type="button">
    <i class="bi bi-heart"></i>
    </button>

    <button class="btn-favorito-roxo">

        ${produto.destaque}

    </button>

    <img src="${produto.imagem}"
         alt="${produto.nome}">

    <h3>

        ${produto.nome}

    </h3>

    <div class="avaliacao">

        <i class="bi bi-star-fill"></i>
        <i class="bi bi-star-fill"></i>
        <i class="bi bi-star-fill"></i>
        <i class="bi bi-star-fill"></i>
        <i class="bi bi-star-fill"></i>

        <span>

            (${produto.avaliacoes})

        </span>

    </div>

    <p class="preco-antigo">

        R$ ${produto.precoAntigo}

    </p>

    <p class="red">

    ${produto.preco.toLocaleString("pt-BR", {
      style: "currency",

      currency: "BRL",
    })}

        

 </p>

    <button class="btn-carrinho" data-id="${produto.id}">

        Adicionar ao carrinho

    </button>



   </article>

  `;
  });

  ativarBotoesCarrinho();
  ativarBotoesFavoritos();
}

mostrarProdutos(produtos);

const campoBusca = document.getElementById("buscas");

campoBusca.addEventListener("input", () => {
  const resultado = produtos.filter((produto) =>
    produto.nome.toLowerCase().includes(campoBusca.value.toLowerCase()),
  );

  mostrarProdutos(resultado);
});

const categorias = document.querySelectorAll(".categoria");

categorias.forEach((categoria) => {
  // O forEach percorre todos os elementos encontrados e, a cada volta, a variável categoria representa um botão diferente.

  categoria.addEventListener("click", () => {
    //Estou adicionando um evento de clique em cada categoria.

    // remove o ativo de todas
    categorias.forEach((cat) => {
      cat.classList.remove("ativo");
    });

    // adiciona ativo na clicada
    categoria.classList.add("ativo");

    // pega a categoria clicada
    const categoriaEscolhida = categoria.dataset.categoria;
    // aqui quando clicar no automatico ele vai pegar o valor data-categoria que temos no botao que veio do html
    // ✅ EXATAMENTE.
    // Você entendeu o dataset.

    // É literalmente isso.

    // Por exemplo:

    // HTML:

    // <article class="categoria"
    //          data-categoria="notebook"></article>

    //O filter percorre todo o array produtos e a cada volta coloca um produto diferente dentro da variável produto.

    if (categoriaEscolhida === "todos") {
      // se for TODOS

      mostrarProdutos(produtos);
    } else {
      const resultado = produtos.filter(
        (produto) => produto.categoria === categoriaEscolhida,
      );

      mostrarProdutos(resultado);
    }
  });
});

const carrinho = [];

function ativarBotoesCarrinho() {
  const botoesCarrinho = document.querySelectorAll(".btn-carrinho");

  botoesCarrinho.forEach((botao) => {
    botao.addEventListener("click", () => {
      const idProduto = botao.dataset.id;

      const produtoEncontrado = produtos.find(
        (produto) => produto.id == idProduto,
      );

      carrinho.push(produtoEncontrado);

      salvarCarrinho();

      mostrarProdutosCarrinho();
      atualizarContadorCarrinho();
      calcularTotalCarrinho();
    });
  });
}

const contadorCarrinho = document.getElementById("contador-carrinho");

function atualizarContadorCarrinho() {
  contadorCarrinho.innerHTML = `<i class="bi bi-cart-fill"></i>
     Carrinho (${carrinho.length})`;
}

//JANELA POUPUP
const popupCarrinho = document.getElementById("popupCarrinho");

const fecharCarrinho = document.getElementById("fecharCarrinho");

const itensCarrinho = document.getElementById("itensCarrinho");

contadorCarrinho.addEventListener("click", (evento) => {
  evento.preventDefault();
  popupCarrinho.style.display = "block";
});

fecharCarrinho.addEventListener("click", () => {
  popupCarrinho.style.display = "none";
});

function mostrarProdutosCarrinho() {
  itensCarrinho.innerHTML = "";

  carrinho.forEach((produto) => {
    itensCarrinho.innerHTML += `

            <div class="item-carrinho">

                <img src="${produto.imagem}"
                     alt="${produto.nome}">

                <div class="info-carrinho">

                    <h4>${produto.nome}</h4>

                    <p>
                        ${produto.preco.toLocaleString("pt-BR", {
                          style: "currency",
                          currency: "BRL",
                        })}
                    </p>
                    <button class="botaoRemover" data-id="${produto.id}">
                        ❌
                    </button>

                </div>

            </div>

        `;
  });
  ativarBotoesRemover();
}

function ativarBotoesRemover() {
  const btnRemover = document.querySelectorAll(".botaoRemover");

  btnRemover.forEach((botao) => {
    botao.addEventListener("click", () => {
      const removerId = Number(botao.dataset.id);
      //✅ removerId guarda o ID transformado em número.

      const posicao = carrinho.findIndex(
        (produto) => produto.id === removerId,
        //✅ produto.id pega o ID de cada produto do carrinho.

        //✅ === compara os dois números.

        //✅ findIndex() devolve a posição do produto encontrado.
      );

      if (posicao !== -1) {
        carrinho.splice(posicao, 1);
        salvarCarrinho();
      }

      mostrarProdutosCarrinho();
      atualizarContadorCarrinho();
    });
  });
}

const mostrarValorTotal = document.getElementById("valorTotalCarrinho");

// 🔥 PASSO 2: Vamos criar nossa primeira soma
function calcularTotalCarrinho() {
  const valorTotal = carrinho.reduce(
    (soma, produto) => soma + produto.preco,
    0,
  );

  mostrarValorTotal.textContent = valorTotal.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

// FUNCAO LOCASTORAGE PARA SALVAR
function salvarCarrinho() {
  localStorage.setItem("meuCarrinho", JSON.stringify(carrinho));
}

//funcao buscar de volta o carrinho
function carregarCarrinho() {
  const carrinhoSalvo = localStorage.getItem("meuCarrinho");

  if (carrinhoSalvo) {
    const produtosSalvos = JSON.parse(carrinhoSalvo);
    carrinho.push(...produtosSalvos);
  }
  mostrarProdutosCarrinho();
  atualizarContadorCarrinho();
  calcularTotalCarrinho();
}
carregarCarrinho();

// Carrinho favoritos
const favoritos = [];

const botaoFavoritos = document.getElementById("favorito");
const janelaFavoritos = document.getElementById("popupfavoritos");
const fecharFavoritos = document.getElementById("fecharFavoritos");
const itensFavoritos = document.getElementById("itensfavoritos");

botaoFavoritos.addEventListener("click", (evento) => {
  evento.preventDefault();

  janelaFavoritos.style.display = "block";
});

fecharFavoritos.addEventListener("click", () => {
  janelaFavoritos.style.display = "none";
});

//LOCALSTORAGE DO CARINHO FAVORITOS
function salvarFavoritos() {
  localStorage.setItem("meusFavoritos", JSON.stringify(favoritos));
}

function carregarFavoritos() {
  const favoritosSalvos = localStorage.getItem("meusFavoritos");

  if (favoritosSalvos) {
    const produtosSalvos = JSON.parse(favoritosSalvos);
    favoritos.push(...produtosSalvos);
  }

  mostrarProdutosFavoritos();

  atualizarContadorFavoritos();
}

function ativarBotoesFavoritos() {
  const botoesFavoritos = document.querySelectorAll(".botaoFavorito");

  botoesFavoritos.forEach((botao) => {
    botao.addEventListener("click", () => {
      const idProduto = Number(botao.dataset.id);

      const jaEFavorito = favoritos.some((produto) => produto.id === idProduto);

      if (jaEFavorito) {
        const posicao = favoritos.findIndex(
          (produto) => produto.id === idProduto,
        );

        if (posicao !== -1) {
          favoritos.splice(posicao, 1);
          salvarFavoritos();
        }
      } else {
        const produtoEncontrado = produtos.find(
          (produto) => produto.id === idProduto,
        );

        if (produtoEncontrado) {
          favoritos.push(produtoEncontrado);
        }
      }

      salvarFavoritos();

      mostrarProdutosFavoritos();
      atualizarContadorFavoritos();
    });
  });
}

function mostrarProdutosFavoritos() {
  itensFavoritos.innerHTML = "";

  favoritos.forEach((produto) => {
    itensFavoritos.innerHTML += `

            <div class="itensFavoritos">

                <img src="${produto.imagem}"
                     alt="${produto.nome}">

                <div class="info-favorito">

                    <h4>${produto.nome}</h4>

                    <p>
                        ${produto.preco.toLocaleString("pt-BR", {
                          style: "currency",
                          currency: "BRL",
                        })}
                    </p>
                    <button class="botaoRemoverFavorito" data-id="${produto.id}">
                        ❌
                    </button>

                </div>

            </div>

        `;
  });
  ativarBotoesRemoverFavoritos();
}

//CONTADOR DE FAVORITOS
function atualizarContadorFavoritos() {
  botaoFavoritos.innerHTML = `
        <i class="bi bi-suit-heart-fill"></i>
        Favoritos (${favoritos.length})
    `;
}

function ativarBotoesRemoverFavoritos() {
  const botoesRemoverFavoritos = document.querySelectorAll(
    ".botaoRemoverFavorito",
  );

  botoesRemoverFavoritos.forEach((botao) => {
    botao.addEventListener("click", () => {
      const idRemover = Number(botao.dataset.id);

      const posicao = favoritos.findIndex(
        (produto) => produto.id === idRemover,
      );

      if (posicao !== -1) {
        favoritos.splice(posicao, 1);
      }

      mostrarProdutosFavoritos();
      atualizarContadorFavoritos();
    });
  });
}

// JANLEA POUPUP CONTATO
const botaoAbrirContatos = document.getElementById("abrirContatos");
const janelaContatos = document.getElementById("popupContatos");
const botaoFecharContatos = document.getElementById("fecharContatos");

botaoAbrirContatos.addEventListener("click", (evento) => {
  evento.preventDefault();

  janelaContatos.style.display = "block";
});
botaoFecharContatos.addEventListener("click", () => {
  janelaContatos.style.display = "none";
});

//JANELA DA MINHA CONTA
const btnMinhaConta = document.getElementById("minhaConta");
const popupMinhaConta = document.getElementById("popupMinhaConta");
const btnfecharMinhaConta = document.getElementById("fecharMinhaConta");

const botaoCriarConta = document.getElementById("criarConta");
const formularioMinhaConta = document.getElementById("formMinhaConta");
const mensagemMinhaConta = document.getElementById("mensagemMinhaConta");

btnMinhaConta.addEventListener("click", (evento) => {
  evento.preventDefault();
  popupMinhaConta.style.display = "block";
});

btnfecharMinhaConta.addEventListener("click", () => {
  popupMinhaConta.style.display = "none";
});

botaoCriarConta.addEventListener("click", () => {
  if (formularioMinhaConta.reportValidity()) {
    mensagemMinhaConta.textContent =
      "Dados validados! Cadastro de demonstração concluído.";
  }
});

const campoEmail = document.getElementById("emailConta");
const campoSenha = document.getElementById("senhaConta");

formularioMinhaConta.addEventListener("submit", (evento) => {
  evento.preventDefault();

  const emailDigitado = campoEmail.value.trim();

  const senhaDigitada = campoSenha.value;

  if (emailDigitado !== "" && senhaDigitada !== "") {
    mensagemMinhaConta.textContent =
      "Formulário preenchido! Login de demonstração.";
  } else {
    mensagemMinhaConta.textContent = "Preencha seu e-mail e sua senha.";
  }
});

//FOOTER CONTATOS , SOBRE, CATEGORIAS ETC
const botaoContatoRodape = document.getElementById("contatoRodape");

botaoContatoRodape.addEventListener("click", (evento) => {
  evento.preventDefault();
  janelaContatos.style.display = "block";
});

const botaoSobreRodape = document.getElementById("sobreRodape");
const janelaSobre = document.getElementById("popupSobre");

botaoSobreRodape.addEventListener("click", (evento) => {
  evento.preventDefault();
  janelaContatos.style.display = "block";
});

carregarFavoritos();

//Finalizar compra doi carrinho de compras
const botaoFinalizarCompra = document.getElementById("finalizarCompra");
const janelaFinalizar = document.getElementById("popupFinalizar");

const botaoFecharFinalizar = document.getElementById("fecharFinalizar");

const quantidadeFinalizar = document.getElementById("quantidadeFinalizar");

const totalFinalizar = document.getElementById("totalFinalizar");

const botaoConfirmarFinalizar = document.getElementById("confirmarFinalizar");

botaoFinalizarCompra.addEventListener("click", () => {
  if (carrinho.length === 0) {
    alert("Seu carrinho está vazio!");
    return;
  }

  const valorTotal = carrinho.reduce(
    (soma, produto) => soma + produto.preco,
    0,
  );

  quantidadeFinalizar.textContent = carrinho.length;

  totalFinalizar.textContent = valorTotal.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });

  janelaFinalizar.style.display = "block";
});

botaoFecharFinalizar.addEventListener("click", () => {
  janelaFinalizar.style.display = "none";
});

botaoConfirmarFinalizar.addEventListener("click", () => {
  janelaFinalizar.style.display = "none";

  popupCarrinho.style.display = "none";
});
