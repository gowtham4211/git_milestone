

document.addEventListener('DOMContentLoaded', function() {

    const menuToggle = document.getElementById('menu-toggle');
    const mainNav = document.getElementById('main-nav');

    if (menuToggle && mainNav) {
        menuToggle.addEventListener('click', function() {
            
            mainNav.classList.toggle('active');
            
           
            menuToggle.textContent = mainNav.classList.contains('active') ? 'Close' : 'Menu';
        });
    }

    
    const recentPostsData = [
        { title: "Hidden Gems: St. Mary's Island", url: "#post-1" },
        { title: "A Day in Kudla's Spice Markets", url: "#post-2" },
        { title: "Guide Profile: Meet Guide Ramesh", url: "#guide-ramesh" }
    ];

    const recentPostsList = document.getElementById('recent-posts-list');
    
    if (recentPostsList) {
        recentPostsList.innerHTML = ''; 
        
        recentPostsData.forEach(post => {
            const listItem = document.createElement('li');
            listItem.innerHTML = `<a href="${post.url}">${post.title}</a>`;
            recentPostsList.appendChild(listItem);
        });
        console.log("Recent posts dynamically loaded using JS.");
    }
    
    
    const newsletterForm = document.getElementById('newsletter-form');

    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(event) {
            event.preventDefault(); 
            
            const emailInput = document.getElementById('email-input').value.trim();
            
            if (emailInput && emailInput.includes('@')) {
                
                alert(`Subscribed successfully! We'll send updates to ${emailInput}.`);
                newsletterForm.reset();
            } else {
                alert('Please enter a valid email address.');
            }
        });
    }
});