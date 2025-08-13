let editIndex = null;
let currentUser = JSON.parse(localStorage.getItem('currentUser'));
let username = currentUser?.Username;
document.getElementById('greetings').innerText = "Welcome " + username + "!";

document.getElementById('AddTask').addEventListener('click', function (e) {
    e.preventDefault();
    document.getElementById('customPopup').style.display = "flex"
    document.getElementById('popupOverlay').style.display = "block";

     document.getElementById('taskTitle').value = "";
    document.getElementById('taskDescription').value = "";

    resetSaveTaskHandler();

});
document.getElementById('cancelTask').addEventListener('click', function (e) {
    e.preventDefault();
    document.getElementById('customPopup').style.display = "none";
    document.getElementById('popupOverlay').style.display = "none";
})


let i = 0;
function DisplayTask(title, description, index = null) {
    let list = document.getElementById('list');

    let li = document.createElement('li');
    li.className = 'task-card';

    let h4 = document.createElement('h4');
    h4.innerText = ++i + "." + title;

    let p = document.createElement('p');
    p.innerText = description;

    let deleteBtn = document.createElement('button');
    deleteBtn.innerText = 'Delete';
    deleteBtn.className = 'delete-btn';
    if (index === null) {
        deleteBtn.setAttribute('data-index', i - 1);
    }
    else {
        deleteBtn.setAttribute('data-index', index);
    }
    deleteBtn.addEventListener('click', function () {
        deleteTask(this.getAttribute('data-index'));
    });

    let editBtn = document.createElement('button');
    editBtn.innerText = 'Edit';
    editBtn.className = "edit-btn";
    editBtn.addEventListener('click', function () {
        editTask(this.getAttribute('data-index'));
    });
    if (index === null) {
        editBtn.setAttribute('data-index', i - 1);
    }
    else {
        editBtn.setAttribute('data-index', index);
    }


    li.appendChild(h4);
    li.appendChild(p);
    li.appendChild(deleteBtn);
    li.appendChild(editBtn);
    list.appendChild(li);
}

function deleteTask(index) {
    index = Number(index);
    let currentUser = JSON.parse(localStorage.getItem('currentUser'));
    let username = currentUser?.Username;

    let users = JSON.parse(localStorage.getItem("users")) || [];

    users = users.map(user => {
        if (user.Username === username) {
            user.tasks.splice(index, 1); // remove task
        }
        return user;
    });

    localStorage.setItem("users", JSON.stringify(users));
    renderAllTasks(); // redraw updated tasks
}

function renderAllTasks() {
    i = 0;
    document.getElementById('list').innerHTML = "";

    let currentUser = JSON.parse(localStorage.getItem('currentUser'));
    let username = currentUser?.Username;

    let users = JSON.parse(localStorage.getItem("users")) || [];
    let user = users.find(u => u.Username === username);

    if (user && user.tasks) {
        user.tasks.forEach((task, index) => {
            DisplayTask(task.title, task.description, index);
        });
    }
}
renderAllTasks();

function editTask(index) {
    index = Number(index);
    let currentUser = JSON.parse(localStorage.getItem('currentUser'));
    let username = currentUser?.Username;

    let users = JSON.parse(localStorage.getItem("users")) || [];
    let user = users.find(u => u.Username === username);

    if (user && user.tasks && user.tasks[index]) {
        let task = user.tasks[index];

        // Pre-fill the popup form
        document.getElementById('taskTitle').value = task.title;
        document.getElementById('taskDescription').value = task.description;

        // Show the popup
        document.getElementById('customPopup').style.display = "flex";
        document.getElementById('popupOverlay').style.display = "block";

        const saveBtn = document.getElementById("saveTask");

        // Remove all previous event listeners by cloning
        const newBtn = saveBtn.cloneNode(true);
        newBtn.id = "saveTask"; // keep same ID
        saveBtn.parentNode.replaceChild(newBtn, saveBtn);

        newBtn.addEventListener("click", function () {
            let updatedTitle = document.getElementById('taskTitle').value;
            let updatedDesc = document.getElementById('taskDescription').value;

            if (!updatedTitle.trim() || !updatedDesc.trim()) {
                alert("Please enter both title and description!");
                return;
            }

            user.tasks[index] = { title: updatedTitle, description: updatedDesc };
            localStorage.setItem("users", JSON.stringify(users));
            renderAllTasks();

            // Close popup and reset fields
            document.getElementById('customPopup').style.display = "none";
            document.getElementById('popupOverlay').style.display = "none";
            document.getElementById('taskTitle').value = "";
            document.getElementById('taskDescription').value = "";

            
        });
    }
}
function resetSaveTaskHandler() {
    const saveBtn = document.getElementById("saveTask");

    // Remove old handlers
    const newBtn = saveBtn.cloneNode(true);
    saveBtn.parentNode.replaceChild(newBtn, saveBtn);

    newBtn.addEventListener("click", function () {
        let key = document.getElementById('taskTitle').value.trim();
        let value = document.getElementById('taskDescription').value.trim();

        if (!key || !value) {
            alert("Please enter both title and description!");
            return;
        }

        let currentUser = JSON.parse(localStorage.getItem('currentUser'));
        let username = currentUser?.Username;

        let users = JSON.parse(localStorage.getItem("users")) || [];

        let updatedUsers = users.map(user => {
            if (user.Username === username) {
                user.tasks.push({ title: key, description: value });
            }
            return user;
        });

        localStorage.setItem("users", JSON.stringify(updatedUsers));

        DisplayTask(key, value);

        document.getElementById('customPopup').style.display = "none";
        document.getElementById('popupOverlay').style.display = "none";
        document.getElementById('taskTitle').value = "";
        document.getElementById('taskDescription').value = "";
    });
}
window.onload = () => {
    resetSaveTaskHandler();
    renderAllTasks();
};
document.getElementById('goHome').addEventListener('click', function () {
    window.location.href = "home.html"; // or index.html, based on your file
});