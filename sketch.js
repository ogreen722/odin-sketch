const button = document.createElement('button');
const container = document.querySelector('.container');

button.classList.add('grid-btn');
button.textContent = "Grid Sizing Customization";
document.body.prepend(button);

button.addEventListener('click', () => {
const input = prompt('Enter number of squares per side (1-100):', '16');

if (input === null) return;

const newSize = parseInt(input, 10);

if (!isNaN(newSize) && newSize > 0 && newSize <= 100) {
    console.log(`New grid size: ${newSize}`);
    createGrid(newSize);
} else {
    alert('Please enter a valid number between 1 and 100.');
}
});

function createGrid(size) {
    container.replaceChildren();

    const totalDivs = size * size;
    const squarePercentage = 100 / size;

    const divs = Array.from({length: totalDivs }, () => {
        const div = document.createElement('div');
        div.classList.add('grid-item');

        div.style.flex = `0 0 ${squarePercentage}%`;
        div.style.height = `${squarePercentage}%`;

        div.addEventListener('mouseenter', () => {
            div.classList.toggle('drawn');
        });

        return div;
    });
    container.append(...divs);
}
createGrid(16);


