// =========================
// LOGIN CHECK
// =========================
if (localStorage.getItem("isLoggedIn") !== "true") {
    window.location.href = "index.html";
}

// =========================
// ELEMENTS
// =========================
const form = document.getElementById("projectForm");
const projectList = document.getElementById("projectList");
const searchProject = document.getElementById("searchProject");

const projectTitle = document.getElementById("projectTitle");
const clientName = document.getElementById("clientName");
const videoTiming = document.getElementById("videoTiming");
const orderDate = document.getElementById("orderDate");
const deliveryDate = document.getElementById("deliveryDate");
const projectAmount = document.getElementById("projectAmount");
const projectStatus = document.getElementById("projectStatus");
const projectSubmitBtn = document.getElementById("projectSubmitBtn");

// =========================
// DATA
// =========================
let projects = JSON.parse(localStorage.getItem("projects")) || [];
let editProjectId = null;

// =========================
// DISPLAY PROJECTS
// =========================
function displayProjects(searchText = "") {

    projectList.innerHTML = "";

    const filteredProjects = projects.filter(project =>
        project.title.toLowerCase().includes(searchText.toLowerCase()) ||
        project.client.toLowerCase().includes(searchText.toLowerCase())
    );

    if (filteredProjects.length === 0) {
        projectList.innerHTML = `
            <p>No matching projects found.</p>
        `;
        return;
    }

    filteredProjects.forEach(project => {

        projectList.innerHTML += `
            <div class="project-card">

                <h3>${project.title}</h3>

                <p>👤 Client: ${project.client}</p>

                <p>⏱ Timing: ${project.videoTiming}</p>

                <p>📅 Order: ${project.orderDate}</p>

                <p>🚚 Delivery: ${project.deliveryDate}</p>

                <p>💰 Amount: ₹${project.amount}</p>

                <p>📌 Status: ${project.status}</p>

                <div class="project-actions">

                    <button onclick="editProject(${project.id})"
                            class="add-btn">
                        ✏️ Edit
                    </button>

                    <button onclick="deleteProject(${project.id})"
                            class="delete-btn">
                        🗑️ Delete
                    </button>

                </div>

            </div>
        `;
    });
}

// =========================
// ADD / UPDATE PROJECT
// =========================
form.addEventListener("submit", function (e) {

    e.preventDefault();

    const title = projectTitle.value.trim();
    const client = clientName.value.trim();
    const timing = videoTiming.value.trim();
    const order = orderDate.value;
    const delivery = deliveryDate.value;
    const amount = projectAmount.value;
    const status = projectStatus.value;

    if (
        title === "" ||
        client === "" ||
        timing === "" ||
        order === "" ||
        delivery === "" ||
        amount === "" ||
        status === ""
    ) {
        alert("Please fill all fields.");
        return;
    }

    // UPDATE
    if (editProjectId !== null) {

        projects = projects.map(project => {

            if (project.id === editProjectId) {

                return {
                    ...project,
                    title,
                    client,
                    videoTiming: timing,
                    orderDate: order,
                    deliveryDate: delivery,
                    amount,
                    status
                };
            }

            return project;
        });

        editProjectId = null;
        projectSubmitBtn.textContent = "Add Project";
    }

    // ADD NEW
    else {

        projects.push({
            id: Date.now(),
            title,
            client,
            videoTiming: timing,
            orderDate: order,
            deliveryDate: delivery,
            amount,
            status
        });
    }

    localStorage.setItem(
        "projects",
        JSON.stringify(projects)
    );

    form.reset();

    displayProjects(searchProject.value);
});

// =========================
// EDIT PROJECT
// =========================
function editProject(id) {

    const project = projects.find(project =>
        project.id === id
    );

    if (!project) return;

    projectTitle.value = project.title;
    clientName.value = project.client;
    videoTiming.value = project.videoTiming;
    orderDate.value = project.orderDate;
    deliveryDate.value = project.deliveryDate;
    projectAmount.value = project.amount;
    projectStatus.value = project.status;

    editProjectId = id;

    projectSubmitBtn.textContent = "Update Project";

    projectTitle.focus();
}

// =========================
// DELETE PROJECT
// =========================
function deleteProject(id) {

    if (!confirm("Delete this project?")) {
        return;
    }

    projects = projects.filter(project =>
        project.id !== id
    );

    localStorage.setItem(
        "projects",
        JSON.stringify(projects)
    );

    displayProjects(searchProject.value);
}

// =========================
// SEARCH
// =========================
searchProject.addEventListener("input", function () {

    displayProjects(this.value);

});

// =========================
// DASHBOARD
// =========================
function goDashboard() {

    window.location.href = "dashboard.html";

}

// =========================
// INITIAL LOAD
// =========================
displayProjects();