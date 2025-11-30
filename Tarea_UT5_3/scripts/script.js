/*
Crea utilizando javascript y métodos del DOM, dos campos de entrada de texto y dos botones con la siguiente funcionalidad:
(ver imagen_de_ejemplo.jpg)
1. Se escribe un mensaje de error la página (no un alert), si pulsan añadir y eliminar y no se han rellenado ambos campos.
2. Si pulsan añadir se crea una nueva línea en el listado en forma de tabla.
3. Si pulsan añadir y la persona ya está en la tabla, escribimos un mensaje de error en la página.
4. Si pulsan eliminar, eliminamos la persona de la tabla, o avisamos en caso de que no exista.
*/

// Importaciones de las funciones del archivo funciones.js
import {
  crearTabla,
  hayCamposVacíos,
  existeUsuario,
  contenidoDelMensaje,
  mostrarMensajeTemporal,
  confirmarEliminacion,
  limpiarErrores,
  limpiarCampos,
} from "./funciones.js";

// Como cada ejercicio de esta tarea tiene su HTML, he creado uno (index.html) para esta y vinculado este .js y un style.css

// *********************************** CREAMOS UN CONTENEDOR GENERAL QUE LO CONTENDRÁ TODO *********************************** //
// Creamos un contenedor para todos los componentes de este ejercicio
const contenedorGeneral = document.createElement("div");
// Le asignamos una clase (podría usar un id pero por si posteriormente se introduce más elementos)
contenedorGeneral.classList.add("contenedor-general");

// **************************************** CREAMOS LOS 2 CAMPOS DE ENTRADA DE TEXTO **************************************** //
// Creamos los elementos input
const campoDeEntradaNombre = document.createElement("input");
const campoDeEntradaApellido = document.createElement("input");

/* 
Como, al crearlos, por defecto es de tipo text, 
no hace falta asignarle el tipo.
*/

// Le ponemos sus placeholder
campoDeEntradaNombre.placeholder = "Nombre";
campoDeEntradaApellido.placeholder = "Apellido";

// Le asignamos un id para darle su diseño posteriormente en el CSS
campoDeEntradaNombre.id = "nombre";
campoDeEntradaApellido.id = "apellido";

// ************************************************* CREAMOS LOS 2 BOTONES ************************************************* //
// Creamos los elementos button
const botonAnadir = document.createElement("button");
const botonEliminar = document.createElement("button");

// Le ponemos el texto que mostrará
botonAnadir.textContent = "Añadir";
botonEliminar.textContent = "Eliminar";

// Le asignamos un id para darle su diseño posteriormente en el CSS
botonAnadir.id = "botonNombre";
botonEliminar.id = "botonApellido";

// ************************************** CREAMOS EL PÁRRAFO PARA EL MENSAJE DE ERROR ************************************** //
// Creamos un párrafo que contendrá el mensaje de error (en el caso que lo hubiera) con .opacity= "0" para que
const parrafoMensaje = document.createElement("p");
// Le asignamos un id
parrafoMensaje.id = "mensajePermanente";

// ** CREAMOS UN CONTENEDOR QUE CONTENDRÁN LOS CONTROLES ** //
// Creamos un contenedor para los 2 campos de texto y los 2 botones
const divControles = document.createElement("div");
// Le asignamos un id
divControles.id = "contenedor-controles";

// Agregamos los controles al contenedor que acabamos de crear
divControles.append(
  campoDeEntradaNombre,
  campoDeEntradaApellido,
  botonAnadir,
  botonEliminar
);

// *************************************************** CREAMOS LA TABLA **************************************************** //
const { tabla, cuerpoDeTabla } = crearTabla();

// Agregamos todos los elementos en el contenedor general
contenedorGeneral.append(divControles, parrafoMensaje, tabla);

// ************************ Insertamos el contenedor general con todo en el body del HTML vinculado ************************ //
document.body.appendChild(contenedorGeneral);

// ************************************** CAPTURAMOS EL EVENTO CLICK DEL BOTÓN AÑADIR ************************************** //
botonAnadir.addEventListener("click", () => {
  /*
  Recuperamos los valores de los 2 campos de texto sin posibles 
  espacios al inicio y/o al final
  */
  const nombre = campoDeEntradaNombre.value.trim();
  const apellido = campoDeEntradaApellido.value.trim();

  // Si hay campos vacíos, salimos de la función (punto 1)
  if (
    hayCamposVacíos(
      parrafoMensaje,
      campoDeEntradaNombre,
      nombre,
      campoDeEntradaApellido,
      apellido
    )
  ) {
    return; // Salimos de la función
  }

  const resultadoExisteUsuario = existeUsuario(cuerpoDeTabla, nombre, apellido);

  // Comprobamos si existe ese usuario (punto 3)
  // if (resultadoExisteUsuario.existe(cuerpoDeTabla, nombre, apellido)) {
  if (resultadoExisteUsuario.existe) {
    // Asignamos la clase borde-rojo a los 2 campos de texto
    campoDeEntradaNombre.classList.add("borde-rojo");
    campoDeEntradaApellido.classList.add("borde-rojo");

    const indice =
      Array.from(cuerpoDeTabla.rows).indexOf(resultadoExisteUsuario.fila) + 1;
    contenidoDelMensaje(
      parrafoMensaje,
      `Error: ${nombre} ${apellido} ya existe en la tabla. Es la ${indice}ª persona de la tabla.`
    );

    // Salimos de la función
    return;
  }

  /*
    Eliminamos la clase borde-rojo de ambos campos de texto y el posible
    mensaje de error le quitamos el texto
    */
  limpiarErrores(parrafoMensaje, campoDeEntradaNombre, campoDeEntradaApellido);

  /*
  Llegado a esta altura del código, se ha realizado las 2 comprobaciones
  que pide el enunciado para este botón de añadir (punto 1 y punto 3),
  por lo que podemos añadir al usuario a la tabla (punto 2)
  */

  // Creamos una fila
  const fila = document.createElement("tr");

  // Creamos las 2 celdas para el nuevo nombre y apellido
  const celdaNombreNuevo = document.createElement("td");
  const celdaApellidoNuevo = document.createElement("td");

  // Le ponemos sus textos a ambas celdas
  celdaNombreNuevo.textContent = nombre;
  celdaApellidoNuevo.textContent = apellido;

  // Agregamos ambas celdas a la fila
  fila.append(celdaNombreNuevo, celdaApellidoNuevo);

  // Agregamos la fila al cuerpo de la tabla que ya tenemos
  cuerpoDeTabla.appendChild(fila);

  // Limpiamos la/s señal/es de error/es
  limpiarErrores(parrafoMensaje, campoDeEntradaNombre, campoDeEntradaApellido);

  // Mostramos un mensaje al usuario
  mostrarMensajeTemporal(
    parrafoMensaje,
    `Se ha añadido correctamente a ${nombre} ${apellido}`
  );

  // Limpiamos los campos de texto
  limpiarCampos(campoDeEntradaNombre, campoDeEntradaApellido);
});

