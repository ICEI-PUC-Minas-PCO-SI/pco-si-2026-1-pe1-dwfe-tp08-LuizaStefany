//B1 Definição dos dados (JSON)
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
      generos: ["historia"],
      nota: 9,
      assistido: false
   },

   {
      id: 4,
      titulo: "O conto da aia",
      tipo: "serie",
      ano: 2017,
      generos: ["drama"],
      nota: 9,
      assistido: true
   },

   {
      id: 5,
      titulo: "O diabo veste prada 2",
      tipo: "filme",
      ano: 2026,
      generos: ["comedia"],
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
   },
]


//B.2 Acesso e leitura dos dados

//mostrar catalogo completo
console.log("Catálogo completo:");
console.log(catalogo);

//titulo do primeiro item
console.log("Título do primeiro item:");
console.log(catalogo[0].titulo);

//ano do ultimo item
console.log("Ano do último item:");
console.log(catalogo[catalogo.length - 1].ano);

//segundo genero do terceiro item
console.log("Segundo gênero do terceiro item:");

if (catalogo[2].generos.length > 1) {
    console.log(catalogo[2].generos[1]);
} else {
    console.log("O terceiro item não possui segundo genero.");
}

//B.3. Iterações com iterators (tarefas)

//A) Listagem com forEach
catalogo.forEach(item => {
   console.log(`- [${item.tipo}] ${item.titulo} (${item.ano})`);
});

//B) Transformação com map
const titulosEmCaixaAlta = catalogo.map(item => item.titulo.toUpperCase());

console.log(titulosEmCaixaAlta);

//C) Seleção com filter
const naoAssistidos = catalogo.filter(item => item.assistido === false);

//D) Busca com find
catalogo.some

//E) Agregação com reduce

//F) Checagens com some e every