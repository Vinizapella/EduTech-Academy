// Temos que pegar os ids do html
const campoCep = document.getElementById('cep');
const campoRua = document.getElementById('rua');
const campoBairro = document.getElementById('bairro');
const campoCidade = document.getElementById('cidade');
const campoEstado = document.getElementById('estado');

// Criar um metodo  
const buscarEndereco = () => {
    // 1- Temos que pegar o valor que vem do cep
    let cep = campoCep.value;

    // 2- Criamos o endereço da "estrada" (URL) que leva até a API
    // Usamos o CEP que o usuario digitou no meio do link
    const url = `https://viacep.com.br/ws/${cep}/json/`;

    // 3- O comando fetch vai até esse endereço
    fetch(url)
        .then(resposta => resposta.json()) // Transforma oque volta da internet como um objeto JS
        .then(dados => {
            // 4- Pegamos oque a API mandou e colocamos nos campos do HTML
            campoRua.value = dados.logradouro;
            campoBairro.value = dados.bairro;
            campoCidade.value = dados.localidade;
            campoEstado.value = dados.uf;
        })

}
    campoCep.addEventListener('blur', buscarEndereco)    


const btn = document.getElementById('toggle-dark');
const html = document.documentElement;

// Escuta o clique no botão
btn.addEventListener('click', () => {
    // Alterna a classe 'dark' na tag <html>
    html.classList.toggle('dark');
    
    // Opcional: Salva a preferência do usuário no navegador
    if (html.classList.contains('dark')) {
        localStorage.setItem('theme', 'dark');
    } else {
        localStorage.setItem('theme', 'light');
    }
});

// Ao carregar a página, verifica se o usuário já tinha escolhido o modo escuro antes
if (localStorage.getItem('theme') === 'dark') {
    html.classList.add('dark');
}


const form = document.querySelector('form');

form.addEventListener('submit', function(event){
    event.preventDefault();
    let temErro = false;

    function validarCampo(id, condicao){
        const campo = document.getElementById(id);
        if (condicao){
            campo.classList.add('border-red-500', 'ring-1', 'ring-red-500');
            temErro = true;
        }else{
            campo.classList.remove('border-red-500', 'ring-1', 'ring-red-500');
            campo.classList.add('border-green-500');
        }
    }

    const nome = document.getElementById('nome').value.trim();
    validarCampo('nome', nome.length < 3);

    const email = document.getElementById('email').value;
    validarCampo('email', !email.includes('@') || !email.includes('.'));

    const cpf = document.getElementById('cpf').value;
    validarCampo('cpf', cpf.length !==11);

    const cep = document.getElementById('cep').value
    validarCampo('cep', cep.length !==8);

    if (!temErro){
        alert("Sucesso");
    }else{
        alert("Erro");
    }
})