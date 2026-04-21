let users = JSON.parse(localStorage.getItem("users")) || [];

function saveUsers() {
    localStorage.setItem("users", JSON.stringify(users));
}

function addUser() {
    let name = document.getElementById("name").value;
    let batch = document.getElementById("batch").value;
    let company = document.getElementById("company").value;
    let linkedin = document.getElementById("linkedin").value;

    if (!name || !batch) {
        alert("Name and Batch required!");
        return;
    }

    let user = { name, batch, company, linkedin };
    users.push(user);
    saveUsers();
    displayUsers(users);
}

function displayUsers(data) {
    let cards = document.getElementById("cards");
    cards.innerHTML = "";

    data.forEach(user => {
        let card = `
        <div class="card">
            <h3>${user.name}</h3>
            <p>Batch: ${user.batch}</p>
            <p>${user.company}</p>
            <a href="${user.linkedin}" target="_blank">LinkedIn</a>
        </div>
        `;
        cards.innerHTML += card;
    });
}

function filterUsers() {
    let batch = document.getElementById("filterBatch").value;
    let filtered = users.filter(u => u.batch === batch);
    displayUsers(filtered);
}

function showAll() {
    displayUsers(users);
}

displayUsers(users);