const nombre = document.getElementById("name")
const form = document.getElementById("form")
const parrafo = document.getElementById("warnings") 
const correo= document.getElementById("email")
const contra= document.getElementById("password");
const confirmPassword = document.getElementById("confirmpassword");


form.addEventListener("submit", e=>{
e.preventDefault();
let warnings = "";
let entrar = false
//Expresiones regulares de un correo electronico valido
let regexEmail = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,4})+$/
//Texto para validación
let regexNombre = /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/;
let hoy = new Date();
let fechaLimite = new Date(
  hoy.getFullYear() - 18,
  hoy.getMonth(),
  hoy.getDate()
);
let fechaNacimiento = new Date(dob.value);



if(nombre.value.length < 6){
   warnings += "El nombre es muy corto<br>"
   entrar = true;
}
if (!regexNombre.test(nombre.value)) {
  warnings += "El nombre solo debe contener letras y espacios<br>";
  entrar = true;
}

if(!regexEmail.test(correo.value)){
   warnings += "El email no es valido<br>"
   entrar = true;
}
if (contra.value.length < 8) {
  warnings += "La clave debe tener al menos 8 caracteres<br>"
  entrar = true;
}
// Validar que las contraseñas coincidan
if (contra.value !== confirmPassword.value) {
  warnings += "Las claves no coinciden<br>"
  entrar = true;
}

if (isNaN(fechaNacimiento.getTime())) {
  warnings += "Debes seleccionar una fecha de nacimiento valida<br>";
  entrar = true;
}else if (fechaNacimiento > fechaLimite) {
  warnings += "Debes ser mayor de 18 <br>";
  entrar = true;
}
if(entrar){
   parrafo.innerHTML = warnings;
   parrafo.style.color = "red";
}else{
   parrafo.innerHTML = "Formulario enviado correctamente!";
   parrafo.style.color = "green";
   form.reset();
}
});