// --- Mobile Menu Toggle ---
const menuBtn = document.querySelector('.mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');

menuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    
    // Toggle icon between hamburger and close
    const icon = menuBtn.querySelector('i');
    if (navLinks.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
});

// --- Close mobile menu when a link is clicked ---
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        const icon = menuBtn.querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    });
});

// --- Newsletter Handling (Prevent default form submission) ---
const form = document.getElementById('subscribeForm');
form.addEventListener('submit', (e) => {
    e.preventDefault();
    const emailInput = form.querySelector('input');
    
    // Simulate an API call or success state
    if(emailInput.value) {
        showToast(`Success! ${emailInput.value} has been subscribed.`);
        emailInput.value = ''; // Clear input
    }
});

// --- Toast Notification Logic ---
function showToast(message) {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.className = "show";
    
    // Hide after 3 seconds
    setTimeout(function(){ 
        toast.className = toast.className.replace("show", ""); 
    }, 3000);
} 
const searchInput = document.getElementById('scholarshipSearch');
const cards = document.querySelectorAll('.card');

searchInput.addEventListener('keyup', () => {
    const query = searchInput.value.toLowerCase();
    cards.forEach(card => {
        const content = card.innerText.toLowerCase();
        card.style.display = content.includes(query) ? "block" : "none";
    });
}); 
let visibleCount = 0;
cards.forEach(card => {
    if (card.innerText.toLowerCase().includes(query)) {
        card.style.display = "flex";
        visibleCount++;
    } else {
        card.style.display = "none";
    }
});
document.getElementById('noResults').style.display = visibleCount === 0 ? "block" : "none";