document.addEventListener("DOMContentLoaded", () => {

    // --- Custom Premium Cursor ---
    const cursor = document.getElementById('custom-cursor');
    const magneticElements = document.querySelectorAll('.magnetic');
    
    // Update cursor position
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });

    // Expand cursor on interactive elements
    const iteractables = document.querySelectorAll('a, button');
    iteractables.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.classList.add('hovering');
        });
        el.addEventListener('mouseleave', () => {
            cursor.classList.remove('hovering');
        });
    });

    // --- Magnetic Hover Effects ---
    // Make elements move slightly towards the cursor to create a sticky/magnetic feel
    magneticElements.forEach(el => {
        el.addEventListener('mousemove', (e) => {
            const rect = el.getBoundingClientRect();
            // Calculate distance from center of the element
            const x = (e.clientX - rect.left) - (rect.width / 2);
            const y = (e.clientY - rect.top) - (rect.height / 2);
            
            // magnetic pull strength (lower is stronger)
            const strength = 0.25; 
            el.style.transform = `translate(${x * strength}px, ${y * strength}px)`;
            el.style.transition = 'none'; // remove transition for smooth follow
        });

        el.addEventListener('mouseleave', () => {
            el.style.transform = `translate(0px, 0px)`;
            el.style.transition = 'transform 0.4s cubic-bezier(0.2, 0.8, 0.2, 1)'; // smooth reset
        });
    });

    // --- 3D Tilt Effect on Cards/Images ---
    const tiltBoxes = document.querySelectorAll('.tilt-box');
    
    tiltBoxes.forEach(box => {
        box.addEventListener('mousemove', (e) => {
            const rect = box.getBoundingClientRect();
            const x = e.clientX - rect.left; 
            const y = e.clientY - rect.top; 
            
            // Calculate tilt from center (-1 to 1)
            const centerX = (x - rect.width / 2) / (rect.width / 2);
            const centerY = (y - rect.height / 2) / (rect.height / 2);
            
            // Max rotation degrees
            const maxRotate = 5; 
            const rotateX = centerY * -maxRotate;
            const rotateY = centerX * maxRotate;  
            
            box.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
            box.style.transition = `transform 0.05s linear`;
        });
        
        box.addEventListener('mouseleave', () => {
            box.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
            box.style.transition = `transform 0.5s cubic-bezier(0.2, 0.8, 0.2, 1)`;
        });
    });

    // --- High-End Scroll Reveals ---
    const reveals = document.querySelectorAll('.reveal');
    
    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                // Stop observing once revealed if you only want it to happen once
                // observer.unobserve(entry.target); 
            } else {
                // Optional: remove class to animate again on scroll up
                entry.target.classList.remove('is-visible');
            }
        });
    }, revealOptions);

    reveals.forEach(reveal => {
        revealObserver.observe(reveal);
    });

    // Remove cursor entirely from mobile
    if (window.innerWidth <= 768) {
        cursor.style.display = 'none';
        document.body.style.cursor = 'auto';
        document.querySelectorAll('*').forEach(el => el.style.cursor = 'auto');
    }
});
