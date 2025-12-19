function addEmployee() {
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let dept = document.getElementById("dept").value.trim();
    let salary = document.getElementById("salary").value.trim();

    if (name === "" || email === "" || dept === "" || salary === "") {
        alert("Please fill all fields");
        return;
    }

    let li = document.createElement("li");
    li.innerHTML = `
        <b>Name:</b> ${name}<br>
        <b>Email:</b> ${email}<br>
        <b>Department:</b> ${dept}<br>
        <b>Salary:</b> ₹${salary}
    `;

    // IMPORTANT: append (do not overwrite)
    document.getElementById("list").appendChild(li);

    // Clear inputs
    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("dept").value = "";
    document.getElementById("salary").value = "";
}
