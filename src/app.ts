// Simple TypeScript application

class Counter {
    private count: number = 0;
    private displayElement: HTMLElement;

    constructor(displayElementId: string) {
        const element = document.getElementById(displayElementId);
        if (!element) {
            throw new Error(`Element with id ${displayElementId} not found`);
        }
        this.displayElement = element;
    }

    increment(): void {
        this.count++;
        this.updateDisplay();
    }

    decrement(): void {
        this.count--;
        this.updateDisplay();
    }

    private updateDisplay(): void {
        this.displayElement.textContent = this.count.toString();
    }
}

class Greeter {
    private greetingElement: HTMLElement;

    constructor(greetingElementId: string) {
        const element = document.getElementById(greetingElementId);
        if (!element) {
            throw new Error(`Element with id ${greetingElementId} not found`);
        }
        this.greetingElement = element;
    }

    greet(name: string): void {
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
    const nameInput = document.getElementById('nameInput') as HTMLInputElement;

    if (greetButton && nameInput) {
        greetButton.addEventListener('click', () => {
            greeter.greet(nameInput.value);
        });

        // Allow Enter key to trigger greeting
        nameInput.addEventListener('keypress', (e: KeyboardEvent) => {
            if (e.key === 'Enter') {
                greeter.greet(nameInput.value);
            }
        });
    }

    console.log('TypeScript application initialized successfully!');
});
