console.log("pet owner form");

let statw = {};

console.table(state);

function saveForm(){
    console.log("button clicked");
    let name = document.getElementById("name").value;
    console.log("name:", name);
    let email = document.getElementById("email").value; 
    console.log("email:", email);
    let phone = document.getElementById("phone").value; 
    console.log("phone:", phone);
    let city = document.getElementById("city").value; 
    console.log("city:", city);
    let zip = document.getElementById("zip").value; 
    console.log("zip:", zip);
    let petName = document.getElementById("petName").value; 
    console.log("petName:", petName);   
    let petType = document.getElementById("petType").value;
    console.log("petType:", petType);

    state.name = name;
    state.email = email;
    state.phone = phone;
    state.city = city;
    state.zip = zip;
    state.petName = petName;
    state.petType = petType;
    console.log(state);

    let petOwner= createPetOwner(state);
    console.log(petOwner);

    document. getElementById("petform").reset();

    function createPetOwner(){ name, email, phone, city, zip, petName, petType}){
        return {name, email, phone, city, zip, petName, petType};
        
    } 

}

import { createPetOwner } from "./petOwnerFactory.js";

let globalState = {
    ownerName: '',
    ownerCity: '',
    email: '',
    phone: '',
    city: '',
    zip: '',
    petName: '',
    petType: '',


};

document.getElementById("submitBtn").addEventListener("click", function(event){

    globalState.ownerName = document.getElementById("ownerName").value;
    globalState.ownerCity = document.getElementById("ownerCity").value;
    globalState.email = document.getElementById("email").value;
    globalState.phone = document.getElementById("phone").value;
    globalState.city = document.getElementById("city").value;
    globalState.zip = document.getElementById("zip").value;
    globalState.petName = document.getElementById("petName").value;
    globalState.petType = document.getElementById("petType").value;

    if (!globalState.ownerName || !globalState.email || !globalState.phone || !globalState.city || !globalState.zip || !globalState.petName || !globalState.petType) {  
        alert("Please fill in all required fields.");
        return;
    }
      const petowner = createPetOwner(
        globalState.ownerName,
        globalState.ownerCity,
        globalState.email,
        globalState.phone,
        globalState.city,
        globalState.zip,
        globalState.petName,
        globalState.petType
    );

    petowner.status();
    petowner.render();

    document.getElementById("petform").style.display = "none";
});


