function toggleMenu(){
document.getElementById("nav").classList.toggle("active");
}

let images=[
"https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
"https://images.unsplash.com/photo-1493558103817-58b2924bce98"
];

let index=0;

function nextSlide(){
index=(index+1)%images.length;
document.getElementById("slide").src=images[index];
}

function prevSlide(){
index=(index-1+images.length)%images.length;
document.getElementById("slide").src=images[index];
}

/* CALCULATE PRICE */
function calculatePrice(){
let people = parseInt(document.getElementById("people").value);
let nights = parseInt(document.getElementById("nights").value);

if(isNaN(people) || isNaN(nights)){
document.getElementById("total-price").innerText = "Please enter valid numbers";
return;
}

let total = people * nights * 200;
document.getElementById("total-price").innerText = "Total Price: $" + total;
}

/* CONTACT FORM */
function submitForm(event){
event.preventDefault();

let msg = document.getElementById("form-message");
msg.innerText = "Sending...";

setTimeout(()=>{
msg.innerText = "✅ Your message has been sent successfully!";
event.target.reset();
}, 1000);
}