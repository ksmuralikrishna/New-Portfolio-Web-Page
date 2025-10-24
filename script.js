// ===== PORTFOLIO WEBSITE JAVASCRIPT =====
// Author: Muralikrishna (MK)
// Description: Interactive features for personal portfolio website

// ===== DOM ELEMENTS =====
const contactForm = document.getElementById('contact-form');
const downloadResumeBtn = document.getElementById('download-resume');

// ===== TYPEWRITER EFFECT =====
class Typewriter {
    constructor(element, text, speed = 100) {
        this.element = element;
        this.text = text;
        this.speed = speed;
        this.currentIndex = 0;
        this.isDeleting = false;
        this.currentText = '';
    }

    type() {
        if (this.isDeleting) {
            this.currentText = this.text.substring(0, this.currentIndex - 1);
            this.currentIndex--;
        } else {
            this.currentText = this.text.substring(0, this.currentIndex + 1);
            this.currentIndex++;
        }

        this.element.textContent = this.currentText;

        let typeSpeed = this.speed;
        if (this.isDeleting) {
            typeSpeed /= 2;
        }

        if (!this.isDeleting && this.currentText === this.text) {
            typeSpeed = 2000; // Pause at end
            this.isDeleting = true;
        } else if (this.isDeleting && this.currentText === '') {
            this.isDeleting = false;
            typeSpeed = 500; // Pause before restart
        }

        setTimeout(() => this.type(), typeSpeed);
    }

    start() {
        this.type();
    }
}

// Initialize typewriter effect
const typewriterElement = document.querySelector('.typewriter');
if (typewriterElement) {
    const typewriter = new Typewriter(typewriterElement, 'Software Engineer | Full Stack Developer', 100);
    typewriter.start();
}

// ===== SMOOTH SCROLL ANIMATIONS =====
// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Add animation classes and observe elements
document.addEventListener('DOMContentLoaded', () => {
    // Add fade-in animation to sections
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.classList.add('fade-in');
        observer.observe(section);
    });

    // Add slide-in animations to cards
    const cards = document.querySelectorAll('.skill-item, .project-card, .info-card');
    cards.forEach((card, index) => {
        card.classList.add('fade-in');
        card.style.animationDelay = `${index * 0.1}s`;
        observer.observe(card);
    });

    // Add slide-in-left to about text
    const aboutText = document.querySelector('.about-text');
    if (aboutText) {
        aboutText.classList.add('slide-in-left');
        observer.observe(aboutText);
    }

    // Add slide-in-right to about cards
    const aboutCards = document.querySelector('.about-cards');
    if (aboutCards) {
        aboutCards.classList.add('slide-in-right');
        observer.observe(aboutCards);
    }
});


// ===== CONTACT FORM FUNCTIONALITY =====
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        emailjs.sendForm("service_ok3rw7y", "YOUR_TEMPLATE_ID", contactForm)
        .then(() => {
            showNotification("Message sent successfully!", "success");
            contactForm.reset();
        })
        .catch(() => {
            showNotification("Failed to send message. Try again!", "error");
        });
    });
}

// Email validation function
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// ===== NOTIFICATION SYSTEM =====
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle'}"></i>
            <span>${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#f44336' : '#2196F3'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 400px;
    `;
    
    // Add to DOM
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Auto remove after 5 seconds
    const autoRemove = setTimeout(() => {
        removeNotification(notification);
    }, 5000);
    
    // Close button functionality
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        clearTimeout(autoRemove);
        removeNotification(notification);
    });
}

function removeNotification(notification) {
    notification.style.transform = 'translateX(100%)';
    setTimeout(() => {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    }, 300);
}

// ===== RESUME DOWNLOAD FUNCTIONALITY =====
if (downloadResumeBtn) {
    downloadResumeBtn.addEventListener('click', (e) => {
        e.preventDefault();
        
        // Create a simple resume content (in a real scenario, this would be a PDF file)
        const resumeContent = `
            MURALIKRISHNA (MK)
            .NET Developer | Full Stack Developer
            Kerala, India
            
            CONTACT INFORMATION
            Email: muralikrishna@email.com
            Phone: +91 98765 43210
            GitHub: github.com/muralikrishna
            LinkedIn: linkedin.com/in/muralikrishna
            
            EDUCATION
            B.Tech in Computer Science and Engineering
            Mar Athanasius College of Engineering (2020-2024)
            
            Diploma in Computer Engineering
            Government Polytechnic College (2017-2020)
            
            CERTIFICATIONS
            • Microsoft Certified: .NET Developer
            • SQL Fundamentals - Microsoft
            • Azure Fundamentals - Microsoft
            
            SKILLS
            • C# (Advanced)
            • ASP.NET Core (Expert)
            • SQL Server (Advanced)
            • HTML5/CSS3 (Expert)
            • JavaScript (Advanced)
            • Python (Intermediate)
            • React (Intermediate)
            
            PROJECTS
            1. Malayalam Sign Language Interpreter using ML
               - Python, TensorFlow, OpenCV
               - Machine Learning application for sign language interpretation
            
            2. Personal Health Care Assistant using ML
               - Python, Scikit-learn, Flask, SQLite
               - Health monitoring and recommendation system
            
            3. Train Ticket Management System
               - ASP.NET Core, C#, SQL Server, JavaScript
               - Full-stack web application for ticket management
        `;
        
        // Create and download text file
        const blob = new Blob([resumeContent], { type: 'text/plain' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'Muralikrishna_Resume.txt';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
        
        showNotification('Resume downloaded successfully!', 'success');
    });
}

// ===== SKILL CARDS HOVER EFFECTS =====
document.querySelectorAll('.skill-item').forEach(skill => {
    skill.addEventListener('mouseenter', () => {
        skill.style.transform = 'translateY(-10px) scale(1.05)';
    });
    
    skill.addEventListener('mouseleave', () => {
        skill.style.transform = 'translateY(0) scale(1)';
    });
});

// ===== PROJECT CARDS INTERACTION =====
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-10px)';
        card.style.boxShadow = '0 20px 40px rgba(0, 212, 255, 0.2)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0)';
        card.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.3)';
    });
});

// ===== SCROLL TO TOP FUNCTIONALITY =====
// Create scroll to top button
const scrollToTopBtn = document.createElement('button');
scrollToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
scrollToTopBtn.className = 'scroll-to-top';
scrollToTopBtn.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    width: 50px;
    height: 50px;
    background: var(--primary-color);
    color: white;
    border: none;
    border-radius: 50%;
    cursor: pointer;
    font-size: 1.2rem;
    box-shadow: 0 4px 12px rgba(0, 212, 255, 0.3);
    z-index: 1000;
    opacity: 0;
    visibility: hidden;
    transition: all 0.3s ease;
`;

document.body.appendChild(scrollToTopBtn);

// Show/hide scroll to top button
window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollToTopBtn.style.opacity = '1';
        scrollToTopBtn.style.visibility = 'visible';
    } else {
        scrollToTopBtn.style.opacity = '0';
        scrollToTopBtn.style.visibility = 'hidden';
    }
});

