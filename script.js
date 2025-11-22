const form = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const errorMsg = document.getElementById("errorMsg");

form.addEventListener("submit", function(e){
    e.preventDefault();

    if(taskInput.value.trim() === ""){
        errorMsg.textContent = "Task cannot be empty!";
        return;
    }

    errorMsg.textContent = "";

    const task = document.createElement("div");
    task.classList.add("task-item");
    task.innerHTML = `
        <p>${taskInput.value}</p>
        <button class="delete-btn">X</button>
    `;

    taskList.appendChild(task);

    task.querySelector(".delete-btn").addEventListener("click", function(){
        task.remove();
    });

    taskInput.value = "";
});
