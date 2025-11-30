// ****** 1. Modifica el contenido del título, poniéndole tu nombre ****** */

// Recuperamos el elemento del título (h1 con id título) del HTML noticias.htm
const titulo = document.getElementById("titulo");
// También recuperamos la etiqueta title por si te referías a esa
const titleDelHead = document.querySelector("title");
// Cambiamos el contenido del h1 por mi nombre
titulo.textContent = "Carlos Engui García";

// Cambiamos el contenido de la etiqueta tittle
// 1º Forma más directa (y más usada)
document.title = "Carlos Engui García";
// 2º Forma, usando el DOM
titleDelHead.textContent = "Carlos Engui García";
// ----------------------------------------------------------------------------------

// ****** 2. Modifica la imagen que muestra el segundo artículo ****** */

// 1ª Forma de recuperar la 2ª imagen:
// Recuperamos la imagen del segundo artículo
const imagenSegundoArticulo = document
  .querySelectorAll("article")[1]
  .querySelector("img");

// 2ª Forma de recuperar la 2ª imagen:
const imagen2 = document.querySelector('[src="noticia2.jpg"]');

// 3ª Forma de recuperar la 2ª imagen:
// Recuperamos los articulos dentro del section con id noticias
const todosLosArticulos = document.querySelectorAll("#noticias article");
// Recuperamos el segundo artículo
const segundoArticulo = todosLosArticulos[1];
// Seleccionamos la imagen de dentro del ese artículo
const imagen = segundoArticulo.querySelector("img");

// Modificamos su atributo src:
imagen.src = "mi_foto.jpg";
// 1ª Forma de cambiar la imagen y más usada (cambiando la ruta de la imagen)
imagenSegundoArticulo.src = "mi_foto.jpg";
// 2ª Forma, usando el método del DOM setAttribute(nombre_del_atributo, valor)
imagenSegundoArticulo.setAttribute("src", "mi_foto.jpg");
// ----------------------------------------------------------------------------------

// ****** 3. Oculta el último articulo. ******//

// 1º Forma de ocultar el último artículo:
// Recuperamos todos los artículos
const articulos = document.querySelectorAll("article");
// Seleccionamos el último
const ultimoArticulo = articulos[articulos.length - 1];
// O aplicamos un estilo de ocultación al último con .style.visibility = "hidden";
ultimoArticulo.style.visibility = "hidden";
// O aplicamos un estilo de ocultación al último con style.display = "none";
ultimoArticulo.style.display = "none";
/*
O ambas versiones en una sola línea:
document.querySelectorAll("article")[articulos.length - 1].style.visibility = "hidden";
document.querySelectorAll("article")[articulos.length - 1].style.display = "none";
*/
/*
Otra forma parecida sería crear una una norma CSS con una clase (".oculto", por ejemplo)
con display: none; y a ese último artículo le aplicamos esa clase: 

      ultimoArticulo.classList.add("oculto");

Podríamos ponerle opacidad 0 (style.opacity= "0"), pero el elemento mantendría el espacio 
que ocupa

También podríamos haberla eliminado con ultimoArtículo.remove(); pero el enunciado 
dice ocultar
*/

// 2ª Forma:
// Recuperamos el elemento section con id "noticias" que contiene todos los articles
const sectionConArticles = document.querySelector("#noticias");
/*
Seleccionamos el último elemento div (hijo directo de section) que contiene los 
últimos articles
*/
const ultimoDiv = sectionConArticles.lastElementChild;
/*
Dentro de ese div, seleccionamos su último elemento hijo directo 
(que corresponde al último article)
*/
const ultimoArticle = ultimoDiv.lastElementChild;
/*
Ya tenemos el último article por lo que podemos ocultarlo de las 3 formas que dije 
anteriormente en la 1º forma
*/
ultimoArticle.style.display = "none";

// 3ª Forma, en una sola línea:
// Seleccionamos el último de todos los artículos
const ocultarUltimoArticulo =
  document.querySelectorAll("article")[
    document.querySelectorAll("article").length - 1
  ];
// Lo ocultamos de las 2 formas posibles
ocultarUltimoArticulo.style.visibility = "hidden";
ocultarUltimoArticulo.style.display = "none";
// ----------------------------------------------------------------------------------

/* 
****** 4. Recorre los artículos y añade al inicio de la cabecera el número de  ****** 
                         noticia (1- Hospitalizado...)
*/

