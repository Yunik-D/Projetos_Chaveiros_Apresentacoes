
/*
  CHAVEIRO ATLAS
  Protótipo demonstrativo - D — Tech Natural

  IMPORTANTE:
  Substitua o número fictício pelo WhatsApp real
  antes de publicar o projeto.
*/

// CONFIGURAÇÕES
const WHATSAPP_NUMBER = "5511999999999";

// ELEMENTOS
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");
const contactForm = document.getElementById("contactForm");
const whatsappFloat = document.getElementById("whatsappFloat");
const currentYear = document.getElementById("currentYear");

// ANO AUTOMÁTICO
currentYear.textContent = new Date().getFullYear();

// MENU MOBILE
menuToggle.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("active");

  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "Fechar menu" : "Abrir menu"
  );
});

// FECHAR MENU AO CLICAR EM UM LINK
navMenu.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Abrir menu");
  });
});

// FECHAR MENU AO CLICAR FORA
document.addEventListener("click", event => {
  const clickedInsideMenu = navMenu.contains(event.target);
  const clickedToggle = menuToggle.contains(event.target);

  if (!clickedInsideMenu && !clickedToggle) {
    navMenu.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Abrir menu");
  }
});

// LINK FLUTUANTE DO WHATSAPP
const defaultMessage = encodeURIComponent(
  "Olá! Gostaria de conhecer os serviços do Chaveiro Atlas."
);

whatsappFloat.href =
  `https://wa.me/${WHATSAPP_NUMBER}?text=${defaultMessage}`;

// FORMULÁRIO DE ORÇAMENTO
contactForm.addEventListener("submit", event => {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const service = document.getElementById("service").value;
  const message = document.getElementById("message").value.trim();

  if (!name || !service) {
    alert("Por favor, preencha seu nome e selecione um serviço.");
    return;
  }

  const whatsappMessage = `
Olá! Meu nome é ${name}.

Gostaria de solicitar informações sobre:
${service}

Detalhes:
${message || "Não informado."}

Aguardo o retorno. Obrigado!
  `.trim();

  const encodedMessage = encodeURIComponent(whatsappMessage);

  const whatsappURL =
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;

  window.open(whatsappURL, "_blank", "noopener,noreferrer");
});
