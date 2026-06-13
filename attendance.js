function showAttendance(){

    let selectedDate =
    document.getElementById("date").value;

    if(selectedDate === ""){

        alert("Please select a date");

        return;

    }

    let data =
    JSON.parse(localStorage.getItem("attendance")) || {};

    let record = data[selectedDate];

    let output = "";

    if(record){

        output += `

        <table>

        <tr>

        <th>Student Name</th>

        <th>Status</th>

        </tr>

        `;

        record.forEach(student => {

            output += `

            <tr>

            <td>${student.name}</td>

            <td>

            ${student.present ?
            "✅ Present" :
            "❌ Absent"}

            </td>

            </tr>

            `;

        });

        output += "</table>";

    }

    else{

        output = "<h2>No attendance found</h2>";

    }

    document.getElementById("attendanceRecord").innerHTML =
    output;

}