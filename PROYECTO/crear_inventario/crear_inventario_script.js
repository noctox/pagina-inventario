//-------- script para crear inventario --------

//--funcion que muestra un campo de texto para ingresar la categoria personalizada al seleccionar en "agregar categoria"
function mostrarInput(select) {
  const input = document.getElementById("categoriaPersonalizada");
  if (select.value === "agregar_categoria") {
    input.style.display = "block"; // mostramos el  campo
  } else {
    input.style.display = "none";  // ocultamos el campo
  }
}   

//------- cambios del fomrulario------------
const form = document.querySelector('#formulario'); // seleccionamos el formulario por su id
if (form) { //verifica que el formulario exista antes de agregar el event listener
  form.addEventListener('input', actualizarVista); // agregamos un event listener para escuchar cambios en el formulario y llamar a la función actualizarVista cada vez que haya un cambio
}

//------- función para obtener el color en formato hexadecimal a partir del nombre del color seleccionado --------
function obtenerColorHex(nombreColor) { //obtiene el color en formato hexadecimal a partir del nombre del color seleccionado en el formulario
  const colores = {  //creamos una variable que contendra un objeto con los nombres de los colores y sus respectivos valores en hexadecimal
    gris: '#A2A79D',
    azul: '#007bff',
    morado: '#6f42c1',
    rosado: '#e83e8c',
    naranja: '#fd7e14',
    verde: '#20c997',
    gris_oscuro: '#343a40',
  };

  //retorna el valor en hexadecimal del color seleccionado o un valor por defecto si el nombre del color no se encuentra en el objeto
  return colores[nombreColor] || '#A2A79D'; // se retorna el color gris como valor por defecto si el nombre del color no se encuentra en el objeto
}

//si se retorna el color gris oscuro, los títulos de nombre, categoría y fecha se vuelven blancos
function actualizarColorTexto(colorHex) { //función que actualiza el color de los títulos en la vista previa dependiendo del color de fondo seleccionado
  const titulos = document.querySelectorAll('.nombre_inventario p, .nombre_categoria, .fecha_creacion h4 , .info h3 , .info p'); // seleccionamos solo los títulos
  const descripciones= document.querySelectorAll('#texto_previo'); // seleccionamos solo las descripciones
  if (colorHex === '#343a40') { // si el color de fondo es gris oscuro
    titulos.forEach(elemento => {
      elemento.style.color = 'white'; // cambiamos el color del texto a blanco 
    });
    descripciones.forEach(elemento => {
      elemento.style.fontWeight = 'bold'; // cambiamos el estilo del texto a negrita
    });
  } else {
    titulos.forEach(elemento => {
      elemento.style.color = 'black'; // si el color de fondo no es gris oscuro, mantenemos el color del texto
    });
    descripciones.forEach(elemento => {
      elemento.style.fontWeight = 'normal'; // restablecemos el estilo del texto cuando no es gris oscuro
    });
  }
}


