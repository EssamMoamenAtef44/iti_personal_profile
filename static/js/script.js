

// Function to display a greeting message
function sayHello() {
    const name = document.querySelector('.name').textContent;
    alert(`Hello! Nice to meet you. I'm ${name}. Thanks for visiting my profile!`);
}

// Add some additional interactive features
document.addEventListener('DOMContentLoaded', function() {
    // Add smooth scrolling for better UX
    const skillItems = document.querySelectorAll('.skill-item');
    
    skillItems.forEach(item => {
        item.addEventListener('click', function() {
            // Add a subtle animation when skills are clicked
            this.style.transform = 'scale(1.1)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 200);
        });
    });
    
    // Add a welcome message in console
    console.log('Welcome to the Personal Profile Page! 🚀');
});
