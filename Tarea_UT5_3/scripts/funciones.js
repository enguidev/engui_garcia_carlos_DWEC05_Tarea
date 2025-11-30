// Método para crear una tabla
export function crearTabla() {
  // ** CREAMOS LA TABLA ** //
  // Creamos la tabla
  const tabla = document.createElement("table");

  // Creamos la cabecera
  const cabecera = document.createElement("thead");
  const filaDeCabecera = document.createElement("tr");

  // Creamos las celdas para el nombre y el apellido
  const celdaNombre = document.createElement("th");
  const celdaApellido = document.createElement("th");

  // Le asignamos su contenido de texto
  celdaNombre.textContent = "Nombre";
  celdaApellido.textContent = "Apellido";

  // Agregamos las celdas a la fila de la cabecera
  filaDeCabecera.append(celdaNombre, celdaApellido);

  // Agregamos la cabecera
  cabecera.appendChild(filaDeCabecera);

  // Creamos le cuerpo de la tabla
  const cuerpoDeTabla = document.createElement("tbody");

  // Insertamos la cabecera y el cuerpo a la tabla
  tabla.append(cabecera, cuerpoDeTabla);

  // Retornamos la tabla y el cuerpo de la misma
  return { tabla, cuerpoDeTabla };
}

/*
Función auxiliar de la función posiblesCamposVacios()
Retorna true si hay alguno o los 2 campos vacíos
Retorna false si los campos no están vacíos
*/
export function hayCamposVacíos(
  parrafoMensaje,
  campoDeEntradaNombre,
  nombre,
  campoDeEntradaApellido,
  apellido
) {
  return posiblesCamposVacios(
    parrafoMensaje,
    campoDeEntradaNombre,
    nombre,
    campoDeEntradaApellido,
    apellido
  );
}

/*
Método para saber si se ha rellenado algunos de los campos
Retorna true si tiene contenido o false si no tiene
*/
function posiblesCamposVacios(
  parrafoMensaje,
  campoNombre,
  valorDelNombre,
  campoApellido,
  valorDelApellido
) {
  // Si está vacío (o contiene sólo espacios) ambos campos
  if (valorDelNombre.trim() === "" && valorDelApellido.trim() === "") {
    // Asignamos la clase borde-rojo a los 2 campos de texto
    campoNombre.classList.add("borde-rojo");
    campoApellido.classList.add("borde-rojo");

    // Retornamos el mensaje que rellene los 2 campos de texto
    contenidoDelMensaje(parrafoMensaje, "Error: Debe rellenar ambos campos.");

    return true; // Retornamos true
  }

  // En cambio, si es el campo nombre está vacío (o contiene sólo espacios)
  else if (valorDelNombre.trim() === "") {
    // Asignamos la clase borde-rojo al campo nombre
    campoNombre.classList.add("borde-rojo");

    // Retornamos el mensaje que rellene el campo nombre
    contenidoDelMensaje(parrafoMensaje, "Error: Debe rellenar el campo nombre");
    return true; // Retornamos true
  }

  // Si es el campo apellido
  else if (valorDelApellido.trim() === "") {
    // Asignamos la clase borde-rojo al campo apellido
    campoApellido.classList.add("borde-rojo");
    //Retornamos el mensaje que rellene el campo apellido
    contenidoDelMensaje(
      parrafoMensaje,
      "Error: Debe rellenar el campo apellido"
    );
    return true; // Retornamos true

    // Si tiene texto los 2 campos (el único caso que nos faltaría)
  } else {
    /*
    Eliminamos la clase borde-rojo de ambos campos de texto y el posible
    mensaje de error le quitamos el texto
    */
    limpiarErrores(parrafoMensaje, campoNombre, campoApellido);

    // Eliminamos el mensaje
    contenidoDelMensaje(parrafoMensaje, "");

    return false; // Retornamos false
  }
}

/*
Método que recibe por parámetro el cuerpo de la tabla, el nombre y el 
apellido a buscar y retorna un objeto con:
  -existe: true o false, según exista la persona en la tabla o no.
  -fila: la fila (tr) donde está esa persona, o null si no la encuentra
 */
export function existeUsuario(cuerpoDeTabla, nombre, apellido) {
  // Recorremos cada fila del cuerpo de la tabla
  for (const fila of cuerpoDeTabla.rows) {
    /*
    Creamos 2 constantes para recuperar el valor de la celda con el nombre y del
    apellido. Le quitamos los posibles espacios al inicio y/o al final y lo 
    pasamos todo a minúsculas para que ignore mayúsculos y/o minúsculas.
    */
    const celdaDelNombre = fila.cells[0].textContent.trim().toLowerCase();
    const celdaDelApellido = fila.cells[1].textContent.trim().toLowerCase();

    /*
    Hacemos lo mismo con el nombre y apellido pasados por parámetros
    menos lo de quitar los posibles espacios porque ya le pasamos el 
    parámetro con el método trim() desde el script script.js
    */
    const nombrePasadoPorParametro = nombre.toLowerCase();
    const apellidoPasadoPorParametro = apellido.toLowerCase();

    // Ahora podemos comparar si coinciden
    // Si coinciden...
    if (
      celdaDelNombre === nombrePasadoPorParametro &&
      celdaDelApellido === apellidoPasadoPorParametro
    )
      return { existe: true, fila }; // Retornamos un objeto con true y la fila
  }

  // Si no coincide...
  return { existe: false, fila: null }; // Retornamos un objeto con false y null como valor de fila
}

