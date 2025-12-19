const api = "http://localhost:8081/api/employees";

function addEmployee() {
  fetch(api, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: document.getElementById("name").value,
      email: document.getElementById("email").value,
      department: document.getElementById("dept").value,
      salary: document.getElementById("salary").value
    })
  }).then(() => load());   // ✅ call correct function
}

function load() {
  fetch(api)
    .then(r => r.json())
    .then(d => {
      document.getElementById("list").innerHTML = "";
      d.forEach(e => {
        document.getElementById("list").innerHTML +=
          `<li>${e.name} - ${e.department}
            <button onclick="del(${e.id})">X</button>
           </li>`;
      });
    });
}

function del(id) {
  fetch(api + "/" + id, { method: "DELETE" })
    .then(() => load());
}

// Load employees when page opens
load();
