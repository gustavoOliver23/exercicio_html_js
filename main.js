const form = document.getElementById('campo-numero');


form.addEventListener('submit', function(e){
    e.preventDefault();

    let campoA = document.getElementById('num_a');
    let campoB = document.getElementById('num_b')
    let valorA = Number(campoA.value);
    let valorB = Number(campoB.value);

    const mensagemSucesso = 'Válido! o campo B é maior que o campo A';
    const mensagemErro = 'Inválido! o campo B deve ser maior que o campo A.';
    const conteinerMensagem = document.querySelector(".feedback");

    if (valorB > valorA) {

        conteinerMensagem.innerHTML = mensagemSucesso;
        conteinerMensagem.classList.remove("error");
        conteinerMensagem.classList.add("sucesso");

        campoA.value = ''
        campoB.value = ''

    } else{
        
        conteinerMensagem.innerHTML = mensagemErro;
        conteinerMensagem.classList.add("error");
    } 
})  