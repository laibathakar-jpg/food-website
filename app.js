import { db } from "./firebase-config.js";

import {
  collection,
  addDoc
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

let total = 0;

window.addToCart = function(item, price){

let cartItems = document.getElementById("cart-items");

let div = document.createElement("div");

div.classList.add("cart-item");

div.innerHTML = `
<span>${item}</span>
<span>Rs. ${price}</span>
`;

cartItems.appendChild(div);

total += price;

document.getElementById("total").innerText = total;

}

window.scrollToMenu = function(){

document.getElementById("menu").scrollIntoView({
behavior:"smooth"
});

}

document.getElementById("contactForm").addEventListener("submit", async function(e){

e.preventDefault();

let name = document.getElementById("name").value;
let email = document.getElementById("email").value;
let phone = document.getElementById("phone").value;
let message = document.getElementById("message").value;

try{

await addDoc(collection(db, "contacts"), {
    name:name,
    email:email,
    phone:phone,
    message:message
});

alert("Message Sent Successfully!");

document.getElementById("contactForm").reset();

}catch(error){

alert("Error: " + error);

}

});

window.toggleFAQ = function(element){
    // element is the .faq-question
    // toggle the nearest .faq wrapper
    let faq = element.closest(".faq");
    if(!faq) return;

    faq.classList.toggle("active");

    // update the correct icon
    let icon = element.querySelector(".toggle-icon");
    if(!icon) return;

    icon.innerText = faq.classList.contains("active") ? "-" : "+";
}

