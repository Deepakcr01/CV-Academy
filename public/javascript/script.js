const pen= document.getElementById('back');
const bottle= document.getElementById('button_l');
const poopy= document.getElementById('poopy');


function display(){
    pen.style.display="flex";
    poopy.style.display="none";

}
function lol(){
    pen.style.display="none";
    poopy.style.display="flex";
    poopy.style.flexDirection="column";
    poopy.style.flexWrap="wrap";
    
}

