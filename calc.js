var screen= document.getElementById('screen');
function appendToDisplay(value){
screen.value+=value;
}

function clr(){
    screen.value = "";
}

function findResult(){
    var result = eval(screen.value);
    screen.value = result;
}
