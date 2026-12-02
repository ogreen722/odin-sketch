const button = document.createElement('button');
button.classList.add('grid-btn');
button.textContent = "Grid Sizing Customization";
button.addEventListener('click', () => {
const input = prompt('Enter number of squares per side (1-100):', '16');

if (input === null) return;

const newSize = parseInt(input, 10);

if (!isNaN(newSize) && newSize > 0 && newSize <= 100) {
    console.log(`New grid size: ${newSize}`);

} else {
    alert('Please enter a valid number between 1 and 100.');
}
});

document.body.prepend(button);

const container = document.querySelector('.container');

const divs = Array.from({length: 16}, () => {
    const div = document.createElement('div');
    div.classList.add('grid-item');

    div.addEventListener ('mouseenter', () => {
        div.classList.toggle('drawn');
    });

    return div;
});



container.append(...divs);