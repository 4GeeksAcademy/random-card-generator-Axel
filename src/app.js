import "bootstrap";
import "./style.css";


import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";

let iconos = document.querySelectorAll('.icono');
let numero = document.querySelector('.numero');
let card = document.querySelector('#card');

let clases = ['heart', 'diamond', 'spades', 'club'];
let numeros = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
let palos= clases[Math.floor(Math.random()* clases.length)];
window.onload = function() {
    let simbolo = '';
    if (palos === 'heart')
        simbolo = '♥';
    if (palos === 'diamond')
        simbolo = '♦';
    if (palos === 'spades')
        simbolo = '♠';
    if (palos === 'club')
        simbolo = '♣';
iconos[0].textContent = simbolo;
iconos[1].textContent = simbolo;
numero.textContent = numeros[Math.floor(Math.random()* numeros.length)];
card.classList.add(palos)
};
// Lo siento, queria hacerlo mas complejo, pero ultimamente he estado de bajon y no me esta dando la cabeza :smiling_face_with_tear:, el proximo proyecto prometo hacerlo mejor
//Tan asi me siento que realmente no tenia ganas de reducir a su minima expresion esos if jaja

