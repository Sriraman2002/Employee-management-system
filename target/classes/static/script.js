let employees = [];

function addEmployee() {
let name = document.getElementById("name").value.trim();
let email = document.getElementById("email").value.trim();
let dept = document.getElementById("dept").value.trim();
let salary = document.getElementById("salary").value.trim();

if (!name || !email || !dept || !salary) {
alert("Please fill all fields");
return;
}

employees.push({ name, email, dept, salary });
displayEmployees(employees);

document.getElementById("name").value = "";
document.getElementById("email").value = "";
document.getElementById("dept").value = "";
document.getElementById("salary").value = "";
}

function displayEmployees(data) {
let list = document.getElementById("list");
list.innerHTML = "";

data.forEach(emp => {
let li = document.createElement("li");
li.innerHTML = `
<b>Name:</b> ${emp.name}<br>
<b>Email:</b> ${emp.email}<br>
<b>Department:</b> ${emp.dept}<br>
<b>Salary:</b> ₹${emp.salary}
`;
list.appendChild(li);
});
}

function searchEmployee() {
let keyword = document.getElementById("search").value.toLowerCase();

let filtered = employees.filter(emp =>
emp.name.toLowerCase().includes(keyword) ||
emp.email.toLowerCase().includes(keyword) ||
emp.dept.toLowerCase().includes(keyword)
);

displayEmployees(filtered);
}
