const workers = [
  { name: "ADHITH", role: "Electrician", status: "Working" },
  { name: "GOWTHAM KRISHNA T.V.", role: "Electrician", status: "Available" },
  { name: "Jans Thomas", role: "Electrician", status: "Available" },
  { name: "Joyal Thomas", role: "Electrician", status: "Working" },
  { name: "Savier Veliath", role: "Electrician", status: "Available" },
  { name: "Kaartik Shankar", role: "Electrician", status: "Available" },
  { name: "Mohamed Nazih", role: "Electrician", status: "Working" },
  { name: "Nikhil worker", role: "Electrician", status: "Available" },
  { name: "Rinson Joy", role: "Electrician", status: "Available" }
];

const toggle = document.getElementById("availableToggle");
const listContainer = document.getElementById("workerList");

function groupByRole(data) {
  return data.reduce((acc, worker) => {
    acc[worker.role] = acc[worker.role] || [];
    acc[worker.role].push(worker);
    return acc;
  }, {});
}

function renderWorkers(data) {
  listContainer.innerHTML = "";
  const grouped = groupByRole(data);

  for (const role in grouped) {
    const roleHeader = document.createElement("h3");
    roleHeader.textContent = role;
    listContainer.appendChild(roleHeader);

    grouped[role].forEach(worker => {
      const div = document.createElement("div");
      div.className = "worker";

      const name = document.createElement("span");
      name.textContent = worker.name;

      const status = document.createElement("span");
      status.className = `status ${worker.status.toLowerCase()}`;
      status.textContent = worker.status;

      div.appendChild(name);
      div.appendChild(status);
      listContainer.appendChild(div);
    });
  }
}

toggle.addEventListener("change", () => {
  const filtered = toggle.checked
    ? workers.filter(w => w.status === "Available")
    : workers;
  renderWorkers(filtered);
});

renderWorkers(workers);