//----------actualiza los valores en la vista previa del inventario---------
function actualizarVista() { //función que actualiza los valores en la vista previa del inventario cada vez que hay un cambio en el formulario
  const nombre = document.querySelector('#nombre_iventario')?.value || 'Nuevo Inventario'; // obtenemos el valor del campo de nombre del inventario o un valor por defecto si el campo está vacío
  const categoriaSelect = document.querySelector('#categoria'); // obtenemos el elemento select de categoría para determinar qué categoría se ha seleccionado
  const categoriaPersonalizada = document.querySelector('#categoriaPersonalizada')?.value; // obtenemos el valor del campo de categoría personalizada si se ha seleccionado la opción de agregar categoría personalizada, o undefined si no se ha seleccionado esa opción
  const categoriaOpciones = { //creamos un objeto que relaciona las opciones del select con los nombres de las categorías que se mostrarán en la vista previa
    electronica: 'Tienda',
    ropa: 'Almacén',
    alimentos: 'Hogar',
  };

  // determinamos el nombre de la categoría que se mostrará en la vista previa dependiendo de la opción seleccionada en el select 
  // y si se ha ingresado una categoría personalizada
  const categoria = categoriaSelect?.value === 'agregar_categoria'? 
    (categoriaPersonalizada || 'Nueva categoría')
    : (categoriaOpciones[categoriaSelect?.value] || 'Nueva categoría'); //se muestra el nombre de la categoria personalizada si se ha seleccionado esa opcion
                                                                        //si no , mostraremos un nombre por defecto o el nombre de la categoria seleccionada en el select
  
  // obtenemos el valor del icono seleccionado en el formulario o un valor por defecto si no se ha seleccionado ningún icono
  const iconoSeleccionado = document.querySelector('input[name="icono"]:checked')?.value || 'caja';
  // obtenemos el valor del color seleccionado en el formulario o un valor por defecto si no se ha seleccionado ningún color
  const colorSeleccionado = document.querySelector('input[name="color"]:checked')?.value || 'gris';

  // creamos un objeto que relaciona las opciones de iconos con los nombres de los iconos que se mostrarán en la vista previa
  const iconoMap = {
    carro: 'cart-shopping',
    casa: 'house',
    caja: 'box',
    maletin: 'briefcase',
    etiqueta: 'tag',
  };
  // obtenemos el nombre del icono que se mostrará en la vista previa dependiendo de la opción seleccionada en el formulario
  const icono = iconoMap[iconoSeleccionado] || 'box';
  // seleccionamos los elementos de la vista previa para actualizar su contenido y estilo con los valores obtenidos del formulario
  const textoPrevio = document.querySelectorAll('#texto_previo'); //obtenemos el texto de nueva categoria
  const iconoPrevio = document.querySelector('#icono_previo'); //obtenemos el elemento de icono
  const vistaPrevia = document.querySelector('#vistaPrevia'); //

  // actualizamos el contenido de los elementos de la vista previa con los valores obtenidos del formulario
  if (textoPrevio[0]) { // verificamos que el elemento exista antes de intentar actualizar su contenido
    textoPrevio[0].textContent = nombre;
  }

  // actualizamos el texto de la categoría con el nombre de la categoría seleccionada o ingresada en el formulario
  if (textoPrevio[1]) { 
    textoPrevio[1].textContent = categoria;
  }

  // actualizamos el texto de la fecha de creación con la fecha actual formateada como día/mes/año
  if (textoPrevio[2]) {
    textoPrevio[2].textContent = new Date().toLocaleDateString();
  }

  // actualizamos el contenido del elemento de icono con el nombre del icono seleccionado
  if (iconoPrevio) {
    iconoPrevio.innerHTML = `<i class="fa-solid fa-${icono}"></i>`;
  }

  const colorHex = obtenerColorHex(colorSeleccionado);
  // actualizamos el estilo de fondo del elemento de vista previa con el color seleccionado en el formulario
  if (vistaPrevia) {
    vistaPrevia.style.backgroundColor = colorHex;
  }

  // actualizamos el color del texto según el color de fondo seleccionado
  actualizarColorTexto(colorHex);

}

// llamar una vez al cargar para que el estado inicial se refleje
window.addEventListener('DOMContentLoaded', actualizarVista);


//--------------script para guardar los datos del formulario en el localStorage al hacer clic en el botón de guardar----------------


  document.getElementById("crear_inventario").addEventListener("click", function() {
    // Capturamos los valores del formulario
    const nombre = document.getElementById("nombre_iventario").value; // obtenemos el valor del campo de nombre del inventario
    const descripcion = document.getElementById("descripcion").value; // obtenemos el valor del campo de descripción del inventario
    
    // Si el usuario eligió "Agregar categoría", usamos el campo personalizado
    let categoria = document.getElementById("categoria").value;
    if(categoria === "agregar_categoria"){
      categoria = document.getElementById("categoriaPersonalizada").value;
    }

    // Icono seleccionado
    const icono = document.querySelector("input[name='icono']:checked")?.value;

    // Color seleccionado
    const color = document.querySelector("input[name='color']:checked")?.value;

    // Fecha de creación automática
    const fecha = new Date().toLocaleDateString();

    // Creamos el objeto inventario
    const nuevoInventario = {
      nombre,
      descripcion,
      categoria,
      icono,
      color,
      fecha
    };

    // Recuperamos inventarios existentes en LocalStorage
    let inventarios = JSON.parse(localStorage.getItem("inventarios")) || [];

    // Guardamos el nuevo inventario
    inventarios.push(nuevoInventario);
    localStorage.setItem("inventarios", JSON.stringify(inventarios));

    alert("Inventario creado correctamente ");
  });
