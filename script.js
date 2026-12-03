const pages = Array.from(document.querySelectorAll('.page'));

function render() {
    const id = location.hash.slice(1) || 'home';
    const active = pages.find(page => page.id === id) || pages[0];

    for (const page of pages) {
        page.hidden = page !== active;
    }

    const heading = active.querySelector('h1');
    document.title = heading ? `${heading.textContent} | 受験戦略` : '受験戦略';
    window.scrollTo(0, 0);
}

window.addEventListener('hashchange', render);
render();
