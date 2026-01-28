const modeBtn = document.getElementById('modeBtn');
const html = document.documentElement;

// Saqlangan mode ni olish
const savedMode = localStorage.getItem('theme');

if (savedMode) {
  html.setAttribute('data-theme', savedMode);
  updateText(savedMode);
}

// Tugma bosilganda
modeBtn.addEventListener('click', () => {
  const current = html.getAttribute('data-theme');

  if (current === 'dark') {
    setMode('light');
  } else {
    setMode('dark');
  }
});

function setMode(theme) {
  html.setAttribute('data-theme', theme);
  localStorage.setItem('theme', theme);
  updateText(theme);
}

function updateText(theme) {
  if (theme === 'dark') {
    modeBtn.innerText = '☀ Light';
  } else {
    modeBtn.innerText = '🌙 Dark';
  }
}
