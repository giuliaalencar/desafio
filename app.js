function exibirTitulo() {
    console.log("Olá mundo!");
}

exibirTitulo();

function exibirOlaNome(nome) {
  console.log(`Olá, ${nome}!`);
}

exibirOlaNome("Giulia");
exibirOlaNome("Linda");

function numero(num) {
    return (num * 2);
}

console.log(numero(5));

function numeros(num1, num2, num3) {
    return num1 + num2 + num3;
}

console.log(numeros(2, 4, 6));

function maiorNumero(a, b) {
    if (a > b) {
        return a;
    } else {
        return b;
    }
}

console.log(maiorNumero(10, 20));

function mult(x) {
    return x * x;
}

mult(4);
console.log(mult(4));

function imc(altura, peso) {
    return peso / (altura * altura);
}

console.log(imc(1.75, 70)); 

function numero(num) {
    let result = 1;
    for (let i = 2; i <= num; i++) {
        result *= i;
    }
    return result;  
}

function dolar(n) {
    return n * 4.80;
}

console.log(dolar(100));

function area(lar, alt) {
    let resultado = lar * alt;
    let perimentro = 2 * (lar + alt);
    console.log("Cálculo de área concluído! Área: " + resultado + ", Perímetro: " + perimentro);
}

area(5, 10);

function circle(r, pi) {
    let area = pi * r * r;
    let circumference = 2 * pi * r;
    console.log("Cálculo do círculo concluído! Área: " + area + ", Circunferência: " + circumference);  
}   

circle(7, 3.14);
area(5, 10);

function tabuada(num1) {
    for (let i = 1; i <= 10; i++) {
        console.log(`${num1} x ${i} = ${num1 * i}`);
    }           
}

tabuada(6);

let listaGenerica = [];
let linguagens = ["JavaScript", "Python", "Java", "C#", "Ruby", "GoLand"];

function adicionarLinguagem(linguagem) {
    linguagens.push(linguagem);
    console.log(`Linguagem ${linguagem} adicionada à lista.`);
}

adicionarLinguagem("TypeScript");
console.log(linguagens);

let lista1 = [1, 2, 3, 4, 5];
let lista2 = [6, 7, 8, 9, 10];
let lista3 = [11, 12, 13, 14, 15];

console.log(lista1[0]);
console.log(lista2[1]);
console.log(lista3[2]);
