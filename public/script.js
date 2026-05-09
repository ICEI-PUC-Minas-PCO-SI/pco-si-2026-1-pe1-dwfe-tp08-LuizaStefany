// B1 Definição dos dados (JSON)

const catalogo = [
   {
      id: 1,
      titulo: "Cinderela",
      tipo: "filme",
      ano: 2015,
      generos: ["conto de fadas", "conto maravilhoso"],
      nota: 9,
      assistido: true
   },

   {
      id: 2,
      titulo: "Euphoria",
      tipo: "serie",
      ano: 2019,
      generos: ["drama"],
      nota: 8,
      assistido: true
   },

   {
      id: 3,
      titulo: "The Crown",
      tipo: "serie",
      ano: 2016,
      generos: ["história"],
      nota: 9,
      assistido: false
   },

   {
      id: 4,
      titulo: "O Conto da Aia",
      tipo: "serie",
      ano: 2017,
      generos: ["drama"],
      nota: 9,
      assistido: true
   },

   {
      id: 5,
      titulo: "O Diabo Veste Prada 2",
      tipo: "filme",
      ano: 2026,
      generos: ["comédia"],
      nota: 9,
      assistido: false
   },

   {
      id: 6,
      titulo: "A Meia-Irmã Feia",
      tipo: "filme",
      ano: 2025,
      generos: ["terror", "drama"],
      nota: 7,
      assistido: false
   }
];


// B2 Acesso e leitura dos dados

// Mostrar catálogo completo
console.log("Catálogo completo:");
console.log(catalogo);

// Título do primeiro item
console.log("Título do primeiro item:");
console.log(catalogo[0].titulo);

// Ano do último item
console.log("Ano do último item:");
console.log(catalogo[catalogo.length - 1].ano);

// Segundo gênero do terceiro item
console.log("Segundo gênero do terceiro item:");

if (catalogo[2].generos.length > 1) {
   console.log(catalogo[2].generos[1]);
} else {
   console.log("O terceiro item não possui segundo gênero.");
}


// B3 Iterações com iterators (tarefas)

// A) Listagem com forEach
console.log("Lista de títulos:");

catalogo.forEach(item => {
   console.log(`- [${item.tipo}] ${item.titulo} (${item.ano})`);
});


// B) Transformação com map
const titulosEmCaixaAlta = catalogo.map(item => item.titulo.toUpperCase());

console.log("Títulos em maiúsculo:");
console.log(titulosEmCaixaAlta);


// C) Seleção com filter
const naoAssistidos = catalogo.filter(item => item.assistido === false);

console.log("Quantidade de não assistidos:");
console.log(naoAssistidos.length);


// D) Busca com find
const melhorItem = catalogo.find(item => item.nota >= 9);

if (melhorItem) {
   console.log("Primeiro item com nota maior ou igual a 9:");
   console.log(melhorItem.titulo + " - Nota: " + melhorItem.nota);
} else {
   console.log("Nenhum item encontrado.");
}

// E) Agregação com reduce
const media = catalogo.reduce((soma, item) => soma + item.nota, 0) / catalogo.length;

const assistidos = catalogo.filter(item => item.assistido === true);

const mediaAssistidos =
   assistidos.reduce((soma, item) => soma + item.nota, 0) / assistidos.length;

console.log("Média geral:");
console.log(media.toFixed(2));

console.log("Média dos assistidos:");
console.log(mediaAssistidos.toFixed(2));


// F) Checagens com some e every
const existeAntigo = catalogo.some(item => item.ano < 2000);

const todosTemGenero = catalogo.every(item => item.generos.length > 0);

console.log("Existe item antes de 2000?");
console.log(existeAntigo);

console.log("Todos possuem pelo menos 1 gênero?");
console.log(todosTemGenero);


// B4 Saída na tela (DOM simples)

const filmes = catalogo.filter(item => item.tipo === "filme").length;
const series = catalogo.filter(item => item.tipo === "serie").length;

// Ranking Top 3
const ranking = [...catalogo]
   .sort((a, b) => b.nota - a.nota)
   .slice(0, 3);

document.getElementById("output").innerHTML = `
<h2>Resumo do Catálogo</h2>

<p>Total de itens: ${catalogo.length}</p>
<p>Quantidade de filmes: ${filmes}</p>
<p>Quantidade de séries: ${series}</p>
<p>Não assistidos: ${naoAssistidos.length}</p>
<p>Média geral: ${media.toFixed(2)}</p>

<h3>Top 3 Notas</h3>
<ol>
   <li>${ranking[0].titulo} - ${ranking[0].nota}</li>
   <li>${ranking[1].titulo} - ${ranking[1].nota}</li>
   <li>${ranking[2].titulo} - ${ranking[2].nota}</li>
</ol>
`;