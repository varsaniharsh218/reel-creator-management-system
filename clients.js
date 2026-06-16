// =========================
// LOGIN CHECK
// =========================
if(localStorage.getItem("isLoggedIn") !== "true"){
    window.location.href = "index.html";
}

// =========================
// ELEMENTS
// =========================
const form = document.getElementById("clientForm");
const clientList = document.getElementById("clientList");
const searchClient = document.getElementById("searchClient");

const clientName = document.getElementById("clientName");
const clientPhone = document.getElementById("clientPhone");
const clientEmail = document.getElementById("clientEmail");

// =========================
// DATA
// =========================
let clients = JSON.parse(localStorage.getItem("clients")) || [];
let editClientId = null;

// =========================
// DISPLAY CLIENTS
// =========================
function displayClients(searchText = ""){

    clientList.innerHTML = "";

    const filteredClients = clients.filter(client =>
        client.name.toLowerCase().includes(searchText.toLowerCase())
    );

    if(filteredClients.length === 0){
        clientList.innerHTML = `
            <p>No matching clients found.</p>
        `;
        return;
    }

    filteredClients.forEach((client) => {

        clientList.innerHTML += `
            <div class="client-card">

                <h3>${client.name}</h3>

                <p>📞 ${client.phone}</p>

                <p>📧 ${client.email}</p>

                <div class="client-actions">

                    <button onclick="editClient(${client.id})"
                            class="add-btn">
                        ✏️ Edit
                    </button>

                    <button onclick="deleteClient(${client.id})"
                            class="delete-btn">
                        🗑️ Delete
                    </button>

                </div>

            </div>
        `;
    });
}

// =========================
// ADD / UPDATE CLIENT
// =========================
form.addEventListener("submit", function(e){

    e.preventDefault();

    const name = clientName.value.trim();
    const phone = clientPhone.value.trim();
    const email = clientEmail.value.trim();

    if(name === "" || phone === "" || email === ""){
        return;
    }

    // UPDATE CLIENT
    if(editClientId !== null){

        clients = clients.map(client => {

            if(client.id === editClientId){

                return {
                    ...client,
                    name,
                    phone,
                    email
                };
            }

            return client;
        });

        editClientId = null;

        form.querySelector("button").textContent =
            "Add Client";
    }

    // ADD NEW CLIENT
    else{

        const client = {
            id: Date.now(),
            name,
            phone,
            email
        };

        clients.push(client);
    }

    localStorage.setItem(
        "clients",
        JSON.stringify(clients)
    );

    form.reset();

    displayClients(searchClient.value);
});

// =========================
// EDIT CLIENT
// =========================
function editClient(id){

    const client = clients.find(client =>
        client.id === id
    );

    if(!client) return;

    clientName.value = client.name;
    clientPhone.value = client.phone;
    clientEmail.value = client.email;

    editClientId = id;

    form.querySelector("button").textContent =
        "Update Client";

    clientName.focus();
}

// =========================
// DELETE CLIENT
// =========================
function deleteClient(id){

    const confirmDelete = confirm(
        "Are you sure you want to delete this client?"
    );

    if(!confirmDelete){
        return;
    }

    clients = clients.filter(client =>
        client.id !== id
    );

    localStorage.setItem(
        "clients",
        JSON.stringify(clients)
    );

    displayClients(searchClient.value);
}

// =========================
// SEARCH CLIENT
// =========================
searchClient.addEventListener("input", function(){

    displayClients(this.value);

});

// =========================
// DASHBOARD
// =========================
function goDashboard(){

    window.location.href = "dashboard.html";

}

// =========================
// INITIAL LOAD
// =========================
displayClients();