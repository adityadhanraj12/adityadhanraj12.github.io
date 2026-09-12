/* ==========================================================================
   Aditya Dhanraj's Portfolio - Interactive Logic Script
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Menu Toggle
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close menu on clicking a link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    // 2. Sticky Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 3. Typewriter Animation Effect
    const typedTextSpan = document.querySelector('.typed-text');
    const roles = ['Software Engineer', 'Full-Stack Developer', 'MERN & Laravel Specialist', 'Problem Solver'];
    const typingDelay = 100;
    const erasingDelay = 50;
    const newWordDelay = 2000;
    let roleIndex = 0;
    let charIndex = 0;

    function type() {
        if (typedTextSpan) {
            if (charIndex < roles[roleIndex].length) {
                typedTextSpan.textContent += roles[roleIndex].charAt(charIndex);
                charIndex++;
                setTimeout(type, typingDelay);
            } else {
                setTimeout(erase, newWordDelay);
            }
        }
    }

    function erase() {
        if (typedTextSpan) {
            if (charIndex > 0) {
                typedTextSpan.textContent = roles[roleIndex].substring(0, charIndex - 1);
                charIndex--;
                setTimeout(erase, erasingDelay);
            } else {
                roleIndex = (roleIndex + 1) % roles.length;
                setTimeout(type, typingDelay + 300);
            }
        }
    }

    // Start Typewriter
    if (roles.length) setTimeout(type, 1000);

    // 4. Scroll Spy (Highlight active navigation link)
    const sections = document.querySelectorAll('section');
    window.addEventListener('scroll', () => {
        let currentSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    });

    // 5. Interactive Project Modals Content
    const projectDetailsMap = {
        talksy: {
            title: 'Talksy - Real-Time Chat Platform',
            tag: 'MERN Stack & WebSocket Protocol',
            desc: 'An enterprise-grade, real-time messaging application built on the MERN stack with Socket.io. Engineered to deliver sub-50ms communication with modern glassmorphic aesthetics, resolving raw image payload bloat, mobile viewport displacement, and cross-site authentication drops in privacy browsers.',
            tech: ['React 18', 'Node.js', 'Express.js', 'MongoDB Atlas', 'Socket.io', 'JWT (HTTP-Only)', 'Vite', 'Web Audio API'],
            highlights: [
                '<strong>Sub-50ms WebSocket Messaging</strong>: Direct unicast event delivery using Socket.io socket IDs mapped to authenticated user IDs in memory, with live online/offline presence tracking.',
                '<strong>HTML5 Canvas Image Compression</strong>: Zero-dependency in-browser downsampler scaling photos to 800px bounds at 75% quality, slashing payload sizes by ~98% (<100KB) with zero server latency.',
                '<strong>Real-Time Contact Ranking</strong>: Server-side MongoDB aggregation pipeline coupled with reactive client sorting that instantly bubbles active chat partners to the top.',
                '<strong>Synthesized Audio Chimes</strong>: Programmatically generates non-intrusive 587.33Hz (D5) chime notifications in real time via browser Web Audio API without downloading external audio files.',
                '<strong>Enterprise Security & Invariants</strong>: HTTP-only cookie JWT auth, bcrypt password hashing (10 rounds), user blocking/unblocking, and atomic cascading deletion preventing orphaned records.'
            ],
            demo: 'https://talksy-neon-theta.vercel.app/login',
            github: 'https://github.com/adityadhanraj12/Talksy'
        },
        clotheshub: {
            title: 'ClothesHub - Fashion E-Commerce Platform',
            tag: 'E-Commerce & Checkout Engine',
            desc: 'An industry-grade fashion e-commerce storefront engineered with the Laravel 12 framework. The platform provides clients with an interactive, responsive online shopping experience, including dynamic cart controls and shipping zone verification.',
            tech: ['Laravel 12', 'PHP 8.2', 'MySQL', 'Bootstrap 4.6', 'jQuery', 'PostgreSQL'],
            highlights: [
                '<strong>Session-Based Cart syncing</strong>: Merges anonymous session items into authenticated user database records upon user login.',
                '<strong>Exploit Prevention</strong>: Enforces a strict maximum limit of 100 items per product to prevent overflow database checkout exploits.',
                '<strong>Indian Postal Zone Verification</strong>: Validates 6-digit Indian PIN codes based on selected states (e.g. verifying Bihar & Jharkhand pincodes begin with 8, Delhi/Punjab with 1, etc.).',
                '<strong>Cascading Profile Deletion</strong>: Safely deletes user credentials, profiles, addresses, carts, and order details upon request via a confirmation modal.'
            ],
            demo: 'https://clotheshub-cl0e.onrender.com/',
            github: 'https://github.com/adityadhanraj12/Clotheshub'
        },
        codearena: {
            title: 'CodeArena - CS & IT Quiz Platform',
            tag: 'Interactive MCQ Engine',
            desc: 'A full-featured educational examination platform built using Laravel 12, TailwindCSS v4, and SQLite/MySQL. It enables users to browse quiz categories, test their technical knowledge, and automatically download custom PDF certificates.',
            tech: ['Laravel 12', 'PHP 8.2', 'MySQL', 'TailwindCSS v4', 'Bootstrap'],
            highlights: [
                '<strong>1,300+ CS Questions</strong>: Organized dynamically into 16 core computer science and engineering categories.',
                '<strong>Sequential MCQ Engine</strong>: Manages quiz attempts via a custom session-based router, preventing duplicate answers and logging scores instantly.',
                '<strong>Email Verifications & Recovery</strong>: Custom encryption algorithms generate encrypted verification links sent to user mailboxes via Laravel Mail.',
                '<strong>On-the-fly PDF Certificates</strong>: Dynamically generates and streams customized completion certificates upon successful quiz completion using Spatie Browsershot.'
            ],
            demo: 'https://codearena-oo1b.onrender.com/',
            github: 'https://github.com/adityadhanraj12/CodeArena'
        }
    };

    const modalOverlay = document.getElementById('projectModal');
    const modalContent = document.getElementById('modalContent');
    const modalClose = document.getElementById('modalClose');
    const triggers = document.querySelectorAll('.modal-trigger');

    if (modalOverlay && modalContent && modalClose) {
        triggers.forEach(trigger => {
            trigger.addEventListener('click', () => {
                const projectKey = trigger.getAttribute('data-project');
                const project = projectDetailsMap[projectKey];
                
                if (project) {
                    // Populate modal contents
                    let techTags = project.tech.map(t => `<span>${t}</span>`).join(' ');
                    let highlightList = project.highlights.map(h => `<li>${h}</li>`).join('');
                    
                    modalContent.innerHTML = `
                        <span class="modal-project-tag">${project.tag}</span>
                        <h2 class="modal-project-title">${project.title}</h2>
                        <p>${project.desc}</p>
                        
                        <h4 class="modal-subtitle">Project Highlights & Logic</h4>
                        <ul class="modal-list">
                            ${highlightList}
                        </ul>
                        
                        <h4 class="modal-subtitle">Technologies Used</h4>
                        <div class="tech-stack-tags">
                            ${techTags}
                        </div>
                        
                        <div class="modal-actions">
                            <a href="${project.demo}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">Visit Live Site</a>
                            ${project.github ? `<a href="${project.github}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">GitHub Repo</a>` : ''}
                            <button class="btn btn-secondary" onclick="document.getElementById('projectModal').classList.remove('active')">Close</button>
                        </div>
                    `;
                    
                    // Show modal
                    modalOverlay.classList.add('active');
                }
            });
        });

        // Close modal on click of close button
        modalClose.addEventListener('click', () => {
            modalOverlay.classList.remove('active');
        });

        // Close modal on clicking outside the card
        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) {
                modalOverlay.classList.remove('active');
            }
        });
    }


});
