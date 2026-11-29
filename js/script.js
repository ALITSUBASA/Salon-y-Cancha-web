
(function initTheme() {
  const savedTheme = localStorage.getItem('salonCanchaTheme');
  if (savedTheme === 'light') {
    document.body.classList.add('light-theme');
  }
  updateThemeButtonLabel();
})();

function toggleTheme() {
  document.body.classList.toggle('light-theme');
  const isLight = document.body.classList.contains('light-theme');
  localStorage.setItem('salonCanchaTheme', isLight ? 'light' : 'dark');
  updateThemeButtonLabel();
}

function updateThemeButtonLabel() {
  const btn = document.getElementById('themeToggleBtn');
  if (!btn) return;
  const isLight = document.body.classList.contains('light-theme');
  btn.textContent = isLight ? 'Modo Oscuro' : 'Modo Claro';
}

document.addEventListener('DOMContentLoaded', () => {
  const themeBtn = document.getElementById('themeToggleBtn');
  if (themeBtn) {
    themeBtn.addEventListener('click', toggleTheme);
  }

  
  const filterButtons = document.querySelectorAll('[data-filter]');
  const productItems = document.querySelectorAll('.catalog-item');

  if (filterButtons.length > 0 && productItems.length > 0) {
    filterButtons.forEach((button) => {
      button.addEventListener('click', () => {
        const category = button.getAttribute('data-filter');

        filterButtons.forEach((btn) => btn.classList.remove('active'));
        button.classList.add('active');

        productItems.forEach((item) => {
          const itemCategory = item.getAttribute('data-category');
          const matches = category === 'todos' || itemCategory === category;
          item.classList.toggle('d-none', !matches);
        });
      });
    });
  }

  
  const productModal = document.getElementById('productModal');
  if (productModal) {
    productModal.addEventListener('show.bs.modal', (event) => {
      const trigger = event.relatedTarget;
      if (!trigger) return;

      document.getElementById('modalTitle').textContent = trigger.getAttribute('data-title') || '';
      document.getElementById('modalCategory').textContent = trigger.getAttribute('data-category-label') || '';
      document.getElementById('modalPrice').textContent = trigger.getAttribute('data-price') || '';
      document.getElementById('modalDescription').textContent = trigger.getAttribute('data-description') || '';
      document.getElementById('modalSpecs').textContent = trigger.getAttribute('data-specs') || '';
      const imgEl = document.getElementById('modalImg');
      if (imgEl) {
        imgEl.src = trigger.getAttribute('data-img') || '';
        imgEl.alt = trigger.getAttribute('data-title') || 'Producto deportivo';
      }
    });
  }

  
  const contactForm = document.getElementById('contactForm');
  const alertContainer = document.getElementById('formAlertContainer');

  if (contactForm && alertContainer) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const fullName = document.getElementById('fullName').value.trim();
      const email = document.getElementById('email').value.trim();
      const interest = document.getElementById('interestSelect').value;
      const quantity = Number(document.getElementById('quantityInput').value);
      const message = document.getElementById('messageInput').value.trim();

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      const errors = [];

      if (fullName.length < 3) {
        errors.push('Ingresa tu nombre completo (mínimo 3 caracteres).');
      }
      if (!emailRegex.test(email)) {
        errors.push('Ingresa un correo electrónico válido.');
      }
      if (!interest) {
        errors.push('Selecciona una línea de equipamiento o consulta.');
      }
      if (!Number.isInteger(quantity) || quantity < 1 || quantity > 50) {
        errors.push('Indica una cantidad válida entre 1 y 50 unidades.');
      }
      if (message.length < 10) {
        errors.push('Escribe un mensaje con al menos 10 caracteres.');
      }

      if (errors.length > 0) {
        alertContainer.innerHTML = `
          <div class="alert alert-danger alert-dismissible fade show" role="alert">
            <strong>Revisa los siguientes campos:</strong>
            <ul class="mb-0 mt-1">
              ${errors.map((err) => `<li>${err}</li>`).join('')}
            </ul>
            <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Cerrar"></button>
          </div>
        `;
        return;
      }

      alertContainer.innerHTML = `
        <div class="alert alert-success alert-dismissible fade show" role="alert">
          <strong>¡Solicitud registrada!</strong> Gracias, <strong>${fullName}</strong>. Registramos tu consulta sobre <strong>${interest}</strong> (${quantity} ud.) y te responderemos a <strong>${email}</strong>.
          <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Cerrar"></button>
        </div>
      `;
      contactForm.reset();
    });
  }
});