
//-----acciones del boton iniciar sesion -------


// Conectamos los botones al cargar la página
  document.getElementById("registrar").addEventListener("click", registrar);
  document.getElementById("iniciarSesion").addEventListener("click", iniciarSesion);

//-------------funcion para poder registrar un nuevo usuario----------------------------  
  function registrar() {
    const usuario = document.getElementById("usuarioE").value; // Obtenemos el valor del campo de usuario
    const contraseña = document.getElementById("contraseñaE").value; // Obtenemos el valor del campo de contraseña

    if(usuario && contraseña){ //si existen ambos campos
      // Guardamos en LocalStorage como objeto JSON
      let usuarios = JSON.parse(localStorage.getItem("usuarios")) || {};

      // Verificamos si el usuario ya existe
      if(usuarios[usuario]){
        alert("El usuario ya existe ");
      } else { // Registramos el nuevo usuario 
        usuarios[usuario] = contraseña; // Agregamos el nuevo usuario al objeto
        localStorage.setItem("usuarios", JSON.stringify(usuarios)); // Guardamos el objeto actualizado en LocalStorage
        alert("Usuario registrado correctamente ");
      }

    } else {
      alert("Completa todos los campos");
    }
  }

//------------------funcion para iniciar sesion ----------------------------
  function iniciarSesion() {
    const usuario = document.getElementById("usuarioE").value;
    const contraseña = document.getElementById("contraseñaE").value;

    let usuarios = JSON.parse(localStorage.getItem("usuarios")) || {};

    if(usuarios[usuario] && usuarios[usuario] === contraseña){
      alert("Inicio de sesión exitoso ");
      // Abrimos la página del menú de inventario en una nueva pestaña
      window.open("../menu/menuInventario.html", "_blank");
    } else {
      alert("Usuario o contraseña incorrectos ");
    }
  }