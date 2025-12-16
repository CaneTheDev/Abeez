// Policy Modal Functionality
document.addEventListener('DOMContentLoaded', function() {
    const privacyModal = document.getElementById('privacy-modal');
    const termsModal = document.getElementById('terms-modal');
    const privacyLink = document.getElementById('privacy-policy-link');
    const termsLink = document.getElementById('terms-of-use-link');
    
    // Get all close buttons
    const closeButtons = document.querySelectorAll('.policy-close');
    
    // Open Privacy Policy Modal
    if (privacyLink) {
        privacyLink.addEventListener('click', function(e) {
            e.preventDefault();
            privacyModal.classList.add('active');
            document.body.style.overflow = 'hidden'; // Prevent background scrolling
        });
    }
    
    // Open Terms of Use Modal
    if (termsLink) {
        termsLink.addEventListener('click', function(e) {
            e.preventDefault();
            termsModal.classList.add('active');
            document.body.style.overflow = 'hidden'; // Prevent background scrolling
        });
    }
    
    // Close modals when clicking close button
    closeButtons.forEach(button => {
        button.addEventListener('click', function() {
            privacyModal.classList.remove('active');
            termsModal.classList.remove('active');
            document.body.style.overflow = ''; // Restore scrolling
        });
    });
    
    // Close modals when clicking outside the modal content
    window.addEventListener('click', function(e) {
        if (e.target === privacyModal) {
            privacyModal.classList.remove('active');
            document.body.style.overflow = '';
        }
        if (e.target === termsModal) {
            termsModal.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
    
    // Close modals with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            privacyModal.classList.remove('active');
            termsModal.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
});
