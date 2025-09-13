// Show current time function
function showTime() {
    const timeDisplay = document.getElementById('time-display');
    const now = new Date();
    
    const options = {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        timeZoneName: 'short'
    };
    
    const formattedTime = now.toLocaleDateString('en-US', options);
    
    // Add animation class
    timeDisplay.style.opacity = '0';
    timeDisplay.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
        timeDisplay.innerHTML = `
            <div style="background: rgba(255,255,255,0.2); 
                        padding: 1rem; 
                        border-radius: 10px; 
                        margin-top: 1rem;
                        backdrop-filter: blur(10px);">
                <strong>Current Time:</strong><br>
                ${formattedTime}
            </div>
        `;
        timeDisplay.style.opacity = '1';
        timeDisplay.style.transform = 'translateY(0)';
        timeDisplay.style.transition = 'all 0.5s ease';
    }, 200);
}

// Smooth scrolling for navigation links
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('nav a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                const headerHeight = document.querySelector('header').offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Add scroll effect to header
    window.addEventListener('scroll', function() {
        const header = document.querySelector('header');
        if (window.scrollY > 100) {
            header.style.background = 'rgba(255, 255, 255, 0.98)';
        } else {
            header.style.background = 'rgba(255, 255, 255, 0.95)';
        }
    });
    
    // Animate cards on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe cards
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(50px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
    
    // Add welcome message to console
    console.log(`
    🐳 Welcome to Docker Web Server!
    ================================
    This website is running inside a Docker container.
    
    Project Structure:
    📁 src/
    ├── 📄 index.html
    ├── 🎨 styles.css
    └── ⚡ script.js
    
    Built with love and Docker! 🚀
    `);
});