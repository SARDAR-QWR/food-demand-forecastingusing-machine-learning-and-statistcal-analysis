function loadStudents() {
    fetch("StudentServlet")
        .then(response => response.json())
        .then(data => {
            let table = document.getElementById("studentTable");
            table.innerHTML = "";

            data.forEach(student => {
                table.innerHTML += `
                    <tr>
                        <td>${student.id}</td>
                        <td>${student.name}</td>
                        <td>
                            <button class="delete-btn"
                                onclick="deleteStudent(${student.id})">
                                Delete
                            </button>
                        </td>
                    </tr>`;
            });
        })
        .catch(err => console.error(err));
}

function addStudent() {
    let name = document.getElementById("name").value;

    if (name === "") {
        alert("Please enter student name");
        return;
    }

    fetch("StudentServlet", {
        method: "POST",
        headers: {
            "Content-Type": "application/x-www-form-urlencoded"
        },
        body: "name=" + encodeURIComponent(name)
    })
    .then(() => {
        document.getElementById("name").value = "";
        loadStudents();   // 🔥 IMPORTANT
    });
}

function deleteStudent(id) {
    fetch("StudentServlet?id=" + id, {
        method: "DELETE"
    })
    .then(() => loadStudents());
}

// Load students when page loads
window.onload = loadStudents;
