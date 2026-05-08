console.log("Sidebar JS Loaded");

// Optional toggle (if you add button later)
function toggleSidebar() {
    let sidebar = document.querySelector(".sidebar");

    if (sidebar.style.display === "none") {
        sidebar.style.display = "block";
    } else {
        sidebar.style.display = "none";
    }
}