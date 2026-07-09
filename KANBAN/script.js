// ==========================
// Select Elements
// ==========================

const addTaskBtn = document.getElementById("addTaskBtn");
const modal = document.getElementById("taskModal");
const closeModal = document.getElementById("closeModal");
const cancelBtn = document.getElementById("cancelBtn");
const saveTask = document.getElementById("saveTask");

const taskTitle = document.getElementById("taskTitle");
const taskDesc = document.getElementById("taskDesc");
const taskPriority = document.getElementById("taskPriority");

const todo = document.getElementById("todo");
const columns = document.querySelectorAll(".task-column");

// ==========================
// Open Modal
// ==========================

addTaskBtn.addEventListener("click", () => {

    modal.classList.add("active");

    taskTitle.focus();

});

// ==========================
// Close Modal
// ==========================

function closeTaskModal(){

    modal.classList.remove("active");

    taskTitle.value = "";
    taskDesc.value = "";
    taskPriority.value = "Medium";

}

closeModal.addEventListener("click", closeTaskModal);
cancelBtn.addEventListener("click", closeTaskModal);

// Close when clicking outside

modal.addEventListener("click",(e)=>{

    if(e.target===modal){

        closeTaskModal();

    }

});

// ==========================
// Create Task
// ==========================

function createTask(title,description,priority){

    const task=document.createElement("div");

    task.classList.add("task");

    task.setAttribute("draggable","true");

    task.innerHTML=`

        <span class="priority ${priority.toLowerCase()}">
            ${priority}
        </span>

        <h3>${title}</h3>

        <p>${description}</p>

        <div class="task-footer">

            <button class="delete-btn">

                Delete

            </button>

        </div>

    `;

    // Delete Button

    task.querySelector(".delete-btn").addEventListener("click",()=>{

        task.remove();

        updateCounter();

    });

    enableDrag(task);

    return task;

}

// ==========================
// Save Task
// ==========================

saveTask.addEventListener("click",()=>{

    const title=taskTitle.value.trim();

    const desc=taskDesc.value.trim();

    const priority=taskPriority.value;

    if(title===""){

        alert("Please enter task title");

        return;

    }

    const task=createTask(title,desc,priority);

    todo.appendChild(task);

    updateCounter();

    closeTaskModal();

});

// ==========================
// Counter
// ==========================

function updateCounter(){

    columns.forEach(column=>{

        const total=column.querySelectorAll(".task").length;

        column.querySelector(".count").innerText=total;

    });

}

updateCounter();

// ==========================
// Drag & Drop
// ==========================

let draggedTask=null;

function enableDrag(task){

    task.addEventListener("dragstart",()=>{

        draggedTask=task;

        task.classList.add("dragging");

    });

    task.addEventListener("dragend",()=>{

        draggedTask=null;

        task.classList.remove("dragging");

    });

}

columns.forEach(column=>{

    column.addEventListener("dragover",(e)=>{

        e.preventDefault();

    });

    column.addEventListener("drop",()=>{

        if(draggedTask){

            column.appendChild(draggedTask);

            updateCounter();

        }

    });

});