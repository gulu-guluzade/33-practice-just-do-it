// Date
const currentDate = new Date();
const formatted = currentDate.toLocaleDateString("ru-RU").replaceAll(".", "/");

const date = document.querySelector("#date");
date.textContent = "Today: " + formatted;

// Add
const taskInputField = document.querySelector("#task-input-field");
const taskInputButton = document.querySelector("#task-input-button");
const list = document.querySelector("#list");

taskInputButton.addEventListener("click", () => {
  const valueOfInput = taskInputField.value.trim();
  if (!valueOfInput) return;

  list.innerHTML += `
    <li class="list-item">
        <span>${valueOfInput}</span>
        <img class="btn-done" src="./images/tick-16-16.png" alt="tick (done)" />
        <img class="btn-delete" src="./images/trash-bin-16-16.png" alt="trash (delete)" />
    </li>
    `;
  taskInputField.value = "";
  taskInputField.focus();
});

// Delete
list.addEventListener("click", (event) => {
  if (event.target.tagName !== "IMG") return;

  if (event.target.classList.contains("btn-done")) {
    const span = event.target.parentElement.querySelector("span");
    span.classList.add("done");
  } else if (event.target.classList.contains("btn-delete")) {
    event.target.parentElement.remove();
  }
});
