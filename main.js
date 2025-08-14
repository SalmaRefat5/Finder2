
  const themeToggle = document.getElementById('theme-toggle');
  const themeIcon = document.getElementById('theme-icon');
  if(localStorage.getItem('theme') === 'dark'){
    document.body.classList.add('dark');
    themeIcon.textContent = '🌙';
  }
  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    if(document.body.classList.contains('dark')){
      themeIcon.textContent = '🌙';
      localStorage.setItem('theme','dark');
    } else {
      themeIcon.textContent = '☀';
      localStorage.setItem('theme','light');
    }
  });


const COLOR_KEY = 'pref-color';
const colorToggle = document.getElementById('color-toggle');
const colorPanel  = document.getElementById('color-panel');

const savedColor = localStorage.getItem(COLOR_KEY);
if (savedColor) {
  document.documentElement.style.setProperty('--primary-color', savedColor);
}

colorToggle.addEventListener('click', (e) => {
  e.stopPropagation();
  const shown = colorPanel.style.display === 'block';
  colorPanel.style.display = shown ? 'none' : 'block';
  colorToggle.setAttribute('aria-expanded', shown ? 'false' : 'true');
});

document.addEventListener('click', () => {
  colorPanel.style.display = 'none';
  colorToggle.setAttribute('aria-expanded','false');
});

colorPanel.addEventListener('click', (e) => e.stopPropagation());

colorPanel.querySelectorAll('.color-option').forEach(btn => {
  btn.addEventListener('click', () => {
    const color = btn.getAttribute('data-color');
    document.documentElement.style.setProperty('--primary-color', color);
    localStorage.setItem(COLOR_KEY, color);
  });
});


const sidebar = document.getElementById("sidebar");
const menuToggle = document.getElementById("menu-toggle");
const closeSidebar = document.getElementById("close-sidebar");

menuToggle.addEventListener("click", () => {
  sidebar.classList.add("show");
});

closeSidebar.addEventListener("click", () => {
  sidebar.classList.remove("show");
});
