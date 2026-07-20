/* =====================================
      RAXX E-Commerce Website
===================================== */

let cartCount = 0;

// Add To Cart Button

const cartButtons = document.querySelectorAll(".cart-btn");

cartButtons.forEach(button => {

    button.addEventListener("click", () => {

        cartCount++;

        document.getElementById("cart-count").innerHTML = cartCount;

        showToast("✅ Product Added To Cart");

    });

});


/* =====================================
        Toast Notification
===================================== */

function showToast(message){

    let toast = document.createElement("div");

    toast.className = "toast";

    toast.innerHTML = message;

    document.body.appendChild(toast);

    setTimeout(()=>{

        toast.classList.add("show");

    },100);

    setTimeout(()=>{

        toast.classList.remove("show");

    },2500);

    setTimeout(()=>{

        toast.remove();

    },3000);

}


/* =====================================
      Search Box
===================================== */

const searchInput = document.querySelector(".search-box input");

searchInput.addEventListener("keyup",function(){

    let value=this.value.toLowerCase();

    let products=document.querySelectorAll(".product-card");

    products.forEach(product=>{

        let text=product.innerText.toLowerCase();

        if(text.includes(value)){

            product.style.display="block";

        }

        else{

            product.style.display="none";

        }

    });

});


/* =====================================
      Hero Button Animation
===================================== */

const heroBtn=document.querySelector(".hero button");

heroBtn.addEventListener("mouseover",()=>{

    heroBtn.style.transform="scale(1.08)";

});

heroBtn.addEventListener("mouseleave",()=>{

    heroBtn.style.transform="scale(1)";

});


/* =====================================
     Category Hover Effect
===================================== */

const category=document.querySelectorAll(".category-card");

category.forEach(card=>{

card.addEventListener("mouseenter",()=>{

card.style.transform="translateY(-10px)";

});

card.addEventListener("mouseleave",()=>{

card.style.transform="translateY(0px)";

});

});


/* =====================================
       Product Hover Zoom
===================================== */

const images=document.querySelectorAll(".product-card img");

images.forEach(img=>{

img.addEventListener("mouseenter",()=>{

img.style.transform="scale(1.05)";

img.style.transition=".4s";

});

img.addEventListener("mouseleave",()=>{

img.style.transform="scale(1)";

});

});


/* =====================================
      Welcome Message
===================================== */

window.onload=()=>{

console.log("Welcome To RAXX");

}

/* Hero Slider */

let slides=document.querySelectorAll(".hero-slide");

let current=0;

setInterval(()=>{

slides[current].classList.remove("active");

current++;

if(current>=slides.length){

current=0;

}

slides[current].classList.add("active");

},3000);


/* Wishlist */

let hearts=document.querySelectorAll(".wishlist");

hearts.forEach(btn=>{

btn.addEventListener("click",()=>{

btn.innerHTML="❤️";

showToast("Added to Wishlist");

});

});


/* Countdown */

let seconds=86400;

setInterval(()=>{

let h=Math.floor(seconds/3600);

let m=Math.floor((seconds%3600)/60);

let s=seconds%60;

document.getElementById("countdown").innerHTML=

h+"h : "+m+"m : "+s+"s";

seconds--;

},1000);


/* Top Button */

let topBtn=document.getElementById("topBtn");

window.onscroll=function(){

if(document.documentElement.scrollTop>300){

topBtn.style.display="block";

}else{

topBtn.style.display="none";

}

}

topBtn.onclick=function(){

window.scrollTo({

top:0,

behavior:"smooth"

});

}