// 1ª forma:
// Recuperamos todos los articles
const articles = document.querySelectorAll("article");
// Iteramos sobre ellos
articles.forEach((elemento, indice) => {
  // Recuperamos su primer div
  const primerDiv = elemento.firstElementChild;
  // Insertamos lo que nos pide (indice + 1 es porque el array empieza por 0)
  primerDiv.textContent = `${indice + 1} - ${primerDiv.textContent}`;
});

// 2ª Forma (si el html tuviera otros articles fuera de la section con id "noticias"):
// Recuperamos todos los articles dentro de section con id "noticias"
/* ---Lo comento para que no me duplique el número ---
const articles2 = document.querySelectorAll("#noticias article");
// Recorremos cada article
articles2.forEach((elemento, indice) => {
  // Recuperamos el div
  const cabecera = elemento.querySelector("div");
  // Ponemos lo que nos pide
  cabecera.textContent = `${indice + 1} - ${cabecera.textContent}`;
});
*/
// ----------------------------------------------------------------------------------

/*
****** 5. Añade la clase cabecera (ya esta declarada en los estilos), al primer div 
       de cada artículo. ****** 
*/

// 1ª Forma:
// Recuperamos todos articles
const articles3 = document.querySelectorAll("article");
// Recorremos todos los articles
articles3.forEach((elemento) => {
  // Recuperamos el primer div
  const div = elemento.firstElementChild;
  // Si no estamos seguros que el primer elemento sea un div
  // Recuperamos la primera ocurrencia del elemento div del elemento
  const div1 = elemento.querySelector("div");
  // Comprobamos que exista y si es así, le asignamos la clase cabecera
  if (div1) div1.classList.add("cabecera");
  // Le añadimos la clase "cabecera"
  div.classList.add("cabecera");

  // Ejemplo en una línea
  //elemento.firstElementChild.classList.add("cabecera");
});

// 2ª Forma:
// Recuperamos todos los articulos dentro del section con id "noticias"
const articlesDentroDeSectionConIdNoticias =
  document.querySelectorAll("#noticias article");
// Recorremos el array resultante
articlesDentroDeSectionConIdNoticias.forEach((articulo) => {
  // Recuperamos el primer div dentro del artículo
  const primeDiv = articulo.firstElementChild;
  // Le añadimos la clase "cabecera"
  articulo.firstElementChild.classList.add("cabecera");

  // Ejemplo en una línea
  //elemento.firstElementChild.classList.add("cabecera");
});
// ----------------------------------------------------------------------------------

/*
****** 6. Busca en todos los artículos donde aparece la cadena ******
      "Servicio Murciano de Salud", y sustitúyela por "S.M.S" (¿método replace de cadenas?)
*/
// 1ª  Forma:
// Recuperamos todos los artículos
let articles4 = document.querySelectorAll("article");
// Recorremos el array resultante
articles4.forEach((articulo) => {
  // Recuperamos cada div del artículo con clase cuerpo
  const cuerpo = articulo.querySelector(".cuerpo");
  // Reemplazamos (todas las coincidencias) lo que nos pide y se lo asignamos a una constante cuerpo
  const contenido = cuerpo.textContent.replaceAll(
    "Servicio Murciano de Salud",
    "S.M.S"
  );
  // Ponemos dicho contenido
  cuerpo.textContent = contenido;
});

// 2ª Forma:
// Recuperamos todos los articulos dentro del section con id "noticias"
const articlesDentroDeSectionConIdNoticias2 =
  document.querySelectorAll("#noticias article");
// Recorremos el array resultante
articlesDentroDeSectionConIdNoticias2.forEach((articulo) => {
  // Recuperamos los divs dentro del artículo
  const divs = articulo.querySelectorAll("div");
  // Recorremos el array resultante
  divs.forEach((div) => {
    div.textContent = div.textContent.replaceAll(
      "Servicio Murciano de Salud",
      "S.M.S"
    );
  });
});

// 3ª Forma:
// Recorremos los divs con clase cuerpo dentro de los artículos de id noticias
document.querySelectorAll("#noticias article .cuerpo").forEach((div) => {
  // Verificamos si el texto contiene la cadena a reemplazar
  if (div.textContent.includes("Servicio Murciano de Salud")) {
    // Si contiene la cadena
    div.textContent = div.textContent.replaceAll(
      // La reemplazamos
      "Servicio Murciano de Salud",
      "S.M.S"
    );
  }
});
