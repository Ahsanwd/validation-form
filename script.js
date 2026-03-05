let currentStep = 0
const steps = document.querySelectorAll(".step")
const progress = document.getElementById("progress")

function showStep(){

steps.forEach((step,i)=>{
step.classList.toggle("hidden",i!==currentStep)
})

progress.style.width=((currentStep+1)/steps.length)*100+"%"

}

function nextStep(){

currentStep++

showStep()

}

function prevStep(){

currentStep--

showStep()

}

showStep()

// role conditional field

document.getElementById("role").addEventListener("change",function(){

if(this.value){
document.getElementById("companyBox").classList.remove("hidden")
}else{
document.getElementById("companyBox").classList.add("hidden")
}

})

// password strength

document.getElementById("password").addEventListener("input",function(){

let val=this.value
let bar=document.getElementById("strength")

if(val.length<4){
bar.style.width="30%"
bar.className="bg-red-500 h-2"
}

else if(val.length<8){
bar.style.width="60%"
bar.className="bg-yellow-500 h-2"
}

else{
bar.style.width="100%"
bar.className="bg-green-500 h-2"
}

})

// dark mode

function toggleDark(){

let body=document.getElementById("body")

body.classList.toggle("bg-gray-900")
body.classList.toggle("text-white")

}

// submit

document.getElementById("form").addEventListener("submit",function(e){

e.preventDefault()

let data={

name:document.getElementById("name").value,
email:document.getElementById("email").value,
phone:document.getElementById("phone").value,
role:document.getElementById("role").value,
company:document.getElementById("company").value

}

let users=JSON.parse(localStorage.getItem("users")) || []

users.push(data)

localStorage.setItem("users",JSON.stringify(users))

document.getElementById("success").innerText="Data saved successfully"

})