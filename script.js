const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const emptyMessage = document.getElementById("emptyMessage");

function checkEmpty(){
    if(taskList.children.length === 0){
        emptyMessage.style.display = "block";
    }else{
        emptyMessage.style.display = "none";
    }
}

function addTask(){

    const taskText = taskInput.value.trim();

    if(taskText === ""){
        alert("Please enter a task");
        return;
    }

    const li = document.createElement("li");
    li.classList.add("task");

    li.innerHTML = `
        <span>${taskText}</span>

        <div class="buttons">
            <button class="done-btn">Done</button>
            <button class="delete-btn">Delete</button>
        </div>
    `;

    const doneBtn = li.querySelector(".done-btn");
    const deleteBtn = li.querySelector(".delete-btn");

    doneBtn.addEventListener("click", () => {
        li.classList.toggle("completed");
    });

    deleteBtn.addEventListener("click", () => {
        li.remove();
        checkEmpty();
    });

    taskList.appendChild(li);

    taskInput.value = "";

    checkEmpty();
}

addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", function(event){

    if(event.key === "Enter"){
        addTask();
    }

});

checkEmpty();