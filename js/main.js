document.addEventListener('DOMContentLoaded', function(){
  const form = document.getElementById('contactForm');
  const statusEl = document.getElementById('formStatus');

  // Smooth scroll for nav links
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', (e)=>{
      const href = a.getAttribute('href');
      if(href.startsWith('#') && href.length>1){
        e.preventDefault();
        const target = document.querySelector(href);
        if(target) target.scrollIntoView({behavior:'smooth',block:'start'});
      }
    });
  });

  // Simple reveal for cards
  const observer = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add('reveal');
        observer.unobserve(entry.target);
      }
    });
  },{threshold:0.12});
  document.querySelectorAll('.card').forEach(c=>observer.observe(c));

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
    },900);
  });
});

