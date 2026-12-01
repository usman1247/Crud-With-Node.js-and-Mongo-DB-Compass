const form = document.getElementById("studentForm");


// Load students when page opens
loadStudents();


// CREATE + UPDATE STUDENT
form.addEventListener("submit", async (e) => {

    e.preventDefault();

    const student = {
        name: document.getElementById("name").value,
        age: document.getElementById("age").value,
        department: document.getElementById("department").value,
        email: document.getElementById("email").value
    };


    const id = form.dataset.id;


    // UPDATE
    if (id) {

        const response = await fetch(`/students/${id}`, {

            method: "PUT",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(student)

        });


        const data = await response.json();

        console.log(data);

        alert("Student Updated Successfully!");

        delete form.dataset.id;

        document.querySelector("button[type='submit']").textContent = "Add Student";


    }

    // CREATE
    else {

        const response = await fetch("/students", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(student)

        });


        const data = await response.json();

        console.log(data);

        alert("Student Added Successfully!");

    }


    form.reset();

    loadStudents();

});



// READ STUDENTS
async function loadStudents() {


    const response = await fetch("/students");

    const students = await response.json();


    const table = document.getElementById("studentTable");


    table.innerHTML = "";


    students.forEach(student => {


        table.innerHTML += `

        <tr>

            <td>${student.name}</td>

            <td>${student.age}</td>

            <td>${student.department}</td>

            <td>${student.email}</td>


            <td>

                <button onclick="editStudent(
                '${student._id}',
                '${student.name}',
                '${student.age}',
                '${student.department}',
                '${student.email}'
                )">
                    Edit
                    </button>
            <button onclick="deleteStudent('${student._id}')">
    Delete
</button>

            </td>

        </tr>

        `;

    });

}



// EDIT STUDENT
function editStudent(id, name, age, department, email) {


    document.getElementById("name").value = name;

    document.getElementById("age").value = age;

    document.getElementById("department").value = department;

    document.getElementById("email").value = email;


    form.dataset.id = id;


    document.querySelector("button[type='submit']").textContent = "Update Student";


}


async function deleteStudent(id) {

    if(confirm("Are you sure you want to delete this student?")) {

        const response = await fetch(`/students/${id}`, {
            method: "DELETE"
        });

        const data = await response.json();

        alert(data.message);

        loadStudents();
    }

}