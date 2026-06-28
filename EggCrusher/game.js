const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

canvas.width = 430;
canvas.height = 620;


// 仮のボール

let ball = {

    x:215,
    y:60,

    r:18,

    dragging:false,

    falling:false,

    vx:0,

    vy:0

};

// 仮の卵

const eggs=[

{x:60,y:150},

{x:120,y:150},

{x:180,y:150},

{x:240,y:150},

{x:300,y:150},

{x:360,y:150},

{x:60,y:230},

{x:360,y:230},

{x:60,y:310},

{x:360,y:310}

];


// 敵

const enemy=[

{x:70,y:500},

{x:360,y:500}

];

canvas.addEventListener("mousedown",e=>{

    if(ball.falling) return;

    const rect=canvas.getBoundingClientRect();

    const mx=e.clientX-rect.left;

    const my=e.clientY-rect.top;

    const d=Math.sqrt((mx-ball.x)**2+(my-ball.y)**2);

    if(d<ball.r+10){

        ball.dragging=true;

    }

});

canvas.addEventListener("mousemove",e=>{

    if(!ball.dragging) return;

    const rect=canvas.getBoundingClientRect();

    ball.x=e.clientX-rect.left;

    ball.y=e.clientY-rect.top;

});

window.addEventListener("mouseup",()=>{

    ball.dragging=false;

});

canvas.addEventListener("touchstart",e=>{

    if(ball.falling)return;

    const rect=canvas.getBoundingClientRect();

    const mx=e.touches[0].clientX-rect.left;

    const my=e.touches[0].clientY-rect.top;

    const d=Math.sqrt((mx-ball.x)**2+(my-ball.y)**2);

    if(d<ball.r+10){

        ball.dragging=true;

    }

});

canvas.addEventListener("touchmove",e=>{

    if(!ball.dragging)return;

    const rect=canvas.getBoundingClientRect();

    ball.x=e.touches[0].clientX-rect.left;

    ball.y=e.touches[0].clientY-rect.top;

});

window.addEventListener("touchend",()=>{

    ball.dragging=false;

});

const dropButton=document.getElementById("dropButton");

dropButton.onclick=()=>{

    if(ball.falling)return;

    ball.falling=true;

    ball.vy=0;

};


function draw(){

if(ball.falling){

    ball.vy+=0.5;

    ball.y+=ball.vy;

}

ctx.clearRect(0,0,430,620);


// ボール

ctx.beginPath();

ctx.fillStyle="dodgerblue";

ctx.arc(ball.x,ball.y,ball.r,0,Math.PI*2);

ctx.fill();


// 卵

ctx.fillStyle="white";

ctx.strokeStyle="black";

for(let egg of eggs){

ctx.beginPath();

ctx.ellipse(egg.x,egg.y,18,24,0,0,Math.PI*2);

ctx.fill();

ctx.stroke();

}


// 敵

for(let e of enemy){

ctx.beginPath();

ctx.fillStyle="#fff";

ctx.ellipse(e.x,e.y,25,33,0,0,Math.PI*2);

ctx.fill();

ctx.stroke();

ctx.fillStyle="red";

ctx.beginPath();

ctx.moveTo(e.x-18,e.y-20);

ctx.lineTo(e.x-28,e.y-35);

ctx.lineTo(e.x-8,e.y-25);

ctx.fill();

ctx.beginPath();

ctx.moveTo(e.x+18,e.y-20);

ctx.lineTo(e.x+28,e.y-35);

ctx.lineTo(e.x+8,e.y-25);

ctx.fill();

ctx.fillStyle="black";

ctx.beginPath();

ctx.arc(e.x-8,e.y-5,2,0,Math.PI*2);

ctx.arc(e.x+8,e.y-5,2,0,Math.PI*2);

ctx.fill();

ctx.fillStyle="#888";

ctx.fillRect(0,590,430,30);

if(ball.y>570){

    ball.y=570;

    ball.vy=0;

}

}

const resetButton=document.getElementById("resetButton");

resetButton.onclick=()=>{

    ball.x=215;

    ball.y=60;

    ball.vy=0;

    ball.falling=false;

}


requestAnimationFrame(draw);

}

draw();