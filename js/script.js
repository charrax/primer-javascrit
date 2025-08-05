document.querySelector('#formularioRegistro').addEventListener('submit', function(event) {//captura el evento del formulario con el id,submit del boton guardar
  // console.log ("hola prueba");
  event.preventDefault();
  const email = document.querySelector('#email').value;
  const password = document.querySelector('#password').value;
  const errorEmail = document.querySelector('#errorEmail');
  const errorPassword = document.querySelector('#errorPassword');
  
  const regexEmail = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;

  //* miguel@correo.com "la regex para este caso retorna: true "
  //* miguel "la regex para este caso retorna: false "

  let isValid = true;
  // true -> !true => false
  // false -> !false => true

  if(!regexEmail.test(email)) {// pregunta si email con test() al pasar por la exprexion regular regexEmail (realiza el test) y cumple returna true en caso contrario retorna flase pero cualquier exprecion booleana que retorna se pone con condicion inversa por el "!" antes de la exprecion regular regexEmail ( se niega y lo falso lo tranforma en true y lo true lo transforma en false)
    errorEmail.textContent= 'El email no es valido';
    errorEmail.style.display = 'block';
    console.log('If: email');
    isValid=false;
  }

  const regexPassword = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d]{8,}$/;
 
  const regexMinus = password.toLowerCase();
  const regexNumer = /^(?=.*\d)$/;
  
   if(!regexPassword.test(password)) {
    errorPassword.textContent= 'La contraseña no es válida, Debe contener al menos una letra mayúscula, una minúscula, un número y tener al menos 8 caracteres';
    errorPassword.style.display = 'block';
    console.log('If: password');
    isValid = false;
   }  
//   if((password !== regexMinus)) {
//     errorPassword.textContent= 'La contraseña no es válida, Debe contener al menos una letra minúscula';
 
//   }else {
//     errorPassword.textContent= 'La contraseña no es válida, Debe contener al menos una letra mayuscula';

//   }
//   if (regexNumer.test(password)){
//   errorPassword.textContent= 'La contraseña no es válida, Debe contener al menos un numero';
//   }
   
//   }
//   if (edad < 18) {
//   console.log("Eres menor de edad.");
// } else if (edad >= 18 && edad < 65) {
//   console.log("Eres adulto.");
// } else {
//   console.log("Eres mayor de 65 años.");
// }

  // email.textContent='';
  // password.textContent='';
  
  if(isValid) {
    alert('Formulario se envio correctamente');
    window.location.href='bienvenidos.html';
    
  }

});
//  document.querySelector('#volver').addEventListener('button', function(event) {
//  if(!regexPassword.test(password)) {
//     errorPassword.textContent= 'La contraseña no es válida, Debe contener al menos una letra mayúscula, una minúscula, un número y tener al menos 8 caracteres';
//     errorPassword.style.display = 'block';
//     if(regexminus.test(password)) {
//       alert('La contraseña no es válida, Debe contener al menos una letra minuscula');
//     }
//   }

//  }
// document.getElementById('formularioRegistro').addEventListener('submit', function(event) {
//   console.log('se intenta enviar el formulario');
// });

//tambien se puede utilizar el getElementById como se describe en codigo superiror pafra remplazar el codigo al pricipio que se realizo con queryselector