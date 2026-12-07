function main() {
  const form = document.querySelector(".contact__form");
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    console.log("Formulario enviado");
  });
}

main();
