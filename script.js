// CAPTURA O FORMULÁRIO
const formulario = document.getElementById("formulario");

// QUANDO CLICAR EM ENVIAR
formulario.addEventListener("submit", function(event) {

  // IMPEDE O RECARREGAMENTO
  event.preventDefault();

  // CAPTURA OS VALORES
  const nome = document.getElementById("nome").value;
  const email = document.getElementById("email").value;
  const mensagem = document.getElementById("mensagem").value;

  // VALIDAÇÃO
  if(nome === "" || email === "" || mensagem === "") {

    alert("Preencha todos os campos!");
    return;
  }

  // VALIDA E-MAIL
  if(!email.includes("@")) {

    alert("Digite um e-mail válido!");
    return;
  }

  // SUCESSO
  alert("Mensagem enviada com sucesso!");

  // LIMPA O FORMULÁRIO
  formulario.reset();
});