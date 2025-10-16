document.getElementById("form-contato").addEventListener("submit", function(e) {
  e.preventDefault();

  const nome = document.getElementById("nome").value.trim();
  const telefone = document.getElementById("telefone").value.trim();
  const email = document.getElementById("email").value.trim();

  if (!nome || !telefone || !email) {
    alert("Por favor, preencha todos os campos obrigatórios!");
    return;
  }

  alert("Mensagem enviada com sucesso! Em breve entraremos em contato.");
  this.reset();
});
