const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-menu a, .hero-buttons .btn');

function showSection(targetId) {
  sections.forEach(sec => {
    sec.id === targetId ? sec.classList.remove('hidden') : sec.classList.add('hidden');
  });
}

navLinks.forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const targetId = link.getAttribute('href')?.substring(1) || link.textContent.toLowerCase().replace(/\s/g, '');
    showSection(targetId);
  });
});

showSection('home');

const searchBtn = document.getElementById('searchBtn');
const searchPopup = document.getElementById('searchPopup');
const closeSearch = document.getElementById('closeSearch');
const notificationsBtn = document.getElementById('notificationsBtn');
const messagesBtn = document.getElementById('messagesBtn');
const notificationsPopup = document.getElementById('notificationsPopup');
const messagesPopup = document.getElementById('messagesPopup');

searchBtn.addEventListener('click', () => searchPopup.classList.add('active'));
closeSearch.addEventListener('click', () => searchPopup.classList.remove('active'));

notificationsBtn.addEventListener('click', (e) => {
  e.preventDefault();
  notificationsPopup.style.display = notificationsPopup.style.display === 'block' ? 'none' : 'block';
  messagesPopup.style.display = 'none'; 
});

messagesBtn.addEventListener('click', (e) => {
  e.preventDefault();
  messagesPopup.style.display = messagesPopup.style.display === 'block' ? 'none' : 'block';
  notificationsPopup.style.display = 'none'; 
});

document.addEventListener('click', (e) => {
  if (!notificationsBtn.contains(e.target) && !notificationsPopup.contains(e.target)) {
    notificationsPopup.style.display = 'none';
  }
  if (!messagesBtn.contains(e.target) && !messagesPopup.contains(e.target)) {
    messagesPopup.style.display = 'none';
  }
});

const settingsBtn = document.getElementById('settingsBtn');
const settingsModal = document.getElementById('settingsModal');
const closeSettings = document.getElementById('closeSettings');

settingsBtn.addEventListener('click', () => settingsModal.classList.add('active'));
closeSettings.addEventListener('click', () => settingsModal.classList.remove('active'));

document.getElementById('year').textContent = new Date().getFullYear();
