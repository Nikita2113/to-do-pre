const items = [
  "Сделать проектную работу",
  "Полить цветы",
  "Пройти туториал по Реакту",
  "Сделать фронт для своего проекта",
  "Прогуляться по улице в солнечный день",
  "Помыть посуду",
];

const listElement = document.querySelector(".to-do__list");
const formElement = document.querySelector(".to-do__form");
const inputElement = document.querySelector(".to-do__input");

function loadTasks() {
  const savedTasks = localStorage.getItem("tasks");

  if (savedTasks) {
    return JSON.parse(savedTasks);
  }

  return items;
}

function createItem(item) {
  const template = document.getElementById("to-do__item-template");
  const clone = template.content
    .querySelector(".to-do__item")
    .cloneNode(true);

  const textElement = clone.querySelector(".to-do__item-text");
  const deleteButton = clone.querySelector(
    ".to-do__item-button_type_delete"
  );
  const duplicateButton = clone.querySelector(
    ".to-do__item-button_type_duplicate"
  );

  textElement.textContent = item;

  deleteButton.addEventListener("click", function () {
    clone.remove();

    const tasks = getTasksFromDOM();
    saveTasks(tasks);
  });

  duplicateButton.addEventListener("click", function () {
    const itemName = textElement.textContent;
    const newItem = createItem(itemName);

    listElement.prepend(newItem);

    const tasks = getTasksFromDOM();
    saveTasks(tasks);
  });

  return clone;
}

function getTasksFromDOM() {
  const itemsNamesElements = document.querySelectorAll(".to-do__item-text");
  const tasks = [];

  itemsNamesElements.forEach(function (itemElement) {
    tasks.push(itemElement.textContent);
  });

  return tasks;
}

function saveTasks(tasks) {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

const currentTasks = loadTasks();

currentTasks.forEach(function (item) {
  const newItem = createItem(item);
  listElement.append(newItem);
});

formElement.addEventListener("submit", function (evt) {
  evt.preventDefault();

  const item = inputElement.value;
  const newItem = createItem(item);

  listElement.prepend(newItem);

  const tasks = getTasksFromDOM();
  saveTasks(tasks);

  inputElement.value = "";
});