/*
Método para mostrar el mensaje de error (pasándole un string de mínimo un carácter) 
o no mostrar nada (pasándole una cadena vacía "").
Recibe también el párrafo.
*/
export function contenidoDelMensaje(parrafo, mensaje) {
  parrafo.textContent = mensaje;
}

/*
Método que recibe por parámetro:
  -elemento: elemento donde se mostrará el mensaje
  -mensaje: texto a mostrar
  -tiempoEnMiliSegundos: tiempo en milisegundos que se mostrará antes de eliminarse (si no 
   se pone nada en este parámetro, por defecto serán 3000 (3 segundos))
Asigna el mensaje pasado por parámetro al elemento
Agrega la clase "mensaje-exito"
Tras ese tiempo, elimina el texto
*/
export function mostrarMensajeTemporal(
  elemento,
  mensaje,
  tiempoEnMiliSegundos = 3000
) {
  // Escribimos el mensaje en el elemento pasado por parámetro
  elemento.textContent = mensaje;

  // Agregamos la clase "mensaje-exito"
  elemento.classList.add("mensaje-exito");

  // Pasado el tiempo...
  setTimeout(() => {
    // Eliminamos el contenido
    elemento.textContent = "";
  }, tiempoEnMiliSegundos);
}

/*
Método que recibe por parámetro:
   -nombre: nombre de la persona eliminar
   -apellido: apellido de la persona eliminar
Crea un modal (con un fondo oscuro semi-transparente)
con 2 botones (Eliminar y cancelar), la cual, mediante
una promesa, esperamos la contestación del usuario, es decir, 
si ha pulsado en eliminar (devolverá true en el resolve) y 
si ha pulsado cancelar (devolverá false en el resolve)
*/
export function confirmarEliminacion(nombre, apellido) {
  /*
  Creamos una promesa porque no sabemos cuando hará click el usuario 
  en el botón:
     -eliminar (el resolve será true)
     -cancelar (el resolve será false)
  que crearemos
  */
  return new Promise((resolve) => {
    // ************************************** DEL MODAL ************************************** //

    // *** CREAMOS LA CAPA *** //
    /*
    Creamos un contenedor que será una capa negra semi-transparente 
    que cubrirá toda la pantalla
    */
    const capa = document.createElement("div");

    // Le asignamos la clase "capa"
    capa.classList.add("capa");

    // *** CREAMOS EL CONTENIDO *** //
    /*
    Creamos el contenedor blanco que saldrá con la información, 
    la pregunta y los 2 botones
    */
    const contenido = document.createElement("div");

    // Le asignamos la clase "contenido"
    contenido.classList.add("contenido");

    // *** CREAMOS EL TITULO *** //
    const titulo = document.createElement("h1");

    // Le asignamos un id
    titulo.id = "titulo-modal";

    // Le asignamos el texto
    titulo.textContent = "CONFIRMAR ELIMINACIÓN";

    // *** CREAMOS EL MENSAJE *** //
    // Creamos un párrafo para mostrar el mensaje
    const mensaje = document.createElement("p");
    mensaje.innerHTML = `¿Está seguro que quiere eliminar a <br>${nombre} ${apellido} de la tabla?`;

    // *** CREAMOS EL CONTENEDOR QUE CONTENDRÁ LOS BOTONES *** //
    // Creamos un contenedor (div)
    const contenedorBotones = document.createElement("div");

    // Le asignamos una clase
    contenedorBotones.classList.add("contenedor-botones");

    // *** CREAMOS LOS BOTONES *** //
    // Creamos el botón confirmar
    const botonConfirmar = document.createElement("button");
    // Le asignamos el texto que mostrará
    botonConfirmar.textContent = "Eliminar";
    // Le asignamos la clase boton y boton-confirmar
    botonConfirmar.classList.add("boton", "boton-confirmar");
    // Capturamos el evento click del botón
    botonConfirmar.addEventListener("click", () => {
      // Eliminamos la capa
      document.body.removeChild(capa);
      // Eliminamos la captura del evento keydown
      document.removeEventListener("keydown", tecla);
      /*
      Retornamos true que indica que el usuario ha confirmado la eliminación,
      pulsando este botón confirmar
      */
      resolve(true);
    });

    // Creamos el botón cancelar
    const botonCancelar = document.createElement("button");
    // Le asignamos el texto que mostrará
    botonCancelar.textContent = "Cancelar";
    // Le asignamos la clase boton y boton-cancelar
    botonCancelar.classList.add("boton", "boton-cancelar");
    // Capturamos el evento click del botón
    botonCancelar.addEventListener("click", () => {
      // Eliminamos la capa
      document.body.removeChild(capa);
      // Eliminamos la captura del evento keydown
      document.removeEventListener("keydown", tecla);
      /*
      Retornamos false que indica que el usuario ha cancelado la eliminación, 
      pulsando este botón cancelar
      */
      resolve(false);
    });

    // Agregamos los botones al contenedor de botones (Eliminar izquierda, Cancelar derecha)
    contenedorBotones.append(botonConfirmar, botonCancelar);

    // Agregamos el título, el mensaje y el contenedor de botones al contenido
    contenido.append(titulo, mensaje, contenedorBotones);

    // Agregamos el contenido al contenedor (div) capa
    capa.appendChild(contenido);

    // Agregamos la capa en el HTML
    document.body.appendChild(capa);

    /*
    Ponemos el foco en el botón Cancelar (seleccionado por defecto) por seguridad 
    por si el usuario le da sin querer al Enter, se cancele y no se elimine la persona
    */
    botonCancelar.focus();

    // Añadimos manualmente la clase para que se vea el foco
    botonCancelar.classList.add("con-foco");

    // Capturamos las teclas Escape y Enter
    const tecla = (evento) => {
      // Si el usuario ha tecleado la tecla Enter
      if (evento.key === "Enter") {
        // Obtenemos el elemento que tiene el foco actualmente
        const elementoConFoco = document.activeElement;

        // Si el foco está en alguno de los botones, clicamos en él desde este .js
        if (
          elementoConFoco === botonConfirmar ||
          elementoConFoco === botonCancelar
        ) {
          elementoConFoco.click();
        }
      }
      // Si el usuario ha tecleado la tecla Escape
      else if (evento.key === "Escape") {
        // Clicamos en el botón cancelar desde este .js
        botonCancelar.click();
      }
    };

    // Cuando se mueve el foco con Tab, actualizamos la clase
    const manejarCambioFoco = () => {
      // Quitamos la clase de ambos botones
      botonConfirmar.classList.remove("con-foco");
      botonCancelar.classList.remove("con-foco");

      // Añadimos la clase al que tenga el foco
      if (document.activeElement === botonConfirmar) {
        botonConfirmar.classList.add("con-foco");
      } else if (document.activeElement === botonCancelar) {
        botonCancelar.classList.add("con-foco");
      }
    };

    // Escuchamos cuando cambia el foco
    botonConfirmar.addEventListener("focus", manejarCambioFoco);
    botonCancelar.addEventListener("focus", manejarCambioFoco);

    // Agregamos el listener de teclado
    document.addEventListener("keydown", tecla);

    // Animación
    setTimeout(() => {
      /*
      Le damos un pequeño retardo para añadirle la clase "activo" la cual permitirá
      mostrar el modal usando flexbox
      */
      capa.classList.add("activo");
    }, 10);
  });
}

