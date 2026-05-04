// ejercicio 4. mostrar nombre y precio

let productos = [
 { nombre: "Notebook", precio: 1000 },
 { nombre: "Mouse", precio: 50 },
 { nombre: "Teclado", precio: 100 }
];

console.log(productos); //todos

function mostrarPrecio(array) {  //precio
    for(let productos of array){
        console.log(productos.precio)
    }
}
mostrarPrecio(productos);  

function mostrarNombre(array) {  //nombre
    for(let productos of array){
        console.log(productos.nombre)
    }
}

mostrarNombre(productos)

// Actividad 5 — Productos caros.

function productosCaros(array) {
    for( let productos of array)
        if (productos.precio >= 100) {
            console.log(productos)
        }
}
productosCaros(productos)

//Actividad 6 — Calcular total precios

function totalPrecios(array){
    let total = 0;
    for(let productos of array){
        total += productos.precio
    }
    return total
}
 
let totalSumado = totalPrecios(productos);
console.log(`El total es: ${totalSumado}`);

// Desafío Extra - promedio

function promedioPrecio(array) {
    let suma = totalPrecios(array)
    let promedio = suma / array.length;
    return `El promedio de precio es ${promedio}`    
}

let totalPromedio = promedioPrecio(productos)
console.log(totalPromedio)