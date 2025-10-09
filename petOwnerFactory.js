function createPetOwner(ownerName, ownerCity,email, phone, city, zip, petName, petType){
console.log("createPetOwner"); // proof of life
const petOwner = {
    ownerName: ownerName,
    ownerCity: ownerCity,
    email: email,
    phone: phone,
    city: city,
    zip: zip,
    petName: petName,
    petType: petType,
    
    status(){
        console.log("Pet owner status:");
        console.log({
            owner: this.ownerName,
            city: this.ownerCity,
            email: this.email,
            phone: this.phone,
            city: this.city,
            zip: this.zip,
            petName: this.petName,
            petType: this.petType,
        });
    }
        },
        render(){
            console.log("rendering pet owner");

            document.getElementById("ownerName").innerText = this.ownerName;
            document.getElementById("ownerCity").innerText = this.ownerCity;
            document.getElementById("email").innerText = this.email;
            document.getElementById("phone").innerText = this.phone;
            document.getElementById("city").innerText = this.city;
            document.getElementById("zip").innerText = this.zip;
            document.getElementById("petName").innerText = this.petName;
            document.getElementById("petType").innerText = this.petType;
        }
    return petOwner;
}

