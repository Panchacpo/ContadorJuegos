let counter = 0; // Initialize counter

// Function to update the displayed counter value
function updateCounter() {
  const counterSpan = document.getElementById('contador');
  counterSpan.textContent = counter;
}

// Function to decrease the counter (minimum 0)
function Disminuir() {
  if (counter > 0) {
    counter--;
    updateCounter();
  }
}

// Function to increase the counter (maximum 10)
function Aumentar() {
  if (counter < 10) {
    counter++;
    updateCounter();
  }
}

// Initialize display on page load
updateCounter();
