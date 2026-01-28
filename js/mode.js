const modeBtn = document.getElementById('modeBtn');
const html = document.documentElement;


const savedMode = localStorage.getItem('theme');

if (savedMode) {
  html.setAttribute('data-theme', savedMode);
  updateText(savedMode);
}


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
