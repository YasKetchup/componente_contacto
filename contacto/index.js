function componentContact(el) {
  const componentEl = document.createElement("div");
  componentEl.innerHTML = `
    <section class="contacto">
      <div class="component-container">
        <div class="contact">
          <h2 class="contact-title">Contacto</h2>
          <form class="contact__form">
            <div class="container">
              <fieldset class="fieldset">
                <label for="name">NOMBRE</label>
                <input type="text" id="name" name="name" />
              </fieldset>
              <fieldset class="fieldset">
                <label for="email">EMAIL</label>
                <input type="email" id="email" name="email" />
              </fieldset>
              <fieldset class="fieldset">
                <label for="message">MENSAJE</label>
                <textarea id="message" name="message"></textarea>
              </fieldset>
              <fieldset class="fieldset">
                <button type="submit">Enviar</button>
              </fieldset>
            </div>
          </form>
        </div>
      </div>
    </section>
  `;
  el.appendChild(componentEl);
}