// Scroll to top functionality
scrollToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ===== PARALLAX EFFECT FOR HERO SECTION =====
// Removed parallax effect as requested

// ===== LOADING ANIMATION =====
window.addEventListener('load', () => {
    // Add loaded class to body for any loading animations
    document.body.classList.add('loaded');
    
    // Animate hero elements on load
    const heroElements = document.querySelectorAll('.hero-title, .typewriter-container, .hero-description, .hero-buttons');
    heroElements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'all 0.6s ease';
        
        setTimeout(() => {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, index * 200);
    });
});

// ===== KEYBOARD NAVIGATION =====
document.addEventListener('keydown', (e) => {
    // Tab navigation for accessibility
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-navigation');
    }
});

// Remove keyboard navigation class on mouse use
document.addEventListener('mousedown', () => {
    document.body.classList.remove('keyboard-navigation');
});

// ===== PERFORMANCE OPTIMIZATION =====
// Throttle scroll events for better performance
function throttle(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}





// ===== FUTURISTIC FLOATING PARTICLES =====
function createFloatingParticles() {
    const particleContainer = document.createElement('div');
    particleContainer.className = 'particles-container';
    particleContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: -1;
        overflow: hidden;
    `;
    
    document.body.appendChild(particleContainer);
    
    // Create particles
    for (let i = 0; i < 50; i++) {
        createParticle(particleContainer);
    }
}

function createParticle(container) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    
    const colors = ['#00ffff', '#ff0080', '#8b5cf6', '#39ff14', '#00bfff'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    
    const size = Math.random() * 4 + 1;
    const startX = Math.random() * window.innerWidth;
    const startY = Math.random() * window.innerHeight;
    const duration = Math.random() * 20 + 10;
    const delay = Math.random() * 5;
    
    particle.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        background: ${randomColor};
        border-radius: 50%;
        left: ${startX}px;
        top: ${startY}px;
        box-shadow: 0 0 10px ${randomColor};
        animation: float ${duration}s linear infinite;
        animation-delay: ${delay}s;
        opacity: 0.6;
    `;
    
    container.appendChild(particle);
}

// Add floating animation keyframes
const style = document.createElement('style');
style.textContent = `
    @keyframes float {
        0% {
            transform: translateY(100vh) translateX(0) rotate(0deg);
            opacity: 0;
        }
        10% {
            opacity: 0.6;
        }
        90% {
            opacity: 0.6;
        }
        100% {
            transform: translateY(-100px) translateX(${Math.random() * 200 - 100}px) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Initialize particles when page loads
document.addEventListener('DOMContentLoaded', () => {
    createFloatingParticles();
});

// ===== CONSOLE WELCOME MESSAGE =====
console.log(`
🚀 Welcome to Muralikrishna's Futuristic Portfolio!
👨‍💻 .NET Developer | Full Stack Developer
📍 Kerala, India
💼 Available for exciting opportunities!

Built with ❤️ using HTML, CSS, and JavaScript
🎨 Now featuring futuristic neon theme!
`);

// ===== ERROR HANDLING =====
window.addEventListener('error', (e) => {
    console.error('Portfolio Error:', e.error);
    // In production, you might want to send errors to a logging service
});

// ===== SERVICE WORKER REGISTRATION (for PWA features) =====
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Service worker would be registered here for PWA functionality
        console.log('Service Worker support detected');
    });
}
