/* =========================
       LOGIN CHECK
    ========================= */
    if(localStorage.getItem("isLoggedIn") !== "true"){
        window.location.href = "index.html";
    }

    /* =========================
       GET DATA FROM LOCAL STORAGE
    ========================= */
    const clients = JSON.parse(localStorage.getItem("clients")) || [];
    const projects = JSON.parse(localStorage.getItem("projects")) || [];

    /* =========================
       TOTAL CLIENTS
    ========================= */
    document.getElementById("totalClients").textContent = clients.length;

    /* =========================
       TOTAL PROJECTS
    ========================= */
    document.getElementById("totalProjects").textContent = projects.length;

    /* =========================
       PENDING PROJECTS
    ========================= */
    const pendingProjects = projects.filter(project =>
        project.status === "Pending"
    ).length;

    document.getElementById("pendingProjects").textContent = pendingProjects;

    /* =========================
       TOTAL EARNINGS
    ========================= */
    let totalEarnings = 0;

    projects.forEach(project => {
        totalEarnings += Number(project.amount) || 0;
    });

    document.getElementById("totalEarnings").textContent =
        "₹" + totalEarnings.toLocaleString("en-IN");

    /* =========================
       LOGOUT FUNCTION
    ========================= */
    function logout(){
        localStorage.removeItem("isLoggedIn");
        window.location.href = "index.html";
    }
