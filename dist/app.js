"use strict";
// Simple TypeScript application
class Counter {
    constructor(displayElementId) {
        this.count = 0;
        const element = document.getElementById(displayElementId);
        if (!element) {
            throw new Error(`Element with id ${displayElementId} not found`);
        }
        this.displayElement = element;
    }
    increment() {
        this.count++;
        this.updateDisplay();
    }
    decrement() {
        this.count--;
        this.updateDisplay();
    }
    updateDisplay() {
        this.displayElement.textContent = this.count.toString();
    }
}
class Greeter {
    constructor(greetingElementId) {
        const element = document.getElementById(greetingElementId);
        if (!element) {
            throw new Error(`Element with id ${greetingElementId} not found`);
        }
        this.greetingElement = element;
    }
    greet(name) {
        if (name.trim() === '') {
            this.greetingElement.textContent = 'Please enter your name!';
            return;
        }
        this.greetingElement.textContent = `Hello, ${name}! Welcome to our TypeScript website! 👋`;
    }
}
// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Counter functionality
    const counter = new Counter('counter');
    const incrementBtn = document.getElementById('incrementBtn');
    const decrementBtn = document.getElementById('decrementBtn');
    if (incrementBtn && decrementBtn) {
        incrementBtn.addEventListener('click', () => counter.increment());
        decrementBtn.addEventListener('click', () => counter.decrement());
    }
    // Greeter functionality
    const greeter = new Greeter('greeting');
    const greetButton = document.getElementById('greetButton');
    const nameInput = document.getElementById('nameInput');
    if (greetButton && nameInput) {
        greetButton.addEventListener('click', () => {
            greeter.greet(nameInput.value);
        });
        // Allow Enter key to trigger greeting
        nameInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                greeter.greet(nameInput.value);
            }
        });
    }
    console.log('TypeScript application initialized successfully!');
});
