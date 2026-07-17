let input = document.querySelector("#input");
let addBtn = document.querySelector("#addBtn");
let taskList = document.querySelector("#task-list");

addBtn.addEventListener("click", ()=>{
    let task = input.value.trim();

    if (task === "") {
        alert("please enter a task!");
        return;
    }

    let li = document.createElement("li");
    li.innerText = task;

    let deleteBtn = document.createElement("button");
    deleteBtn.innerText = "X";
    deleteBtn.classList.add("delete-btn");

    li.appendChild(deleteBtn);

    taskList.appendChild(li);

    input.value = "";

    input.focus();

    deleteBtn.addEventListener("click", ()=>{
        li.remove();
    });
});