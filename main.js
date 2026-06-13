let name = [];
function addName() {
  const newname = document.getElementById("nameInput").value.trim();
  if (newname != "") name.push(newname);
  document.getElementById("nameInput").value = "";
}
function selectRandomName() {
  if (name.length == 0) {
    document.getElementById("selectedName").textContent = "No names added yet.";
  } else {
    const randomIndex = Math.floor(Math.random() * name.length);
    document.getElementById("selectedName").textContent = name[randomIndex];
  }
}
