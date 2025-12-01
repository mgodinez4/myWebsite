function highlightHigh() {
    const tbody = document.getElementById("priority-body");
    const rows = tbody.getElementsByTagName("tr");
    let count = 0;

    for (let i = 0; i < rows.length; i++) {
        const cells = rows[i].getElementsByTagName("td");
        const priority = cells[2].innerText.trim().toLowerCase();
        if (priority === "high") {
            rows[i].classList.add("high");
            count++;
        }
    }
    alert("Highlighted " + count + " High priority item(s).");
}
function toggleVolunteer() {
    const list = document.getElementById("volunteer-list");
    const btn = document.getElementById("toggleBtn");

    if (list.style.display === "none") {
        list.style.display = "";
        btn.innerText = "Hide Volunteer Slots";
    } else {
        list.style.display = "none";
        btn.innerText = "Show Volunteer Slots";
    }
}