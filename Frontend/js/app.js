console.log("APP JS LOADED");
const API = "http://127.0.0.1:4000/api";

let allTasks = [];


// LOGIN
async function loginUser() {
    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;

    const response = await fetch(`${API}/auth/login`, {
        method: "POST",
        headers: {"Content-Type":"application/json"},
        body: JSON.stringify({email,password})
    });

    const data = await response.json();

    if(response.ok){
        localStorage.setItem("token", data.token);
        localStorage.setItem("username", data.user.name);
        window.location="dashboard.html";
    } else {
        alert(data.message);
    }
}


// REGISTER
async function registerUser() {
    const name = document.getElementById("regName").value;
    const email = document.getElementById("regEmail").value;
    const password = document.getElementById("regPassword").value;

    const response = await fetch(`${API}/auth/register`, {
        method:"POST",
        headers: {"Content-Type":"application/json"},
        body: JSON.stringify({name,email,password})
    });

    const data = await response.json();

    alert(data.message);

    if(response.ok){
        window.location="login.html";
    }
}


// ADD OR UPDATE TASK
async function addTask() {

    const title = document.getElementById("taskTitle").value;
    const description = document.getElementById("taskDesc").value;
    const deadline = document.getElementById("taskDeadline").value;
    const priority = document.getElementById("taskPriority").value;
    const editingId = document.getElementById("editingTaskId").value;

    const token = localStorage.getItem("token");

    let url = `${API}/tasks`;
    let method = "POST";

    // UPDATE MODE
    if(editingId){
        url = `${API}/tasks/${editingId}`;
        method = "PUT";
    }

    const response = await fetch(url,{
        method: method,
        headers:{
            "Content-Type":"application/json",
            "Authorization":token
        },
        body: JSON.stringify({
            title,
            description,
            deadline,
            priority
        })
    });

    if(response.ok){

        clearForm();
        loadTasks();

    } else {
        alert("Task action failed");
    }
}


// LOAD TASKS
async function loadTasks(){

    const token = localStorage.getItem("token");

    const response = await fetch(`${API}/tasks`,{
        headers:{
            "Authorization":token
        }
    });

    const data = await response.json();

    allTasks = data;

    renderTasks(allTasks);
    updateStats();
}


// CHECK OVERDUE
function isOverdue(task){

    const today = new Date();
    const deadline = new Date(task.deadline);

    return deadline < today && task.status==="Pending";
}


// RENDER TASKS
function renderTasks(tasks){

    const container = document.getElementById("taskContainer");
    container.innerHTML="";

    tasks.forEach(task=>{

        let overdueText =
            isOverdue(task)
            ? `<span class="badge high">OVERDUE</span>`
            : "";

        let statusClass =
            task.status==="Completed"
            ? "completed"
            : "pending";

        let priorityClass =
            task.priority.toLowerCase();

        container.innerHTML += `

        <div class="task-card">

            <h3>${task.title}</h3>

            <p>${task.description}</p>

            <p>📅 ${new Date(task.deadline).toLocaleDateString()}</p>

            ${overdueText}

            <br><br>

            <span class="badge ${statusClass}">
                ${task.status}
            </span>

            <span class="badge ${priorityClass}">
                ${task.priority}
            </span>

            <br>

            ${
                task.status==="Pending"
                ?
                `<button onclick="completeTask('${task._id}')">
                Complete
                </button>`
                : ""
            }

            <button onclick="editTask('${task._id}')">
                Edit
            </button>

            <button onclick="deleteTask('${task._id}')">
                Delete
            </button>

        </div>
        `;
    });
}


// EDIT TASK
function editTask(id){

    const task = allTasks.find(t => t._id === id);

    if(!task) return;

    document.getElementById("taskTitle").value = task.title;
    document.getElementById("taskDesc").value = task.description;

    document.getElementById("taskDeadline").value =
        task.deadline.split("T")[0];

    document.getElementById("taskPriority").value =
        task.priority;

    document.getElementById("editingTaskId").value =
        task._id;

    window.scrollTo(0,0);
}


// COMPLETE TASK
async function completeTask(id){

    const token = localStorage.getItem("token");

    await fetch(`${API}/tasks/complete/${id}`,{
        method:"PUT",
        headers:{
            "Authorization":token
        }
    });

    loadTasks();
}


// DELETE TASK
async function deleteTask(id){

    const confirmDelete =
        confirm("Delete this task?");

    if(!confirmDelete) return;

    const token = localStorage.getItem("token");

    await fetch(`${API}/tasks/${id}`,{
        method:"DELETE",
        headers:{
            "Authorization":token
        }
    });

    loadTasks();
}


// FILTER
function filterTasks(type){

    if(type==="all"){
        renderTasks(allTasks);
        return;
    }

    if(type==="Overdue"){

        const overdue =
            allTasks.filter(task => isOverdue(task));

        renderTasks(overdue);
        return;
    }

    const filtered =
        allTasks.filter(task => task.status===type);

    renderTasks(filtered);
}


// STATS
function updateStats(){

    document.getElementById("totalTasks").innerText =
        allTasks.length;

    document.getElementById("pendingTasks").innerText =
        allTasks.filter(t=>t.status==="Pending").length;

    document.getElementById("completedTasks").innerText =
        allTasks.filter(t=>t.status==="Completed").length;
}


// CLEAR FORM
function clearForm(){

    document.getElementById("taskTitle").value = "";
    document.getElementById("taskDesc").value = "";
    document.getElementById("taskDeadline").value = "";
    document.getElementById("editingTaskId").value = "";
}


// LOGOUT
function logout(){
    localStorage.clear();
    window.location="login.html";
}


// AUTO LOAD
if (window.location.pathname.includes("dashboard")) {

    const user = localStorage.getItem("username");

    const welcome = document.getElementById("welcomeText");

    if (welcome) {
        welcome.innerText = "Welcome, " + user;
    }

    loadTasks();
}

// SEARCH TASKS
function searchTasks(){

    const search =
        document.getElementById("searchInput")
        .value
        .toLowerCase();

    const filtered =
        allTasks.filter(task =>
            task.title.toLowerCase().includes(search)
        );

    renderTasks(filtered);
}



// SHOW ANALYTICS
function showAnalytics(){

    document.getElementById("analyticsSection")
        .style.display = "block";

    const pending =
        allTasks.filter(t =>
            t.status === "Pending"
        ).length;

    const completed =
        allTasks.filter(t =>
            t.status === "Completed"
        ).length;

    const ctx =
        document.getElementById("taskChart");

    // remove old chart if re-clicked
    if(window.taskChartInstance){
        window.taskChartInstance.destroy();
    }

    window.taskChartInstance =
        new Chart(ctx,{

        type:"bar",

        data:{
            labels:["Pending","Completed"],

            datasets:[{
                label:"Tasks",
                data:[pending, completed]
            }]
        }
    });
}