// 1. CONSTRUCTOR FUNCTION
// This function acts as a "blueprint" or "template" for creating 'Car' objects.
// Notice the use of 'this' to assign properties to the new object.
function Car(make, model, year, color) {
  this.make = make;
  this.model = model;
  this.year = year;
  this.color = color;
  this.isRunning = false;

  // This is a 'method' (a function that belongs to the object)
  // It also uses string interpolation.
  this.start = function() {
    this.isRunning = true;
    
    // 2. STRING INTERPOLATION (Example A)
    // We use backticks (`) and ${} to embed 'this.model'.
    console.log(`The ${this.model} has started.`);
  };

  this.stop = function() {
    this.isRunning = false;
    console.log(`The ${this.model} has stopped.`);
  };
}

// 3. STANDARD FUNCTION
// This is a standalone function. It is not part of the Car object.
// It takes a 'Car' object as an argument.
function getCarDetails(car) {
  // Check a property of the car object
  const status = car.isRunning ? "is running" : "is off";

  // 2. STRING INTERPOLATION (Example B)
  // We use backticks (`) to build a descriptive string.
  // Variables (like 'status') and object properties (like 'car.color')
  // are embedded directly into the string using ${...}.
  
  const details = `
    --- Car Details ---
    Make/Model: ${car.make} ${car.model}
    Year:       ${car.year}
    Color:      ${car.color}
    Status:     The car ${status}.
    -------------------
  `;
  
  return details;
}

// --- RUNNING THE EXPERIMENT ---

// Create a new object (an 'instance') using the 'new' keyword
// and our constructor function.
const myCar = new Car("Toyota", "Camry", 2023, "Silver");

// Create a second instance
const yourCar = new Car("Honda", "Civic", 2021, "Blue");

// Call the standard function with our first car
console.log(getCarDetails(myCar));

// Call the object's method
myCar.start();

// Call the standard function again to see the change in status
console.log(getCarDetails(myCar));

// Call the standard function with our second car
console.log(getCarDetails(yourCar));