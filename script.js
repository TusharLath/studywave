let tasks = JSON.parse(
    localStorage.getItem("tasks") || "[]"
);
// CLOCK

function updateClock(){

    let now = new Date();

    let hours =
    String(now.getHours()).padStart(2,'0');

    let minutes =
    String(now.getMinutes()).padStart(2,'0');

    let seconds =
    String(now.getSeconds()).padStart(2,'0');

    document.getElementById("clock")
    .innerHTML =
    `${hours}:${minutes}:${seconds}`;

    document.getElementById("date")
    .innerHTML =
    now.toDateString();

}

setInterval(updateClock,1000);

updateClock();


// GREETING

function updateGreeting(){

    let hour = new Date().getHours();

    let greeting = "";

    if(hour < 12){

        greeting =
        "🌤️ Good Morning";

    }

    else if(hour < 18){

        greeting =
        "☀️ Good Afternoon";

    }

    else{

        greeting =
        "🌙 Good Evening";

    }

    document.getElementById("greeting")
    .innerHTML = greeting;

}

updateGreeting();


// TODO LIST

function addTask(){

    let taskInput =
    document.getElementById("taskInput");

    let task =
    taskInput.value.trim();

    if(task === ""){
        return;
    }
    tasks.push(task);

    localStorage.setItem(
    "tasks",
    JSON.stringify(tasks)
);

    // CREATE TASK

    let li =
    document.createElement("li");

    li.innerHTML = task;

    // SINGLE CLICK = COMPLETE

    li.addEventListener("click", function(){

        li.classList.toggle("completed");

    });

    // DOUBLE CLICK = DELETE

    li.addEventListener("dblclick", function(){

    li.remove();

    tasks = tasks.filter(item => item !== li.innerHTML);

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );
    if(tasks.length === 0){

    document.getElementById("emptyMessage")
    .style.display = "block";

}

});
    // ADD TASK

    document.getElementById("taskList")
    .appendChild(li);

    // CLEAR INPUT

    taskInput.value = "";

    document.getElementById("emptyMessage")
    .style.display = "none";

}


// ENTER KEY SUPPORT

function handleEnter(event){

    if(event.key === "Enter"){

        addTask();

    }

}
// LOAD SAVED TASKS

tasks.forEach(function(task){

    let li =
    document.createElement("li");

    li.innerHTML = task;

    li.addEventListener("click", function(){

        li.classList.toggle("completed");

    });

    li.addEventListener("dblclick", function(){

        li.remove();

        tasks = tasks.filter(item => item !== li.innerHTML);

        localStorage.setItem(
            "tasks",
            JSON.stringify(tasks)
        );
        
         if(tasks.length === 0){

         document.getElementById("emptyMessage")
         .style.display = "block";

}

    });

    document.getElementById("taskList")
    .appendChild(li);

});
if(tasks.length > 0){

    document.getElementById("emptyMessage")
    .style.display = "none";

}
// POMODORO TIMER

let pomodoroSeconds = 1500;
let pomodoroInterval;

function startPomodoro(){

    clearInterval(pomodoroInterval);

    pomodoroInterval = setInterval(function(){

        if(pomodoroSeconds <= 0){

            clearInterval(pomodoroInterval);
            alert("Focus Session Complete! 🎉");
            return;

        }

        pomodoroSeconds--;

        let minutes =
        Math.floor(pomodoroSeconds / 60);

        let seconds =
        pomodoroSeconds % 60;

        document.getElementById("pomodoroTime")
        .innerHTML =
        String(minutes).padStart(2,'0')
        + ":" +
        String(seconds).padStart(2,'0');

    },1000);

}

function resetPomodoro(){

    clearInterval(pomodoroInterval);

    pomodoroSeconds = 1500;

    document.getElementById("pomodoroTime")
    .innerHTML = "25:00";

}
function scrollToSection(id){

    document
    .getElementById(id)
    .scrollIntoView({
        behavior: "smooth"
    });

}
const addTaskBtn = document.getElementById("addTaskBtn");
const taskInput = document.getElementById("taskInput");
const taskContainer = document.getElementById("taskContainer");

addTaskBtn.addEventListener("click", function () {

    const taskText = taskInput.value;

    if(taskText === ""){
        alert("Please enter a task!");
        return;
    }

    const newTask = document.createElement("div");
    newTask.classList.add("task-card");
    newTask.textContent = taskText;

    taskContainer.appendChild(newTask);

    taskInput.value = "";
});