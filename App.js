var timer = 60;
var score = 0;
var hitrn = 0;

// jispe click karo ge wo element par event raise hpga , aur event listner naa milna par event element ke parent par listner dhundega, waha bhi naa milne par event parent ke parent par listner dhundega 

function increaseScore() {
    score += 10;
    document.querySelector("#scoreval").textContent = score;
}

function getNewHit(){
  hitrn =  Math.floor(Math.random()*10);
    document.querySelector("#hitval").textContent = hitrn;
}


function makeBubble(){
    var clutter = "";

for(var i = 1; 
    i<=158; 
    i++){
        var rn = Math.floor(Math.random()*10)
        clutter += `<div class="bubble">${rn}</div>`;
}
document.querySelector("#pbtm").innerHTML = clutter;
}

function runTimer() {
   var timerint = setInterval(function () {
        if (timer > 0 ) {
            timer--;
            document.querySelector("#timerval").textContent = timer;
        }
        else {
            clearInterval(timerint);
            document.querySelector("#pbtm").innerHTML = `<h1>Game Over</h1>`;
        }
    }, 1000);
}

document.querySelector("#pbtm")
.addEventListener("click", function (dets) {
    var clickednum = Number(dets.target.textContent)
    if(clickednum === hitrn){
        increaseScore();
        makeBubble();
        getNewHit();
    }
})


runTimer();
makeBubble();
getNewHit();