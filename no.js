//Inti Catacora 78368
function changeColor() {
    let hex = '#'+Math.floor(Math.random()*16777215).toString(16);
    document.getElementById('colorSection').style.backgroundColor = hex;
    document.getElementById('hexCode').textContent = hex;
  }