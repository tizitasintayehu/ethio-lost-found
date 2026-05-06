(function checkAuth() {
    // Pages that don't require authentication
    const publicPages = ['index.html', 'login.html', 'signup.html'];
    
    // Get current page filename
    const currentPage = window.location.pathname.split('/').pop();
    
    // If it's a public page, allow access
    if(publicPages.includes(currentPage)) {
        return;
    }
    
    // Check if user is logged in
    let currentUser = JSON.parse(localStorage.getItem("currentUser"));
    
    if(!currentUser) {
        // Redirect to login with a message
        alert("Please login first to access this page!");
        window.location.href = "login.html";
    }
})();