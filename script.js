class PasswordGenerator {
    constructor() {
        this.lengthSlider = document.getElementById('lengthSlider');
        this.lengthValue = document.getElementById('lengthValue');
        this.passwordOutput = document.getElementById('passwordOutput');
        this.copyBtn = document.getElementById('copyBtn');
        
        this.uppercaseCheckbox = document.getElementById('uppercase');
        this.lowercaseCheckbox = document.getElementById('lowercase');
        this.specialCharsCheckbox = document.getElementById('specialChars');
        this.numbersCheckbox = document.getElementById('numbers');
        
        this.characters = {
            uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
            lowercase: 'abcdefghijklmnopqrstuvwxyz',
            numbers: '0123456789',
            specialChars: '!@#$%^&*()_+-=[]{}|;:,.<>?'
        };
        
        this.init();
    }
    
    init() {
        // Generate initial password
        this.generatePassword();
        
        // Event listeners
        this.lengthSlider.addEventListener('input', () => {
            this.lengthValue.textContent = this.lengthSlider.value;
            this.generatePassword();
        });
        
        this.uppercaseCheckbox.addEventListener('change', () => this.generatePassword());
        this.lowercaseCheckbox.addEventListener('change', () => this.generatePassword());
        this.specialCharsCheckbox.addEventListener('change', () => this.generatePassword());
        this.numbersCheckbox.addEventListener('change', () => this.generatePassword());
        
        this.copyBtn.addEventListener('click', () => this.copyPassword());
        
        // Generate new password when clicking on the input
        this.passwordOutput.addEventListener('click', () => this.generatePassword());
    }
    
    generatePassword() {
        const length = parseInt(this.lengthSlider.value);
        let availableChars = '';
        
        // Build character set based on selected options
        if (this.uppercaseCheckbox.checked) {
            availableChars += this.characters.uppercase;
        }
        if (this.lowercaseCheckbox.checked) {
            availableChars += this.characters.lowercase;
        }
        if (this.numbersCheckbox.checked) {
            availableChars += this.characters.numbers;
        }
        if (this.specialCharsCheckbox.checked) {
            availableChars += this.characters.specialChars;
        }
        
        // Ensure at least one character type is selected
        if (availableChars === '') {
            this.passwordOutput.value = 'Select at least one option';
            return;
        }
        
        // Generate password
        let password = '';
        for (let i = 0; i < length; i++) {
            const randomIndex = Math.floor(Math.random() * availableChars.length);
            password += availableChars[randomIndex];
        }
        
        this.passwordOutput.value = password;
        
        // Update password strength indicator (optional)
        this.updateStrengthIndicator(password);
    }
    
    updateStrengthIndicator(password) {
        // Simple strength calculation
        let strength = 0;
        if (password.length >= 8) strength++;
        if (password.length >= 12) strength++;
        if (/[a-z]/.test(password)) strength++;
        if (/[A-Z]/.test(password)) strength++;
        if (/[0-9]/.test(password)) strength++;
        if (/[^A-Za-z0-9]/.test(password)) strength++;
        
        // You can add visual strength indicator here if needed
    }
    
    async copyPassword() {
        try {
            await navigator.clipboard.writeText(this.passwordOutput.value);
            this.showCopyNotification();
            this.copyBtn.textContent = 'Copied!';
            setTimeout(() => {
                this.copyBtn.textContent = 'Copy';
            }, 2000);
        } catch (err) {
            // Fallback for older browsers
            this.fallbackCopyTextToClipboard(this.passwordOutput.value);
        }
    }
    
    fallbackCopyTextToClipboard(text) {
        this.passwordOutput.select();
        this.passwordOutput.setSelectionRange(0, 99999);
        
        try {
            document.execCommand('copy');
            this.showCopyNotification();
            this.copyBtn.textContent = 'Copied!';
            setTimeout(() => {
                this.copyBtn.textContent = 'Copy';
            }, 2000);
        } catch (err) {
            console.error('Failed to copy password');
        }
    }
    
    showCopyNotification() {
        // Remove existing notification if present
        const existingNotification = document.querySelector('.copy-notification');
        if (existingNotification) {
            existingNotification.remove();
        }
        
        // Create notification
        const notification = document.createElement('div');
        notification.className = 'copy-notification';
        notification.textContent = 'Password copied to clipboard!';
        document.body.appendChild(notification);
        
        // Show notification
        setTimeout(() => {
            notification.classList.add('show');
        }, 100);
        
        // Hide and remove notification
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, 3000);
    }
}

// Initialize the password generator when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new PasswordGenerator();
});