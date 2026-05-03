const btn = document.getElementById('themeBtn');

btn.onclick = function() {
    document.body.classList.toggle('night-theme');
    document.body.classList.toggle('day-theme');
};