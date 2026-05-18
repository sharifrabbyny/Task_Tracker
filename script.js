let tasks = []

const form = document.getElementById("tasktracker")
const table = document.getElementById("table")

form.addEventListener("submit", function(event) {
  event.preventDefault()

  const name = document.getElementById("name").value
  const deadline = document.getElementById("deadline").value

  if (name === "" || deadline === "") {
    alert("fill everything out")
    return
  }

  tasks.push({
    name: name,
    deadline: deadline
  })

  render()

  form.reset()
})

function render() {
  table.innerHTML = ""

  for (let i = 0; i < tasks.length; i++) {
    table.innerHTML += `
      <tr>
        <td>${tasks[i].name}</td>
        <td>${tasks[i].deadline}</td>
      </tr>
    `
  }
}