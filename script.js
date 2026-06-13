const students = [
    "Afeefa",
    "Sara",
    "Ahmed",
    "Fatima",
    "Zara"
];

const grid = document.getElementById("studentGrid");

students.forEach((student, index) => {

    let row = `
    <tr>
        <td>${student}</td>

        <td>
            <input
            type="checkbox"
            id="student${index}"
            onchange="updateSummary()">
        </td>

    </tr>
    `;

    grid.innerHTML += row;

});


function updateSummary() {

    let present = 0;

    students.forEach((student, index) => {

        if(document.getElementById(`student${index}`).checked){

            present++;

        }

    });

    let total = students.length;
    let absent = total - present;

    document.getElementById("presentCount").innerHTML = present;

    document.getElementById("absentCount").innerHTML = absent;

    document.getElementById("totalCount").innerHTML = total;

}


function saveAttendance(){

    let selectedDate =
    document.getElementById("date").value;

    if(selectedDate === ""){

        alert("Please select a date");

        return;

    }

    let attendance = [];

    students.forEach((student, index)=>{

        attendance.push({

            name: student,

            present:
            document.getElementById(`student${index}`).checked

        });

    });

    let data =
    JSON.parse(localStorage.getItem("attendance")) || {};

    data[selectedDate] = attendance;

    localStorage.setItem(
        "attendance",
        JSON.stringify(data)
    );

    document.getElementById("message").innerHTML =
    "✅ Attendance saved successfully!";

}


document.getElementById("totalCount").innerHTML =
students.length;

document.getElementById("absentCount").innerHTML =
students.length;