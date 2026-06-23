/* ==========================
   LOADER
========================== */

window.addEventListener("load", () => {
    setTimeout(() => {
        const loader = document.getElementById("loader");
        loader.style.opacity = "0";
        loader.style.visibility = "hidden";
    }, 2500);
});

/* ==========================
   GIFT OPEN
========================== */

const giftBtn = document.getElementById("openGift");
const card = document.querySelector(".birthday-card");

if(card){
    card.style.display = "none";
}

giftBtn.addEventListener("click", () => {

    if(card){

        card.style.display = "block";

        card.animate([
            {
                opacity:0,
                transform:"scale(.6) rotate(-5deg)"
            },
            {
                opacity:1,
                transform:"scale(1) rotate(0deg)"
            }
        ],{

            duration:900,
            fill:"forwards"

        });

        card.scrollIntoView({
            behavior:"smooth"
        });

    }

});

/* ==========================
   MUSIC
========================== */

const musicBtn=document.getElementById("musicBtn");
const song=document.getElementById("song");

let playing=false;

musicBtn.addEventListener("click",()=>{

    if(!playing){

        song.play();

        musicBtn.innerHTML="⏸ Pause Music";

        playing=true;

    }

    else{

        song.pause();

        musicBtn.innerHTML="🎵 Play Music";

        playing=false;

    }

});

/* ==========================
   FLOATING HEARTS
========================== */

function createHeart(){

    const heart=document.createElement("div");

    heart.className="heart";

    heart.innerHTML="❤";

    heart.style.left=Math.random()*100+"vw";

    heart.style.animationDuration=(5+Math.random()*5)+"s";

    heart.style.fontSize=(12+Math.random()*25)+"px";

    document.body.appendChild(heart);

    setTimeout(()=>{

        heart.remove();

    },10000);

}

setInterval(createHeart,400);

/* ==========================
   SCROLL REVEAL
========================== */

const reveal=document.querySelectorAll(".card,.timeline-item,.letter");

const observer=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";

entry.target.style.transform="translateY(0)";

}

});

},{threshold:.15});

reveal.forEach(el=>{

el.style.opacity="0";

el.style.transform="translateY(60px)";

el.style.transition="1s";

observer.observe(el);

});

/* ==========================
   GOLD PARTICLES
========================== */

function sparkle(){

const s=document.createElement("span");

s.innerHTML="✨";

s.style.position="fixed";

s.style.left=Math.random()*window.innerWidth+"px";

s.style.top=window.innerHeight+"px";

s.style.fontSize=(10+Math.random()*20)+"px";

s.style.pointerEvents="none";

s.style.animation="spark 4s linear forwards";

document.body.appendChild(s);

setTimeout(()=>{

s.remove();

},4000);

}

setInterval(sparkle,500);

/* ==========================
   CURSOR GLOW
========================== */

const glow=document.createElement("div");

glow.style.width="20px";
glow.style.height="20px";
glow.style.position="fixed";
glow.style.borderRadius="50%";
glow.style.pointerEvents="none";
glow.style.background="gold";
glow.style.boxShadow="0 0 30px gold";
glow.style.zIndex="99999";

document.body.appendChild(glow);

document.addEventListener("mousemove",e=>{

glow.style.left=e.clientX-10+"px";
glow.style.top=e.clientY-10+"px";

});

/* ==========================
   SIMPLE CONFETTI
========================== */

function confetti(){

for(let i=0;i<60;i++){

let c=document.createElement("div");

c.style.position="fixed";

c.style.left=Math.random()*100+"vw";

c.style.top="-20px";

c.style.width="8px";

c.style.height="8px";

c.style.background=
["gold","white","#ff4d6d","#00e5ff"][Math.floor(Math.random()*4)];

c.style.pointerEvents="none";

c.style.animation="fall 4s linear forwards";

document.body.appendChild(c);

setTimeout(()=>{

c.remove();

},4500);

}

}

giftBtn.addEventListener("click",confetti);

/* ==========================
   GALLERY CLICK ZOOM
========================== */

document.querySelectorAll(".card img").forEach(img=>{

img.addEventListener("click",()=>{

img.classList.toggle("zoom");

});

});

/* ==========================
   TYPING EFFECT
========================== */

const heading=document.querySelector(".hero-right h1");

const text=heading.innerText;

heading.innerText="";

let i=0;

function typing(){

if(i<text.length){

heading.innerHTML+=text.charAt(i);

i++;

setTimeout(typing,120);

}

}

typing();

/* ==========================
   CSS ANIMATION INSERT
========================== */

const style=document.createElement("style");

style.innerHTML=`

@keyframes fall{

0%{

transform:translateY(0) rotate(0);

}

100%{

transform:translateY(110vh) rotate(720deg);

opacity:0;

}

}

@keyframes spark{

0%{

transform:translateY(0);

opacity:1;

}

100%{

transform:translateY(-100vh);

opacity:0;

}

}

.zoom{

transform:scale(1.2);

transition:.5s;

}

`;

document.head.appendChild(style);

/* ==========================
   END
========================== */

console.log("🎉 Happy Birthday Princess Isha 👑");