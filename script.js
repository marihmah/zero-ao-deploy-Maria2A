document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('registrationForm');
  const confirmationContainer = document.getElementById('confirmationContainer');

  if (!form) return;

  const showMessage = (text, type = 'success') => {
    if (confirmationContainer) {
      confirmationContainer.textContent = text;
      confirmationContainer.className = `message ${type}`;
      confirmationContainer.setAttribute('role', 'status');
      confirmationContainer.setAttribute('aria-live', 'polite');
    } else {
      // Fallback em caso de container ausente
      alert(text);
    }
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const password = form.password.value.trim();

    // Limpa mensagem anterior
    if (confirmationContainer) {
      confirmationContainer.textContent = '';
      confirmationContainer.className = 'message';
    }

    if (!name) {
      showMessage('Por favor, preencha o campo Nome.', 'error');
      return;
    }

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showMessage('Por favor, insira um email válido.', 'error');
      return;
    }

    if (!password || password.length < 6) {
      showMessage('A senha deve ter pelo menos 6 caracteres.', 'error');
      return;
    }

    showMessage('Cadastro realizado com sucesso!', 'success');
    form.reset();
  });
});
