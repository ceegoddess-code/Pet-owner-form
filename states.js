// state.js
console.log("Hello from state.js"); 

// Global state object
const state = {
  name: "",
  email: "",
  zipcode: "",
  pets: []
};

// Load form data from localStorage
state.name = localStorage.getItem("name") || "";
state.email = localStorage.getItem("email") || "";
state.zipcode = localStorage.getItem("zipcode") || "";
console.log("Loaded form data:", state.name, state.email, state.zipcode); // ✅ Proof of life

// Serialization helper
function serializePet(pet) {
  return {
    name: pet.name,
    age: pet.age,
    species: pet.species
  };
}

// Save pets to localStorage
function savePets() {
  const serializedPets = state.pets.map(serializePet);
  localStorage.setItem("pets", JSON.stringify(serializedPets));
}

// Load pets from localStorage 
function loadPets() {
  const petString = localStorage.getItem("pets");
  const savedPets = JSON.parse(petString) || [];
  state.pets = [];
  for (let i = 0; i < savedPets.length; i++) {
    const petData = savedPets[i];
    state.pets.push(createPet(petData.name, petData.age, petData.species));
  }
  console.table(state.pets); 
}

loadPets(); // Load pets on page load

// Documents and element by id
document.getElementById("submitBtn").addEventListener("click", function () {
  state.name = document.getElementById("name").value;
  state.email = document.getElementById("email").value;
  state.zipcode = document.getElementById("zipcode").value;

  // Save to localStorage
  localStorage.setItem("name", state.name);
  localStorage.setItem("email", state.email);
  localStorage.setItem("zipcode", state.zipcode);

  console.log("Form data saved:", state.name, state.email, state.zipcode);
});