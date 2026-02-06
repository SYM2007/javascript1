function changeText(){
    let rubrik = document.getElementById('rubrik');
    rubrik.innerHTML = 'Du klickade';
}

function ChangeBg(){
    document.body.classList.remove("greenbg");
    document.body.classList.add("pinkbg");
   
}

function ChangeBgAgain(){
    document.body.classList.remove("pinkbg");
    document.body.classList.add("greenbg");
}