/*
Método que recibe por parámetro:
   -parrafoMensaje: el párrafo donde se mostraría el error
   -campoDeEntradaNombre: el campo de entrada del texto del nombre 
   -campoDeEntradaApellido: el campo de texto del campo apellido.
Elimina el posible texto del párrafo de error.
Elimina la clase borde-rojo de ambos campos de entrada de texto.
*/
export function limpiarErrores(
  parrafoMensaje,
  campoDeEntradaNombre,
  campoDeEntradaApellido
) {
  contenidoDelMensaje(parrafoMensaje, "");
  campoDeEntradaNombre.classList.remove("borde-rojo");
  campoDeEntradaApellido.classList.remove("borde-rojo");
  // También eliminamos las clases de mensajes si las tuviera
  parrafoMensaje.classList.remove("mensaje-error", "mensaje-exito");
}

/*
Método que recibe por parámetro los 2 campos de texto:
    -campoDeEntradaNombre: 
    -campoDeEntradaApellido:
    
Limpia su contenido (poniéndole de valor una cadena vacía "")
Y ponemos el foco en el campo sw entrada de texto de nombre
*/
export function limpiarCampos(campoDeEntradaNombre, campoDeEntradaApellido) {
  // Ponemos como valor de los 2 campos de texto una cadena vacía (limpiando ambos campos así)
  campoDeEntradaNombre.value = "";
  campoDeEntradaApellido.value = "";

  // Ponemos el foco en el primer campo
  campoDeEntradaNombre.focus();
}
