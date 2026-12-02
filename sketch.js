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