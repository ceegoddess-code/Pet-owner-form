// Proof of life
console.log("Hello from pets.js!");

// Global state object
const state = {
  pets: []
};

// Create a test pet to verify factory function
const testPet = createPet("Hello", 2, "Cat");
testPet.status(); // Should log pet info

// Event listener for form button
document.getElementById("createPetBtn").addEventListener("click", function () {
  const name = document.getElementById("petName").value;
  const age = parseInt(document.getElementById("petAge").value);
  const species = document.getElementById("petSpecies").value;

  console.log("Form Input:");
  console.log("Name:", name);
  console.log("Age:", age);
  console.log("Species:", species);

  if (!name || (age) || !species) {
    alert("Please fill out all fields.");
    return;
  }

  //Create pet and add to state
  const newPet = createPet(name, age, species);
  state.pets.push(newPet);

  //log pet status and full array
  newPet.status();
  console.table(state.pets);
});
    // Proof of life
console.log("Hello from pets.js!");

const state = {
  pets: []
};

// Test pet for HTML proof
const testPet = createPet("Hello", 2, "Cat");
console.log(testPet.html());

// Render function
function renderPets() {
  let html = "";
  state.pets.forEach(pet => {
    const petHTML = pet.html();
    console.log(petHTML); 
    html += petHTML;
  });
  console.log("Aggregated HTML:", html); 
  return html;
}

// Event listener
document.getElementById("createPetBtn").addEventListener("click", function () {
  const name = document.getElementById("petName").value;
  const age = parseInt(document.getElementById("petAge").value);
  const species = document.getElementById("petSpecies").value;

  if (!name || isNaN(age) || !species) {
    alert("Please fill out all fields.");
    return;
  }

  const newPet = createPet(name, age, species);
  state.pets.push(newPet);
  newPet.status();

  const petsHTML = renderPets(); 
  console.log("Rendering pets to page..."); 
  document.getElementById("petsContainer").innerHTML = petsHTML; 
});

    // pets.js
document.getElementById("addPetBtn").addEventListener("click", function () {
  const name = document.getElementById("petName").value;
  const age = parseInt(document.getElementById("petAge").value);
  const species = document.getElementById("petSpecies").value;

  const newPet = createPet(name, age, species);
  state.pets.push(newPet);
  savePets(); // Save updated pets array

  console.table(state.pets);
});

