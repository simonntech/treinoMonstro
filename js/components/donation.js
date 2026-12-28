
const PIX_KEY = "7492f91b-23e6-4c4a-b949-a94b39251bcd";

export function initDonation() {
  const btnOpen = document.getElementById("btn-apoio-pix");
  const modal = document.getElementById("modal-pix");
  const btnCopy = document.getElementById("btn-copiar-pix");
  const btnClose = document.getElementById("btn-fechar-pix");

  if (!btnOpen || !modal || !btnCopy || !btnClose) return;

  btnOpen.addEventListener("click", () => {
    modal.classList.remove("hidden");
  });

  btnClose.addEventListener("click", () => {
    modal.classList.add("hidden");
  });

  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      modal.classList.add("hidden");
    }
  });

  btnCopy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(PIX_KEY);

      btnCopy.textContent = "Chave copiada!";

      setTimeout(() => {
        btnCopy.textContent = "Copiar chave Pix";
      }, 2000);
    } catch (error) {
      alert("Não foi possível copiar automaticamente.");
    }
  });
}
