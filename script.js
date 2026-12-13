const themeToggle = document.getElementById('themeToggle');
const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');

const savedTheme = localStorage.getItem('luxy-theme');
if (savedTheme === 'light') document.body.classList.add('light');
themeToggle.textContent = document.body.classList.contains('light') ? '☾' : '☼';

themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('light');
  const light = document.body.classList.contains('light');
  localStorage.setItem('luxy-theme', light ? 'light' : 'dark');
  themeToggle.textContent = light ? '☾' : '☼';
});

menuToggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.textContent = open ? '✕' : '☰';
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.textContent = '☰';
}));

document.getElementById('year').textContent = new Date().getFullYear();

document.getElementById('projectForm').addEventListener('submit', (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);
  const subject = encodeURIComponent('Nouvelle proposition de projet — LUXY COMPANY');
  const body = encodeURIComponent(
`Bonjour LUXY COMPANY,

Je souhaite vous présenter un projet.

Nom : ${data.get('name')}
E-mail : ${data.get('email')}
Téléphone : ${data.get('phone') || 'Non renseigné'}
Type de projet : ${data.get('type')}
Budget estimé : ${data.get('budget') || 'Non défini'}

Description :
${data.get('details')}

Merci.`
  );
  // Remplacez l'adresse ci-dessous par votre adresse professionnelle.
  const destination = 'contact@luxycompany.com';
  document.getElementById('formFeedback').textContent =
    'Votre application e-mail va s’ouvrir. Vérifiez le message puis envoyez-le.';
  window.location.href = `mailto:${destination}?subject=${subject}&body=${body}`;
});
