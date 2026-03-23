const toggles = document.querySelectorAll('.toggle');
const feedback = document.getElementById('form-feedback');
const form = document.getElementById('ride-form');

let currentMode = 'offer';

for (const toggle of toggles) {
  toggle.addEventListener('click', () => {
    currentMode = toggle.dataset.mode;

    toggles.forEach((item) => item.classList.remove('active'));
    toggle.classList.add('active');

    feedback.textContent =
      currentMode === 'offer'
        ? 'Modo activo: estás publicando un coche con plazas disponibles.'
        : 'Modo activo: estás solicitando un coche para llegar a la iglesia.';
  });
}

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const data = new FormData(form);
  const name = data.get('name');
  const origin = data.get('origin');
  const destination = data.get('destination');

  feedback.textContent =
    currentMode === 'offer'
      ? `${name}, tu oferta desde ${origin} hacia ${destination} se ha guardado como demostración.`
      : `${name}, tu solicitud desde ${origin} hacia ${destination} se ha guardado como demostración.`;

  form.reset();
});
