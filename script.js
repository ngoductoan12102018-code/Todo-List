const input = document.querySelector("#inputtask");
const add = document.querySelector("#addtask");
const show = document.querySelector("#tasklist");
let tasks = [];
function loadTasks() {
    const data = localStorage.getItem("tasks");
    if (data) {
        tasks = JSON.parse(data);
        tasks.forEach(task => createTask(task));
    }
}
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}
function createTask(text) {
    const li = document.createElement("li");
    const button = document.createElement("button");

    li.textContent = text;
    button.textContent = "X";

    li.appendChild(button);
    show.appendChild(li);

    button.addEventListener("click", function () {
        deltask(li, text);
    });
}
function addtask() {
    const text = input.value.trim();
    if (!text) return;

    tasks.push(text);   
    saveTasks();        
    createTask(text);   

    input.value = "";
}
function deltask(li, text) {
    li.remove();
    tasks = tasks.filter(task => task !== text);
    saveTasks();
}
add.addEventListener("click", addtask);

input.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
        addtask();
    }
});
loadTasks();
