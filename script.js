const formulario = document.getElementById("formulario");
const mensagemErro = document.getElementById("mensagemErro");
const aceitarTermos = document.getElementById("aceitarTermos");

formulario.addEventListener("submit", function(event){
    
    event.preventDefault();

    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;
    const senha = document.getElementById("senha").value;
    const confirmarSenha = document.getElementById("confirmarSenha").value;

    mensagemErro.textContent = "";

    if (senha !== confirmarSenha) {
        mensagemErro.textContent = "As senhas não coincidem.";
        return;
    }

    if (!aceitarTermos.checked) {
        mensagemErro.textContent = "Você precisa aceitar os termos.";
        return;
    }

    const usuario = {
        nome: nome,
        email: email,
    };

    let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
    usuarios.push(usuario);
    localStorage.setItem("usuarios", JSON.stringify(usuarios));

    alert("Cadastro realizado com sucesso!");

    formulario.reset();
    

});

function irParaLista(){
    window.location.href = "lista.html";
}
