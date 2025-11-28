const nome = document.getElementById('username');
const email = document.getElementById('email');
const phone = document.getElementById('telefone');
const password = document.getElementById('password');
const message = document.getElementById('mensagem');

const botaoEntrar = document.querySelector('button[type="submit"]');

botaoEntrar.addEventListener('click', login)

function login(){

    if (nome.value.length > 50 || nome.value.length == 0){
        alert("Por favor, insira apenas o nome.");

    } else if (password.value.length == 0 || password.value.length < 8){
        alert("Por favor, insira uma senha válida com no mínimo 8 caracteres.");
    }
}
