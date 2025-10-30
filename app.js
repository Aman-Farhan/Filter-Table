function filterTable(category, clickedButton) {
    let table = document.getElementById("myTable");
    let allRows = table.querySelectorAll("tbody tr");
    table.style.display = "table";
    allRows.forEach(function (row) {
        if (category === "all" || row.classList.contains(category)) {
            row.style.display = "";
        } else {
            row.style.display = "none";
        }
    });
    document.getElementById("searchBox").value = "";
    let buttons = document.querySelectorAll(".btn");
    buttons.forEach(btn => btn.classList.remove("active"));
    clickedButton.classList.add("active");
}

function searchFilter() {
    let input = document.getElementById("searchBox");
    let text = input.value.toLowerCase();
    let table = document.getElementById("myTable");
    let rows = table.querySelectorAll("tbody tr");
    if (text.trim() === "") {
        table.style.display = "none";
        return;
    }
    table.style.display = "table";

    rows.forEach(function (row) {
        let name = row.cells[0].textContent.toLowerCase();
        if (name.includes(text)) {
            row.style.display = "";
        } else {
            row.style.display = "none";
        }
    });
}