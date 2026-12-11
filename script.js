
const mensagem = document.getElementById("mensagem");
document.getElementById("texto").addEventListener("click", () => mensagem.textContent = "Texto alterado!");

const cores = ["lightblue", "lightgreen", "pink"];
let i = 0;
document.getElementById("cor").addEventListener("click", () => { document.body.style.backgroundColor = cores[i]; i = (i + 1) % cores.length; });

let numero = 0;
const contador = document.getElementById("contador");
document.getElementById("mais").addEventListener("click", () => { numero++; contador.textContent = numero; });
document.getElementById("menos").addEventListener("click", () => { numero--; contador.textContent = numero; });
