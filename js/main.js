document.addEventListener('DOMContentLoaded', function(){
  const form = document.getElementById('contactForm');
  const statusEl = document.getElementById('formStatus');

  form.addEventListener('submit', function(e){
    e.preventDefault();
    statusEl.textContent = '';
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    if(!name || !email || !message){
      statusEl.textContent = 'Por favor preencha todos os campos.';
      return;
    }

    // Simula envio (front-end). Aqui você integraria com backend ou serviço de email.
    statusEl.textContent = 'Enviando...';
    setTimeout(()=>{
      statusEl.textContent = 'Mensagem enviada com sucesso. Obrigado!';
      form.reset();
    },800);
  });
});
