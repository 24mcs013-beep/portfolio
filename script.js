
// Theme toggle
const toggleThemeBtn = document.getElementById('toggleTheme');
toggleThemeBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    toggleThemeBtn.textContent = document.body.classList.contains('dark') ? '☀️ Light Mode' : '🌙 Dark Mode';
    localStorage.setItem('theme', document.body.classList.contains('dark') ? 'dark' : 'light');
});

// Load saved theme
window.addEventListener('DOMContentLoaded', () => {
    if(localStorage.getItem('theme') === 'dark'){
        document.body.classList.add('dark');
        toggleThemeBtn.textContent = '☀️ Light Mode';
    }
});

// Scroll animations
const animatedElements = document.querySelectorAll('.about-content, .skills li, .project-card');
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if(entry.isIntersecting){
            entry.target.classList.add('animate-left');
        }
    });
}, { threshold: 0.2 });

animatedElements.forEach(el => observer.observe(el));

// Greeting based on time
const greetingEl = document.getElementById('greeting');
const hour = new Date().getHours();
if(hour < 12){
    greetingEl.textContent = "Good Morning, I'm Keerthiraj";
} else if(hour < 18){
    greetingEl.textContent = "Good Afternoon, I'm Keerthiraj";
} else {
    greetingEl.textContent = "Good Evening, I'm Keerthiraj";
}
