// TYPEWRITER MESSAGE

const text = "I know I might have upset you and I'm really sorry. Our friendship means a lot to me and I never want to hurt you. I hope this little page makes you smile 🙂";

let index = 0;

function typeWriter(){
    if(index < text.length){
        document.getElementById("typewriter").innerHTML += text.charAt(index);
        index++;
        setTimeout(typeWriter,40);
    }
}

typeWriter();


// RUNNING ANGRY BUTTON

const angryBtn = document.getElementById("angry");

angryBtn.addEventListener("mouseover",()=>{
    const x = Math.random()*300;
    const y = Math.random()*300;

    angryBtn.style.position="absolute";
    angryBtn.style.left=x+"px";
    angryBtn.style.top=y+"px";
});


// FORGIVE BUTTON

document.getElementById("forgive").onclick = function(){

document.getElementById("thankyou").innerHTML =
"Thank you for forgiving me 💛 Our friendship is important to me.";

confetti();
};


// HEART ANIMATION

function createHeart(){

const heart = document.createElement("div");
heart.classList.add("heart");
heart.innerHTML="❤️";

heart.style.left = Math.random()*100+"vw";

document.body.appendChild(heart);

setTimeout(()=>{
heart.remove();
},6000);

}

setInterval(createHeart,500);


// CONFETTI

function confetti(){

for(let i=0;i<100;i++){

const conf = document.createElement("div");

conf.style.position="absolute";
conf.style.width="10px";
conf.style.height="10px";
conf.style.background="hsl("+Math.random()*360+"deg,70%,60%)";

conf.style.left=Math.random()*100+"vw";
conf.style.top="-10px";

document.body.appendChild(conf);

const fall = setInterval(()=>{
conf.style.top=parseInt(conf.style.top)+5+"px";

if(parseInt(conf.style.top) > window.innerHeight){
conf.remove();
clearInterval(fall);
}

},20);

}

}