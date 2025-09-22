const telefone = "244927670095";
let formulario = document.getElementById("form");

formulario.addEventListener("submit", enviarWhats);

function enviarWhats(event) {
  event.preventDefault()

  let nome = document.getElementById("nome").value;
  let mensagem = document.getElementById("mensagem").value;

  const testo = `Olá Me chamo ${nome}, ${mensagem}`;

  const mensagemFormatada = encodeURIComponent(testo);
  const url = `https://wa.me/${telefone}?text=${mensagemFormatada}`;

  console.log(url);

  window.open(url, "_blank");
}
