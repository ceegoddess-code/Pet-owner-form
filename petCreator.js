console.log("Hello from petCreator.js");

function createPet(name, age, species) {
    const energy = Math.floor(Math.random() * 30) + 70;
    const happiness = Math.floor(Math.random() * 30) + 70;

    return {
        name,
        age,
        species,
        energy,
        happiness,

        status() {
            console.log('${this.name} the ${this.species} (age ${this.age})');
           console.log(`Energy: ${this.energy}, Happiness: ${this.happiness}`);
    },

    feed() {
        this.energy +=10;
        if(this.energy > 100) this.energy = 100;
        console.log('${this.name} was fed. Energy is now ${this.energy}.');

    },
    play() {
        if (this.energy == 10) {
            this.energy -= 10;
            this.happiness += 5;
            console.log('${this.name} played! Happiness is now ${this.happiness}, Energy is now ${this.energy}');
        } else{
            console.log('${this.name} is too tried to play.');

        }
        }
    }
        // proof of life 
console.log("Hello from petCreator.js!");

function createPet(name, age, species) {
  const energy = Math.floor(Math.random() * 30) + 70;
  const happiness = Math.floor(Math.random() * 30) + 70;

  return {
    name,
    age,
    species,
    energy,
    happiness,

    status() {
      console.log(`${this.name} the ${this.species} (Age ${this.age})`);
      console.log(`Energy: ${this.energy}, Happiness: ${this.happiness}`);
    },

    feed() {
      this.energy = Math.min(this.energy + 10, 100);
    },

    play() {
      if (this.energy >= 10) {
        this.energy -= 10;
        this.happiness += 5;
      }
    },

    // Html class and cards 
    html() {
      return `
        <div class="card m-2" style="width: 18rem;">
          <div class="card-body">
            <h5 class="card-title">${this.name}</h5>
            <h6 class="card-subtitle mb-2 text-muted">${this.species}</h6>
            <p class="card-text">Age: ${this.age}</p>
            <p class="card-text">Energy: ${this.energy}</p>
            <p class="card-text">Happiness: ${this.happiness}</p>
          </div>
        </div>
      `;
    }
  };
}
    function createPet(name, age, species) {
      return {
        name,
        age,
        species,
        happiness: 50,
        energy: 51,
        play() {
          this.happiness += 10;
          this.energy -= 15;
          return '${this.name} played! Happiness: ${this.happiness}, Energy: ${this.energy}';
    
        }
          feed() }
            this.energy += 20;
            return '${this.name} was fed. Energy: ${this.energy}';

      },
          status() {
            console.log('${this.name} (${this.species}) Happiness: ${this.happiness}, Energy: ${this.energy}');
            
          }
      }
    }