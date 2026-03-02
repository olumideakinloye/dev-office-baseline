const members = [
  { name: "Alice Johnson", role: "Frontend", email: "alice@dev.com" },
  { name: "Michael Smith", role: "Backend", email: "michael@dev.com" },
  { name: "Sarah Lee", role: "Frontend", email: "sarah@dev.com" },
  { name: "David Brown", role: "Backend", email: "david@dev.com" },
  { name: "Emma Wilson", role: "Frontend", email: "emma@dev.com" },
];

const container = document.getElementById("team-container");
const buttons = document.querySelectorAll(".filters button");

function renderMembers(filter = "all") {
  container.innerHTML = "";

  const filteredMembers =
    filter === "all"
      ? members
      : members.filter((member) => member.role === filter);

  filteredMembers.forEach((member) => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
      <h3>${member.name}</h3>
      <p>${member.email}</p>
      <div class="role">${member.role} Developer</div>
    `;

    container.appendChild(card);
  });
}

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const role = button.getAttribute("data-role");
    renderMembers(role);
  });
});

// Initial render
renderMembers();
