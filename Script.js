window.addEventListener('DOMContentLoaded', (event) => {
    const title = document.querySelector('.main-title');
    title.style.opacity = 0;
    title.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
        title.style.transition = 'all 1s ease-out';
        title.style.opacity = 1;
        title.style.transform = 'translateY(0)';
    }, 500);
});