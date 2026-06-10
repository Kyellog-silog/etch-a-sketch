function getRandomHue() {
    return Math.floor(Math.random() * 361);
}

function createdGrid(size) {
    const container = document.getElementById('container');
    container.innerHTML = ''; // Clear existing grid

    const containerWidth = container.clientWidth;

    for (let i = 0; i < size * size; i++) {
        const div = document.createElement('div');
        div.classList.add('grid-item');

        const cellSize = containerWidth / size;

        div.style.width = `${cellSize}px`;
        div.style.height = `${cellSize}px`;

        container.appendChild(div);
    }

}

const container = document.getElementById('container');
container.addEventListener('mouseover', (e) => {
    if (!e.target.classList.contains('grid-item')) return;

    const item = e.target;

    // First time this cell is touched: give it a random colour and reset darkening.
    if (!item.dataset.hue) {
        item.dataset.hue = getRandomHue();
        item.dataset.darken = 0;
    }

    // Darken by 10% per interaction, fully black after 10 interactions.
    let darken = Number(item.dataset.darken);
    if (darken < 10) {
        darken += 1;
        item.dataset.darken = darken;
    }

    const lightness = 50 - darken * 5; // 50% -> 0% across 10 steps
    item.style.backgroundColor = `hsl(${item.dataset.hue}, 100%, ${lightness}%)`;
});

document.getElementById('grid-size').addEventListener('click', () => {
    const newSize = prompt('Enter new grid size (e.g. 16 for 16x16 max of 100):');
    if (isNaN(newSize) || newSize < 1 || newSize > 100) {
        alert('Please enter a valid number between 1 and 100.');
        return;
    }

    createdGrid(newSize);

});

createdGrid(16); 