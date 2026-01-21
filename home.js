 // DOM Elements
        const navLinks = document.querySelectorAll('.nav-links a:not([target="_blank"]), .sidebar-menu a:not([target="_blank"])');
        const mobileToggle = document.getElementById('mobileToggle');
        const navMenu = document.getElementById('navLinks');
        const sidebar = document.getElementById('sidebar');
        const aboutSection = document.getElementById('about-section');
        const homeSection = document.getElementById('home-section');
        
        // Mobile Menu Toggle
        mobileToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            sidebar.classList.toggle('active');
        });
        
        // Navigation Functionality for non-external links
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                
                // Get the target section
                const targetSection = link.getAttribute('data-section');
                
                // Update active navigation
                navLinks.forEach(item => {
                    item.classList.remove('active');
                });
                link.classList.add('active');
                
                // Show the target section
                if (targetSection === 'home') {
                    homeSection.style.display = 'block';
                    aboutSection.classList.remove('active');
                } else if (targetSection === 'about') {
                    homeSection.style.display = 'none';
                    aboutSection.classList.add('active');
                }
                
                // Close mobile menu if open
                if (window.innerWidth <= 900) {
                    navMenu.classList.remove('active');
                    sidebar.classList.remove('active');
                }
            });
        });
        
        // Initialize dashboard
        document.addEventListener('DOMContentLoaded', () => {
            homeSection.style.display = 'block';
            
            // Update stats with random values every 10 seconds (simulating live data)
            setInterval(updateStats, 10000);
        });
        
        // Function to update stats with random values
        function updateStats() {
            const statValues = document.querySelectorAll('.stat-info h3');
            
            statValues.forEach(stat => {
                const currentText = stat.textContent;
                const currentValue = parseInt(currentText.replace(/[^0-9]/g, ''));
                
                // Check if the value is a percentage
                if (currentText.includes('%')) {
                    const change = Math.floor(Math.random() * 4) - 1; // Random change between -1% and +2%
                    const newValue = Math.min(100, Math.max(85, currentValue + change));
                    
                    // Animate the value change
                    animateValue(stat, currentValue, newValue, 1000, '%');
                } else {
                    const change = Math.floor(Math.random() * 20) - 5; // Random change between -5 and +15
                    const newValue = Math.max(0, currentValue + change);
                    
                    // Animate the value change
                    animateValue(stat, currentValue, newValue, 1000);
                }
            });
        }
        
        // Function to animate value changes
        function animateValue(element, start, end, duration, suffix = '') {
            let startTimestamp = null;
            const step = (timestamp) => {
                if (!startTimestamp) startTimestamp = timestamp;
                const progress = Math.min((timestamp - startTimestamp) / duration, 1);
                const value = Math.floor(progress * (end - start) + start);
                
                // Format number with commas if it's a large number
                const formattedValue = value.toLocaleString();
                
                // Update the element text
                element.textContent = formattedValue + suffix;
                
                if (progress < 1) {
                    window.requestAnimationFrame(step);
                }
            };
            window.requestAnimationFrame(step);
        }
        
        // Close mobile menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.navbar') && !e.target.closest('.sidebar') && window.innerWidth <= 900) {
                navMenu.classList.remove('active');
                sidebar.classList.remove('active');
            }
        });