document.getElementById("resetTasksBtn")
.addEventListener("click", function(){

    let confirmDelete = confirm(
        "Are you sure? All tasks will be deleted."
    );

    if(confirmDelete){

        localStorage.removeItem("tasks");

        alert("All tasks deleted successfully!");

        window.location.href = "tasks.html";
    }

});