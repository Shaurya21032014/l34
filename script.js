function addtask() {
    const input = document.getElementById("taskInput");
    const tasktext = input.value.trim();
    if (tasktext === "") {
        alert("Please enter a task");
        return;
    }

    const li = document.createElement("li")
    li.textContent = tasktext;
    

    // Togle completed when clicked
    li.addEventListener("click" , function ()  {
        li.classList.toggle("completed");
    });

    // Delete button
    const deletebtn = document.createElement("button");
    deletebtn.textContent = "X";
    deletebtn.class = "delete-btn";
    deletebtn.addEventListener("click" , function (event) {
        event.stopPropagation(); // prevent crossing out when deleting
        li.remove();
    });

    li.appendChild(deletebtn);
    document.getElementById("taskList").appendChild(li)

    input.value = "";
        
            
        
    

    

}