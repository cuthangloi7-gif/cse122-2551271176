"use strict";

var MAX_TASK_LENGTH = 120;

var tasks = [
    { id: 1, text: "Đọc chương HTML5 cơ bản", done: true },
    { id: 2, text: "Làm bài tập CSS Grid", done: false },
    { id: 3, text: "Quay video OBS nộp bài", done: false }
];

var nextId = 4;

var listEl = document.getElementById("task-list");
var formEl = document.getElementById("task-form");
var inputEl = document.getElementById("task-input");
var summaryEl = document.getElementById("summary");
var emptyEl = document.getElementById("empty-state");

function findTaskIndex(id) {
    for (var index = 0; index < tasks.length; index += 1) {
        if (tasks[index].id === id) {
            return index;
        }
    }
    return -1;
}

function countPending() {
    var pending = 0;
    for (var index = 0; index < tasks.length; index += 1) {
        if (!tasks[index].done) {
            pending += 1;
        }
    }
    return pending;
}

function createTaskItem(task) {
    var item = document.createElement("li");
    item.className = task.done ? "task-item is-done" : "task-item";
    item.dataset.id = String(task.id);

    var check = document.createElement("button");
    check.type = "button";
    check.className = "task-check";
    check.setAttribute("role", "checkbox");
    check.setAttribute("aria-checked", task.done ? "true" : "false");
    check.setAttribute("aria-label", "Đánh dấu “" + task.text + "” là đã hoàn thành");

    var name = document.createElement("span");
    name.className = "task-name";
    name.textContent = task.text;

    var remove = document.createElement("button");
    remove.type = "button";
    remove.className = "delete-btn";
    remove.dataset.action = "delete";
    remove.setAttribute("aria-label", "Xoá “" + task.text + "” khỏi danh sách");
    remove.textContent = "Xoá";

    item.appendChild(check);
    item.appendChild(name);
    item.appendChild(remove);
    return item;
}

function updateSummary() {
    var pending = countPending();

    if (tasks.length === 0) {
        summaryEl.textContent = "Danh sách chưa có việc nào.";
    } else if (pending === 0) {
        summaryEl.textContent = "Tất cả " + tasks.length + " việc đã hoàn thành.";
    } else {
        summaryEl.textContent = "Còn " + pending + " việc chưa hoàn thành";
    }

    emptyEl.hidden = tasks.length !== 0;
    listEl.hidden = tasks.length === 0;
}

function render() {
    var fragment = document.createDocumentFragment();
    for (var index = 0; index < tasks.length; index += 1) {
        fragment.appendChild(createTaskItem(tasks[index]));
    }

    listEl.textContent = "";
    listEl.appendChild(fragment);
    updateSummary();
}

function addTask(rawText) {
    var text = rawText.trim().replace(/\s+/g, " ");
    if (text === "") {
        return false;
    }
    if (text.length > MAX_TASK_LENGTH) {
        text = text.slice(0, MAX_TASK_LENGTH);
    }

    tasks.push({ id: nextId, text: text, done: false });
    nextId += 1;
    return true;
}

function toggleTask(id) {
    var index = findTaskIndex(id);
    if (index !== -1) {
        tasks[index].done = !tasks[index].done;
    }
}

function removeTask(id) {
    var index = findTaskIndex(id);
    if (index !== -1) {
        tasks.splice(index, 1);
    }
}

formEl.addEventListener("submit", function (event) {
    event.preventDefault();

    if (addTask(inputEl.value)) {
        inputEl.value = "";
        render();
        inputEl.focus();
    }
});

listEl.addEventListener("click", function (event) {
    var item = event.target.closest(".task-item");
    if (!item) {
        return;
    }

    var id = Number(item.dataset.id);
    if (event.target.closest(".delete-btn")) {
        removeTask(id);
    } else {
        toggleTask(id);
    }

    render();
});

render();
