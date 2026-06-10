const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
document.getElementById("addTaskBtn")
.addEventListener("click", addTask);

function addTask(){

    let taskText =
    document.getElementById("taskInput").value;

   let category = selectedCategory;
   console.log(category);
    if(taskText.trim() === ""){
        return;
    }

    let task =
    document.createElement("div");

    task.className = "task-card";

    task.innerText = taskText;
 task.addEventListener("click", function(){

    task.classList.toggle("completed");
updateSummary();
});

task.addEventListener("dblclick", function(){

    let index = savedTasks.findIndex(function(item){

        return item.text === task.innerText;

    });

    if(index !== -1){
        savedTasks.splice(index, 1);
    }

    localStorage.setItem("tasks", JSON.stringify(savedTasks));

    task.remove();

    updateSummary();

});

    if(category === "high"){
        document.getElementById("highTasks")
        .appendChild(task);
    }

    else if(category === "progress"){
        document.getElementById("progressTasks")
        .appendChild(task);
    }

    else if(category === "todo"){
        document.getElementById("todoTasks")
        .appendChild(task);
    }

   else if(category === "completed"){
        document.getElementById("completedTasks")
      .appendChild(task);
}

     savedTasks.push({
      text: taskText,
      category: category
});

     localStorage.setItem("tasks", JSON.stringify(savedTasks));

     document.getElementById("taskInput").value = "";
     updateSummary();   
}
document.addEventListener("keydown", function(event){
    console.log("DOCUMENT KEY:", event.key);
});
    const taskInput = document.getElementById("taskInput");

taskInput.addEventListener("keydown", function(event){

   console.log("KEY:", event.key);
   console.log("ACTIVE:", document.activeElement);
   console.log("ENTER PRESSED");

    if(event.key === "Enter"){
        event.preventDefault();
        addTask();
    }

});
const dropdownBtn = document.getElementById("dropdownBtn");
const dropdownMenu = document.getElementById("dropdownMenu");

dropdownBtn.addEventListener("click", function(){

    if(dropdownMenu.style.display === "block"){
        dropdownMenu.style.display = "none";
    }
    else{
        dropdownMenu.style.display = "block";
    }

});
const dropdownItems = document.querySelectorAll(".dropdown-item");

let selectedCategory = "high";

dropdownItems.forEach(item => {

    item.addEventListener("click", function(){

        selectedCategory = item.dataset.value;

        dropdownBtn.innerHTML = item.innerHTML + " ▼";

        dropdownMenu.style.display = "none";

        document.getElementById("taskInput").focus();

    });

});
savedTasks.forEach(function(taskData){

    let task = document.createElement("div");

    task.className = "task-card";

    task.innerText = taskData.text;
    task.addEventListener("click", function(){

    task.classList.toggle("completed");
    updateSummary();

});

task.addEventListener("dblclick", function(){

    let index = savedTasks.findIndex(function(item){

        return item.text === task.innerText;

    });

    if(index !== -1){
        savedTasks.splice(index, 1);
    }

    localStorage.setItem("tasks", JSON.stringify(savedTasks));

    task.remove();

    updateSummary();

});
    if(taskData.category === "high"){
        document.getElementById("highTasks")
        .appendChild(task);
    }

    else if(taskData.category === "progress"){
        document.getElementById("progressTasks")
        .appendChild(task);
    }

    else if(taskData.category === "todo"){
        document.getElementById("todoTasks")
        .appendChild(task);
    }

    else if(taskData.category === "completed"){
        document.getElementById("completedTasks")
        .appendChild(task);
    }

});
function updateSummary() {

    let totalTasks =
        document.querySelectorAll(".task-card").length;

    let completedTasks =
        document.querySelectorAll(".completed").length;

    let remainingTasks =
        totalTasks - completedTasks;

    document.getElementById("totalTasksCount").innerText =
        totalTasks;

    document.getElementById("completedTasksCount").innerText =
        completedTasks;

    document.getElementById("remainingTasksCount").innerText =
        remainingTasks;
}
updateSummary();
console.log("keypress attached");
window.onload = function(){
    document.getElementById("taskInput").focus();
}
const highSection = document.getElementById("highSection");
const progressSection = document.getElementById("progressSection");
const todoSection = document.getElementById("todoSection");
const completedSection = document.getElementById("completedSection");

document.getElementById("allFilter").addEventListener("click", function(){

    highSection.style.display = "block";
    progressSection.style.display = "block";
    todoSection.style.display = "block";
    completedSection.style.display = "block";

});

document.getElementById("todoFilter").addEventListener("click", function(){

    highSection.style.display = "none";
    progressSection.style.display = "none";
    todoSection.style.display = "block";
    completedSection.style.display = "none";

});

document.getElementById("progressFilter").addEventListener("click", function(){

    highSection.style.display = "none";
    progressSection.style.display = "block";
    todoSection.style.display = "none";
    completedSection.style.display = "none";

});

document.getElementById("completedFilter").addEventListener("click", function(){

    highSection.style.display = "none";
    progressSection.style.display = "none";
    todoSection.style.display = "none";
    completedSection.style.display = "block";

});