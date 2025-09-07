const parent = document.querySelector('.container');
const button = document.querySelector('.Click');
let numberPerSide = 16;


function createGrid(){
    parent.innerHTML = '';
    let containerSize = 512;
    let squareSize = containerSize / numberPerSide;

    for (let i = 0; i < numberPerSide * numberPerSide; i++){
        const grid = document.createElement('div');
        grid.classList.add('squares');
        
     
        grid.style.width = squareSize + 'px';
        grid.style.height = squareSize + 'px';
        
        parent.appendChild(grid);
    }
    
    const squares = document.getElementsByClassName('squares');
    for (let i = 0; i < squares.length; i++) {
        squares[i].addEventListener('mouseover', function(){
            this.style.backgroundColor = 'blue';
        });

        
    }
}
createGrid();

button.addEventListener('click', function(){
    const input = prompt("Choose the number of squares per side:");
    if (input < 100) {
        numberPerSide = parseInt(input);
        createGrid();
    }
});


