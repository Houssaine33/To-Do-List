
let input = document.querySelector("input");
let add = document.getElementById("add");
let ul = document.querySelector("ul");

let tasksArray = JSON.parse(localStorage.getItem("myTasks")) || [];

renderTasks();

add.onclick = function () {
    let myTask = input.value;
    
    if (myTask.trim() === "") return;
    
    tasksArray.push(myTask);
    saveToLocalStorage();
    renderTasks();
    
    input.value = "";
}

function renderTasks() {
    ul.innerHTML = ""; 
    
    tasksArray.forEach(function (taskText, index) {
        let newLi = document.createElement("li");
        newLi.textContent = taskText;
        
        let delButton = document.createElement("button");
        delButton.textContent = "×";
        
        delButton.onclick = function (e) {
            e.stopPropagation(); 
            tasksArray.splice(index, 1);
            saveToLocalStorage();
            renderTasks();
        }
        
        newLi.onclick = function () {
            if (newLi.style.textDecoration === "line-through") {
                newLi.style.textDecoration = "none";
            } else {
                newLi.style.textDecoration = "line-through";
            }
        }
        
        newLi.appendChild(delButton);
        ul.appendChild(newLi);
    });
}

function saveToLocalStorage() {
    localStorage.setItem("myTasks", JSON.stringify(tasksArray));
}