const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");


canvas.width = window.innerWidth/2;
canvas.height = window.innerHeight/2;

let particleAmount = 100;

particles = [];

class particle {
    constructor(){
        this.xPos = 0;
        this.yPos = 0;
        this.xSpeed = Math.random() * 3 + 2;
        this.ySpeed = Math.random() * 3 + 2;
    }
}

createParticles();
function createParticles(){
    for(let i = 0; i < particleAmount; i++){
        particles.push(new particle());
    }
}


moveParticle();
function moveParticle(){
    ctx.clearRect(0,0, canvas.width, canvas.height);

    for(let i = 0; i < particles.length; i++){
        if(particles[i].xPos >= canvas.width){
            particles[i].xSpeed *= -1;
        }
        if(particles[i].xPos < 0){
            particles[i].xSpeed *= -1;
        }
        if(particles[i].yPos >= canvas.height){
            particles[i].ySpeed *= -1;
        }
        if(particles[i].yPos < 0){
            particles[i].ySpeed *= -1;
        }
        particles[i].xPos += particles[i].xSpeed;
        particles[i].yPos += particles[i].ySpeed;
    }

    setTimeout(update());
}

function update(){
    for(let i = 0; i < particles.length; i++){
        ctx.fillStyle = "red";
        ctx.lineWidth = 2.5;
        ctx.strokeStyle = "red";
        
        ctx.beginPath();
        ctx.arc(particles[i].xPos, particles[i].yPos, 10, 0, Math.PI*2);
        ctx.stroke();
    }
    setTimeout(moveParticle, 10);
}

