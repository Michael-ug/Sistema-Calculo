precio = 400000

precioSpan = document.querySelector(".precio-inicial");
precioSpan.innerHTML = precio

const botonIncrementar = document.querySelector(".btn-incrementar");
const botonDisminuir = document.querySelector(".btn-disminuir");
const cantidadTotal = document.querySelector(".cantidad") 
    cantidadTotal.innerHTML = 1
const numeroElemento = document.querySelector(".precio-inicial");
const resultado = document.querySelector(".valor-total");
    resultado.innerHTML = 400000

let numero = 400000;
let incrementar = 400000;
let restar = 400000;
let cantidad = 1;


numeroElemento.textContent = numero;

botonIncrementar.addEventListener("click", () => {
    numero = numero + incrementar;
    resultado.textContent = numero;
    cantidad = cantidad + 1;
    cantidadTotal.textContent = cantidad;
});

botonDisminuir.addEventListener("click", () => {
    numero = numero - restar;
    resultado.textContent = numero;
    cantidad = cantidad - 1;
    cantidadTotal.textContent = cantidad;
});