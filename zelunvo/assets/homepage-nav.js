const menu = document.querySelector('.mobile-nav');
const toggle = menu.querySelector('summary');

menu.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu.open) {
        event.preventDefault();
        menu.open = false;
        toggle.focus();
    }
});
