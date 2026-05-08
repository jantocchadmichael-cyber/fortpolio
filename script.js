
function toggleDetails(id){

const details = document.getElementById(id);

if(details.style.display === "block"){
details.style.display = "none";
}else{
details.style.display = "block";
}
}

const form = document.getElementById("contactForm");

form.addEventListener("submit", function(e){

e.preventDefault();

alert("Message Sent Successfully!");

form.reset();

});
