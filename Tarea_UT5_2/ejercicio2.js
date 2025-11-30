// Completa el archivo ejercicio2.js para crear los siguientes elementos en la web://

// ****** 1. Un título con tu nombre ****** */
// Creamos un elemento título (h1)
const titulo = document.createElement("h1");
// Le ponemos mi nombre
titulo.textContent = "EJERCICIO CARLOS ENGUI";
// Agregamos el título al body
document.body.appendChild(titulo);
// ----------------------------------------------------------------------------------------

// ****** 2. Un elemento contenedor, que contendrá los artículos de la tienda ****** */

// Creamos un elemento contenedor (div)
const div = document.createElement("div");
// Siguiendo la forma del ejercicio 1, le agregamos un id "bicicletas"
div.id = "bicicletas";
// Agregamos el section al body
document.body.appendChild(div);
// ----------------------------------------------------------------------------------------

/*
****** 3. Cada artículo contiene un nombre, una descripción, un precio y una imagen. ****** 
       Estos datos los leemos del array datos, que tenemos disponible en el archivo 
       datos.js ya se encuentra cargado en la web
*/

// Recorremos el array de datos (como ya está enlazado en el html, ya lo tenemos disponible)
datos.forEach((elemento) => {
  // ** CREAMOS LOS ELEMENTOS NECESARIOS */

  // CREAMOS ARTICULO //
  // Siguiendo la temática del ejercicio 1, creamos un article
  const article = document.createElement("article");
  // Asignamos la clase "bicicleta" al article
  article.classList.add("bicicleta");

  // CREAMOS TITULO (nombre)//
  // Creamos un titulo (h2)
  const nombre = document.createElement("h2");
  // Le ponemos el nombre del elemento correspondiente en cada iteración
  nombre.textContent = elemento.nombre;
  // Le asignamos la clase "nombre" para usarlo después en el CSS
  nombre.classList.add("nombre");

  // CREAMOS DESCRIPCION //
  // Creamos un párrafo para la descripción
  const parrafoDescripcion = document.createElement("p");
  // Le ponemos la descripción correspondiente
  parrafoDescripcion.textContent = elemento.descripcion;
  // Le ponemos la clase "descripcion"
  parrafoDescripcion.classList.add("descripcion");

  // CREAMOS PRECIO //
  // Creamos un párrafo para el precio
  const parrafoPrecio = document.createElement("p");
  // Le ponemos el precio correspondiente
  parrafoPrecio.textContent = `${elemento.precio} €`;
  // Le ponemos la clase descripcion
  parrafoPrecio.classList.add("precio");

  // CREAMOS LA IMAGEN //
  // Creamos un elemento imagen (image)
  const image = document.createElement("img");
  // Asignamos la ruta correspondiente
  image.src = elemento.imagen;
  //Otra forma:
  // image.setAttribute("src", elemento.imagen);
  // Le añadimos el nombre del elemento como texto alternativo
  image.alt = elemento.nombre;
  // Le ponemos la clase "imagen"
  image.classList.add("imagen");

  // ** AGREGAMOS LOS ELEMENTOS EN SU ORDEN ** //

  /*
  Agregamos al artículo el título (h1) del nombre, el párrafo (p) de la descripción, 
  el párrafo (p) del precio y la imagen
  */
  article.append(nombre, parrafoDescripcion, parrafoPrecio, image);

  // Agregamos el artículo al div que contiene todos los artículos
  div.appendChild(article);
});
// ----------------------------------------------------------------------------------------
/*
****** 4. Añade las clases necesarias a los elementos y completa el archivo ******
       estilos.css para conseguir un aspecto similar al del enunciado.

        -Clases añadidas en este .js y css (ver archivo estilos.css) completado :
              
              - Para el título h1 y h2  no ha hecho falta añadirle clase ya que sólo hay uno 
                de cada en el documento HTM por lo que con poner la regla para el selector 
                en específico (h1 y h2) es suficiente.

              - Para el contenedor principal (div) he considerado que mejor que una clase,
                se debería poner un id ya que es único y no se repiten más divs en el 
                resto del HTM.

              -A cada artículo (tarjeta) le he asignado la clase "bicicleta" ya que el 
              contenedor tiene varios (8 en el array inicial de la tarea) y las reglas
              que ponga se repetirán en cada bicicleta (tarjeta).

              -He usado tanto el selector h2 como la clase "nombre" para manejar el 
               diseño del nombre de la bicicleta en la hoja de estilos.
               Lo he realizado así por semántica ya que el documento puede tener
               más h2 posteriormente. Así los elementos con clase "nombre" van 
               por un lado (ya que mencionas que puede que aumente el array de elementos)
               y los h2 futuros, por otro.
               Si el HTM, estamos seguros que no vamos a incluir más h2, podríamos unificarlos
               en uno con h2.nombre o mejor, usar sólo uno de ellos, es decir, usar sólo el 
               selector h2 o sólo la clase "nombre".

              -Para la descripción le he puesto la clase "descripcion".

              -Para el precio le he puesto la clase "precio".

              -Para la imagen le he puesto la clase "image".

        -Nota: Le he añadido (por estética) un poco de separación inferior (margin-bottom) más 
               que los que se aprecia en tu imagen de ejemplo en el enunciado (si le quitamos las 
               separaciones que pueda darle el navegador por defecto y eliminamos estos margin-bottom 
               que indico, se quedaría todo pegado como en la imagen de ejemplo (ver imagen Resultado 
               ejercicio 2.png)):

                  -De 0.5em en el h2 (aunque sea el mismo elemento que el nombre en un principio,como 
                   dije anteriormente, lo he separado por posible h2 futuros que no sean de nombre).

                  -Una separación mínima de 0.1em en el nombre, la descripción y el precio.

              
*/
// ----------------------------------------------------------------------------------------
// NOTA: El ejemplo contiene 8 artículos, pero el código generado debería funcionar con cualquier número de artículos.
// No es necesario editar el archivo .htm
// Veamos un ejemplo de un posible resultado... (ver Resultado ejercicio 2.png)
