// Campaign Data
let campaignData = {
    goal: 50000,
    raised: 0,
    backers: 0
};

// Sample backers data for realistic demo
const sampleBackers = [
    { name: "John D.", amount: 50, initials: "JD", time: "2 min ago" },
    { name: "Sarah M.", amount: 25, initials: "SM", time: "5 min ago" },
    { name: "Mike R.", amount: 100, initials: "MR", time: "12 min ago" },
    { name: "Emily K.", amount: 10, initials: "EK", time: "18 min ago" },
    { name: "David L.", amount: 25, initials: "DL", time: "23 min ago" }
];

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    // Load campaign data from localStorage if available
    loadCampaignData();

    // Setup event listeners
    setupAmountButtons();
    setupRewardButtons();
    setupContributeButton();
    setupSocialShare();
    setupModal();
    setupVideoPlaceholder();

    // Update display
    updateCampaignStats();
    displayRecentBackers();

    // Add some initial demo data if starting fresh
    if (campaignData.raised === 0) {
        addDemoContributions();
    }
});

// Load campaign data from localStorage
function loadCampaignData() {
    const saved = localStorage.getItem('campaignData');
    if (saved) {
        campaignData = JSON.parse(saved);
    }
}

// Save campaign data to localStorage
function saveCampaignData() {
    localStorage.setItem('campaignData', JSON.stringify(campaignData));
}

// Add demo contributions for realistic display
function addDemoContributions() {
    campaignData.raised = 12750;
    campaignData.backers = 284;
    saveCampaignData();
    updateCampaignStats();
}

// Update campaign statistics display
function updateCampaignStats() {
    const raisedElement = document.getElementById('raised-amount');
    const backersElement = document.getElementById('backers-count');
    const progressFill = document.getElementById('progress-fill');
    const percentageElement = document.getElementById('percentage');

    const percentage = Math.min((campaignData.raised / campaignData.goal) * 100, 100);

    // Animate numbers
    animateNumber(raisedElement, campaignData.raised, '$', 0);
    animateNumber(backersElement, campaignData.backers, '', 0);

    // Update progress bar
    setTimeout(() => {
        progressFill.style.width = percentage + '%';
        percentageElement.textContent = percentage.toFixed(1) + '%';
    }, 100);
}

// Animate number counting up
function animateNumber(element, target, prefix = '', suffix = '') {
    const duration = 1000;
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }

        const displayValue = Math.floor(current);
        if (prefix === '$') {
            element.textContent = prefix + displayValue.toLocaleString();
        } else {
            element.textContent = displayValue.toLocaleString() + suffix;
        }
    }, 16);
}

// Setup amount button selection
function setupAmountButtons() {
    const amountButtons = document.querySelectorAll('.amount-btn');
    const customInput = document.getElementById('amount');

    amountButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            amountButtons.forEach(btn => btn.classList.remove('active'));

            // Add active class to clicked button
            this.classList.add('active');

            // Set the custom input value
            const amount = this.getAttribute('data-amount');
            customInput.value = amount;
        });
    });

    // Clear button selection when typing custom amount
    customInput.addEventListener('input', function() {
        if (this.value) {
            amountButtons.forEach(btn => btn.classList.remove('active'));
        }
    });
}

// Setup reward tier selection
function setupRewardButtons() {
    const rewardButtons = document.querySelectorAll('.btn-reward');
    const customInput = document.getElementById('amount');

    rewardButtons.forEach(button => {
        button.addEventListener('click', function() {
            const tier = this.closest('.reward-tier');
            const amount = tier.getAttribute('data-amount');

            // Set the amount
            customInput.value = amount;

            // Update quick amount buttons
            const amountButtons = document.querySelectorAll('.amount-btn');
            amountButtons.forEach(btn => {
                if (btn.getAttribute('data-amount') === amount) {
                    btn.classList.add('active');
                } else {
                    btn.classList.remove('active');
                }
            });

            // Scroll to contribute section
            document.getElementById('contribute').scrollIntoView({
                behavior: 'smooth',
                block: 'center'
            });

            // Highlight the input briefly
            const inputGroup = customInput.closest('.amount-input-group');
            inputGroup.style.borderColor = 'var(--primary-color)';
            setTimeout(() => {
                inputGroup.style.borderColor = '';
            }, 2000);
        });
    });
}

// Setup contribute button
function setupContributeButton() {
    const contributeBtn = document.getElementById('contribute-btn');
    const amountInput = document.getElementById('amount');

    contributeBtn.addEventListener('click', function() {
        const amount = parseFloat(amountInput.value);

        if (!amount || amount < 1) {
            alert('Please enter a valid amount ($1 minimum)');
            amountInput.focus();
            return;
        }

        // Add contribution to campaign
        campaignData.raised += amount;
        campaignData.backers += 1;
        saveCampaignData();

        // Update display
        updateCampaignStats();

        // Add to recent backers
        addRecentBacker(amount);

        // Show success modal
        showModal();

        // Reset form
        amountInput.value = '';
        document.querySelectorAll('.amount-btn').forEach(btn => {
            btn.classList.remove('active');
        });

        // Confetti effect (simple version)
        createConfetti();
    });
}

// Display recent backers
function displayRecentBackers() {
    const backersList = document.getElementById('recent-backers');
    backersList.innerHTML = '';

    sampleBackers.forEach(backer => {
        const backerElement = createBackerElement(backer);
        backersList.appendChild(backerElement);
    });
}

