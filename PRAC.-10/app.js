// Ejemplo
/*
{
  let nom = "Pedro";
  let edad = 22;
  let altura = 1.68;
  let vigente = false;
  console.log(nom);
  console.log(edad);
}

// Ejercicio 1
{
  let nom = "Carlos";
  let edad = 30;
  let profesion = "Ingenieria de Sistemas";
  let nota = 78;
  console.log(nom);
  console.log(edad);

  // Ejemplo con prompt
  nom = prompt("Ingrese su nombre");   // sin "let", reutiliza la variable
  console.log("Bienvenido " + nom);
}

// Ejercicio 2
{
  let nom = prompt("Ingrese su nombre");
  let lugar = prompt("Ingrese su ciudad");
  let edad = prompt("Ingrese su edad");

  console.log("Nombre: " + nom);
  console.log("Ciudad: " + lugar);
  console.log("Edad: " + edad);
}
// ejemplo
{
  let edad = Number(prompt("Ingrese su edad"));
  if (edad >= 18) {
    console.log("Mayor de edad");
  }
}
*/
//Ejercicio 3
/*
{
  let a = Number(prompt("Ingrese el primer numero"));
  let b = Number(prompt("Ingrese el segundo numero"));

  if (a == b) {
    console.log("Son iguales");
  } else if (a > b) {
    console.log("El primer numero es mayor");
  } else {
    console.log("El segundo numero es mayor");
  }
}

//ejemplo
let puntaje = Number(prompt("Ingrese su nota"));

if (puntaje >= 51){
    console.log("Aprobado");
}else{
    console.log("Reprobado");
}
//Ejercicio 4

let edad = Number(prompt("Ingrese su edad"));
if (edad >= 18){
    console.log("Mayor de edad");
}else{
    console.log("Menor de edad");
}
    
//Ejemplo
{
    let puntaje = Number(prompt ("Ingrese nota"));

    if (puntaje >= 95){
        console.log("Excelente");
    }
    else if (puntaje >= 75){
        console.log("Bueno");
    }
    else if (puntaje >= 51){
        console.log("Regular");
    }
    else{
        console.log("Reprobado");
    }
}

//Ejemplo de switch
{
    let eleccion = Number(prompt("Ingrese opcion"));

    switch (eleccion){
        case 1:
            console.log("Guardar");
            break;
        case 2:
            console.log("Eliminar");
            break;
       default:
            console.log("Opcion no valida");
    }
}

//Ejercicio 5
{
    let eleccion = Number(prompt("Ingrese opcion"));

    switch (eleccion){
        case 1:
            console.log("Junio");
            break;
        case 2:
            console.log("Julio");
            break;
        case 3:
            console.log("Agosto");
            break;
        case 4:
            console.log("Septiembre");
            break;
        case 5:
            console.log("Octubre");
            break;
        default:
            console.log("Opcion no valida");
    }
}
*/
//Ejemplo de bucle for
{
    for (let c = 1; c <= 8; c++){
        console.log(c);
    }   
}
//Ejercicio 6

{
    for (let c = 1; c <= 60; c++){
        if (c % 2 == 0){
            console.log(c);
        }
    }
}



//Ejercicio 7
//El Factorial es una operacion matematica.
// El factorial de "n" es el producto de todos los enteros positivos menores o iguales a "n"
//El factorial de 4 es 24, se calcula como 1 * 2 * 3 * 4
//El factorial de 5 es 120, se calcula como 1 * 2 * 3 * 4 * 5
//El factorial de 1 es 1, se calcula como 1