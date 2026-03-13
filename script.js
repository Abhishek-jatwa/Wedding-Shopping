function login(){

let name=document.getElementById("username").value

localStorage.setItem("user",name)

window.location="index.html"

}



let user=localStorage.getItem("user")

if(document.getElementById("userDisplay")){

document.getElementById("userDisplay").innerText="Welcome "+user

}



function showSection(id){

let sections=document.querySelectorAll(".details")

sections.forEach(function(sec){

sec.style.display="none"

})

document.getElementById(id).style.display="block"

}



function bookVendor(){

alert("Vendor booked successfully!")

}



function registerVendor(){

let name=document.getElementById("vendorName").value

let phone=document.getElementById("vendorPhone").value

alert("Vendor Registered: "+name)

}