// Create backer element
function createBackerElement(backer) {
    const div = document.createElement('div');
    div.className = 'backer-item';
    div.style.animation = 'fadeIn 0.5s ease-out';

    div.innerHTML = `
        <div class="backer-avatar">${backer.initials}</div>
        <div class="backer-info">
            <div class="backer-name">${backer.name}</div>
            <div class="backer-amount">backed $${backer.amount}</div>
        </div>
        <div class="backer-time">${backer.time}</div>
    `;

    return div;
}

// Add new backer to recent list
function addRecentBacker(amount) {
    const names = ["Alex P.", "Jordan T.", "Casey W.", "Morgan S.", "Riley B.", "Taylor C."];
    const randomName = names[Math.floor(Math.random() * names.length)];
    const initials = randomName.split(' ').map(n => n[0]).join('');

    const newBacker = {
        name: randomName,
        amount: amount,
        initials: initials,
        time: "Just now"
    };

    const backersList = document.getElementById('recent-backers');
    const backerElement = createBackerElement(newBacker);

    // Add to top of list
    backersList.insertBefore(backerElement, backersList.firstChild);

    // Keep only last 5 backers
    if (backersList.children.length > 5) {
        backersList.removeChild(backersList.lastChild);
    }
}

// Setup social share buttons
function setupSocialShare() {
    const shareButtons = document.querySelectorAll('.social-btn');
    const copyBtn = document.getElementById('copy-btn');
    const shareLink = document.getElementById('share-link');

    shareButtons.forEach(button => {
        button.addEventListener('click', function() {
            const platform = this.classList[1]; // tiktok, twitter, facebook, instagram
            const campaignUrl = window.location.href;
            const text = "Check out this amazing crowdfunding campaign!";

            let shareUrl = '';
            switch(platform) {
                case 'tiktok':
                    alert('Share this campaign on TikTok by creating a video and adding the link in your bio!');
                    break;
                case 'twitter':
                    shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(campaignUrl)}`;
                    window.open(shareUrl, '_blank');
                    break;
                case 'facebook':
                    shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(campaignUrl)}`;
                    window.open(shareUrl, '_blank');
                    break;
                case 'instagram':
                    alert('Share this campaign on Instagram Stories with a link sticker!');
                    break;
            }
        });
    });

    // Copy link functionality
    copyBtn.addEventListener('click', function() {
        shareLink.select();
        shareLink.setSelectionRange(0, 99999); // For mobile devices

        navigator.clipboard.writeText(shareLink.value).then(() => {
            const originalHTML = copyBtn.innerHTML;
            copyBtn.innerHTML = '<i class="fas fa-check"></i>';
            copyBtn.style.background = 'var(--success-color)';

            setTimeout(() => {
                copyBtn.innerHTML = originalHTML;
                copyBtn.style.background = '';
            }, 2000);
        });
    });
}

// Setup modal
function setupModal() {
    const modal = document.getElementById('success-modal');
    const closeBtn = modal.querySelector('.modal-close');
    const closeModalBtn = document.getElementById('modal-close-btn');

    closeBtn.addEventListener('click', () => hideModal());
    closeModalBtn.addEventListener('click', () => hideModal());

    // Close modal when clicking outside
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            hideModal();
        }
    });
}

// Show success modal
function showModal() {
    const modal = document.getElementById('success-modal');
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Hide modal
function hideModal() {
    const modal = document.getElementById('success-modal');
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

// Setup video placeholder
function setupVideoPlaceholder() {
    const videoPlaceholder = document.querySelector('.video-placeholder');

    videoPlaceholder.addEventListener('click', function() {
        // In a real implementation, this would open a video modal or player
        alert('Campaign video would play here! You can integrate with YouTube, Vimeo, or TikTok embed.');
    });
}

// Create confetti effect
function createConfetti() {
    const colors = ['#ff0050', '#00f2ea', '#ff6b6b', '#00ff88'];
    const confettiCount = 50;

    for (let i = 0; i < confettiCount; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.style.position = 'fixed';
            confetti.style.width = '10px';
            confetti.style.height = '10px';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.left = Math.random() * window.innerWidth + 'px';
            confetti.style.top = '-10px';
            confetti.style.borderRadius = '50%';
            confetti.style.pointerEvents = 'none';
            confetti.style.zIndex = '9999';
            confetti.style.opacity = '1';
            confetti.style.transition = 'all 2s ease-out';

            document.body.appendChild(confetti);

            setTimeout(() => {
                confetti.style.top = window.innerHeight + 'px';
                confetti.style.left = (parseFloat(confetti.style.left) + (Math.random() - 0.5) * 200) + 'px';
                confetti.style.opacity = '0';
            }, 10);

            setTimeout(() => {
                document.body.removeChild(confetti);
            }, 2000);
        }, i * 30);
    }
}

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add scroll animations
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

// Observe all section cards
document.querySelectorAll('.section-card, .stat-card, .reward-tier').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'all 0.6s ease-out';
    observer.observe(el);
});

// Update navbar on scroll
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
        navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.5)';
    } else {
        navbar.style.boxShadow = 'none';
    }

    lastScroll = currentScroll;
});

// Log to console for debugging
console.log('Crowdfunding Campaign Website Loaded');
console.log('Current Campaign Status:', campaignData);