// ************************************* CAPTURAMOS EL EVENTO INPUT DEL BOTÓN AÑADIR **************************************//
// Cuando el usuario escriba en el campo nombre, quitamos el borde rojo
campoDeEntradaNombre.addEventListener("input", () => {
  campoDeEntradaNombre.classList.remove("borde-rojo");
  // Si ambos campos ya no tienen error, limpiamos el mensaje
  if (!campoDeEntradaApellido.classList.contains("borde-rojo")) {
    contenidoDelMensaje(parrafoMensaje, "");
  }

  // Permitimos solo letras (incluyendo acentos, ñ y espacios)
  campoDeEntradaNombre.value = campoDeEntradaNombre.value.replace(
    /[^a-záéíóúüñA-ZÁÉÍÓÚÜÑ\s]/g,
    ""
  );
});

// ************************************ CAPTURAMOS EL EVENTO CLICK DEL BOTÓN ELIMINAR ************************************ //
botonEliminar.addEventListener("click", () => {
  /*
  Recuperamos los valores de los 2 campos de texto sin posibles 
  espacios al inicio y/o al final
  */
  const nombre = campoDeEntradaNombre.value.trim();
  const apellido = campoDeEntradaApellido.value.trim();

  // Si hay campos vacíos, salimos de la función (punto 1)
  if (
    hayCamposVacíos(
      parrafoMensaje,
      campoDeEntradaNombre,
      nombre,
      campoDeEntradaApellido,
      apellido
    )
  )
    return; // Salimos de la función

  // Comprobamos si existe o no esa persona
  const resultadoExisteUsuario = existeUsuario(cuerpoDeTabla, nombre, apellido);

  // Si no existe la persona, no podemos eliminarla
  if (!resultadoExisteUsuario.existe) {
    // Asignamos la clase borde-rojo a los 2 campos de texto
    campoDeEntradaNombre.classList.add("borde-rojo");
    campoDeEntradaApellido.classList.add("borde-rojo");
    // Añadimos la clase de mensaje de error (rojo y negrita)
    parrafoMensaje.classList.add("mensaje-error");
    contenidoDelMensaje(
      parrafoMensaje,
      `Error: No podemos eliminar a ${nombre} ${apellido}, ya que no existe en la tabla.`
    );

    // Si existe, podremos eliminarla
  } else {
    // Preguntamos antes si está seguro de eliminar a esa persona

    /* // Si dice que no (retorno false del método en la condicional)
    if (!confirmarEliminacion(nombre, apellido)) {
      // Salimos de la función
      return;
    }
    */

    // Preguntamos antes si está seguro de eliminar a esa persona
    confirmarEliminacion(nombre, apellido).then((confirmado) => {
      if (!confirmado) {
        return; // Si canceló, no hacemos nada
      }
      // Si dice que si...

      // Eliminamos la persona (la fila correspondiente a esa persona en la tabla) (punto 3)
      cuerpoDeTabla.removeChild(resultadoExisteUsuario.fila);

      /*
      Eliminamos la clase borde-rojo de ambos campos de texto y el posible
      mensaje de error le quitamos el texto
      */
      limpiarErrores(
        parrafoMensaje,
        campoDeEntradaNombre,
        campoDeEntradaApellido
      );

      // Mostramos un mensaje al usuario
      mostrarMensajeTemporal(
        parrafoMensaje,
        `Se ha eliminado correctamente a ${nombre} ${apellido}`,
        4000
      );

      // Limpiamos los campos de texto
      limpiarCampos(campoDeEntradaNombre, campoDeEntradaApellido);
    });
  }
});

// ************************************ CAPTURAMOS EL EVENTO INPUT DEL BOTÓN ELIMINAR *********************************** //
// Cuando el usuario escriba en el campo apellido, quitamos el borde rojo
campoDeEntradaApellido.addEventListener("input", () => {
  campoDeEntradaApellido.classList.remove("borde-rojo");
  // Si ambos campos ya no tienen error, limpiamos el mensaje
  if (!campoDeEntradaNombre.classList.contains("borde-rojo")) {
    contenidoDelMensaje(parrafoMensaje, "");
  }

  // Permitimos solo letras (incluyendo acentos, ñ y espacios)
  campoDeEntradaApellido.value = campoDeEntradaApellido.value.replace(
    /[^a-záéíóúüñA-ZÁÉÍÓÚÜÑ\s]/g,
    ""
  );
});
