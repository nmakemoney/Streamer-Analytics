// Initialize the dashboard when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    updateLastUpdated();
    addInteractivity();
});

function initializeNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.dashboard-section');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all links and sections
            navLinks.forEach(l => l.classList.remove('active'));
            sections.forEach(s => s.classList.remove('active'));
            
            // Add active class to clicked link
            this.classList.add('active');
            
            // Show corresponding section
            const targetSection = document.querySelector(this.getAttribute('href'));
            if (targetSection) {
                targetSection.classList.add('active');
            }
        });
    });
}

function updateLastUpdated() {
    const now = new Date();
    const options = { 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric', 
        hour: '2-digit', 
        minute: '2-digit',
        hour12: true
    };
    document.getElementById('last-updated').textContent = now.toLocaleDateString('en-US', options);
}

function addInteractivity() {
    // Add hover effects to chart bars
    const chartBars = document.querySelectorAll('.chart-bar');
    chartBars.forEach(bar => {
        bar.addEventListener('mouseenter', function() {
            const title = this.getAttribute('title');
            if (title) {
                showTooltip(this, title);
            }
        });
        
        bar.addEventListener('mouseleave', function() {
            hideTooltip();
        });
    });

    // Add hover effects to revenue segments
    const revenueSegments = document.querySelectorAll('.revenue-segment');
    revenueSegments.forEach(segment => {
        segment.addEventListener('mouseenter', function() {
            const title = this.getAttribute('title');
            if (title) {
                showTooltip(this, title);
            }
        });
        
        segment.addEventListener('mouseleave', function() {
            hideTooltip();
        });
    });

    // Add ripple effect to stat cards
    const statCards = document.querySelectorAll('.stat-card');
    statCards.forEach(card => {
        card.addEventListener('click', function(e) {
            createRipple(e, this);
        });
    });
}

function showTooltip(element, text) {
    const tooltip = document.createElement('div');
    tooltip.className = 'tooltip';
    tooltip.textContent = text;
    tooltip.style.cssText = `
        position: absolute;
        background: rgba(0, 0, 0, 0.8);
        color: white;
        padding: 8px 12px;
        border-radius: 6px;
        font-size: 12px;
        z-index: 1000;
        pointer-events: none;
        white-space: nowrap;
    `;
    
    document.body.appendChild(tooltip);
    
    const rect = element.getBoundingClientRect();
    tooltip.style.left = rect.left + rect.width / 2 - tooltip.offsetWidth / 2 + 'px';
    tooltip.style.top = rect.top - tooltip.offsetHeight - 8 + 'px';
    
    // Store reference for cleanup
    element._tooltip = tooltip;
}

function hideTooltip() {
    const tooltips = document.querySelectorAll('.tooltip');
    tooltips.forEach(tooltip => tooltip.remove());
}

function createRipple(event, element) {
    const circle = document.createElement('span');
    const diameter = Math.max(element.clientWidth, element.clientHeight);
    const radius = diameter / 2;

    circle.style.width = circle.style.height = `${diameter}px`;
    circle.style.left = `${event.clientX - element.offsetLeft - radius}px`;
    circle.style.top = `${event.clientY - element.offsetTop - radius}px`;
    circle.classList.add('ripple');

    const ripple = element.getElementsByClassName('ripple')[0];
    if (ripple) {
        ripple.remove();
    }

    element.appendChild(circle);
}

// Simulate real-time data updates
function simulateDataUpdates() {
    setInterval(() => {
        updateLastUpdated();
        
        // Randomly update viewer count
        const viewerCountElement = document.querySelector('.stat-card:nth-child(2) .stat-number');
        if (viewerCountElement) {
            const currentCount = parseInt(viewerCountElement.textContent.replace(',', ''));
            const change = Math.floor(Math.random() * 100) - 50; // Random change between -50 and +50
            const newCount = Math.max(0, currentCount + change);
            viewerCountElement.textContent = newCount.toLocaleString();
        }

        // Animate chart bars slightly
        const chartBars = document.querySelectorAll('.chart-bar');
        chartBars.forEach(bar => {
            const currentHeight = parseInt(bar.style.height);
            const variation = Math.random() * 10 - 5; // ±5% variation
            const newHeight = Math.max(20, Math.min(100, currentHeight + variation));
            bar.style.height = newHeight + '%';
        });
    }, 30000); // Update every 30 seconds
}

// Utility functions for data formatting
function formatNumber(num) {
    if (num >= 1000000) {
        return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
        return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
}

function formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(amount);
}

function formatPercentage(value) {
    return (value * 100).toFixed(1) + '%';
}

// Add CSS for ripple effect
const style = document.createElement('style');
style.textContent = `
    .ripple {
        position: absolute;
        border-radius: 50%;
        transform: scale(0);
        animation: ripple-animation 0.6s linear;
        background-color: rgba(255, 255, 255, 0.3);
        pointer-events: none;
    }

    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }

    .stat-card {
        position: relative;
        overflow: hidden;
    }
`;
document.head.appendChild(style);

// Start data simulation
simulateDataUpdates();

// Export functions for potential future use
window.StreamerAnalytics = {
    formatNumber,
    formatCurrency,
    formatPercentage,
    updateLastUpdated
};