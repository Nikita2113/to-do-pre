const items = [
  "Сделать проектную работу",
  "Полить цветы",
  "Пройти туториал по Реакту",
  "Сделать фронт для своего проекта",
  "Прогуляться по улице в солнечный день",
  "Помыть посуду",
];

const todoElement = document.querySelector(".to-do");
const listElement = todoElement.querySelector(".to-do__list");
const formElement = todoElement.querySelector(".to-do__form");
const inputElement = todoElement.querySelector(".to-do__input");
const templateElement = todoElement.querySelector("#to-do__item-template");

function loadTasks() {
  try {
    const savedTasks = localStorage.getItem("tasks");

    if (savedTasks === null) {
      return items;
    }

    const parsedTasks = JSON.parse(savedTasks);

    if (
      Array.isArray(parsedTasks) &&
      parsedTasks.every((task) => typeof task === "string")
    ) {
      return parsedTasks;
    }
  } catch (error) {
    console.error("Не удалось загрузить задачи:", error);
  }

  return items;
}

function getTasksFromDOM() {
  const taskElements = listElement.querySelectorAll(".to-do__item-text");
  const tasks = [];

  taskElements.forEach((taskElement) => {
    tasks.push(taskElement.textContent);
  });

  return tasks;
}

function saveTasks(tasks) {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function createItem(item) {
  const clone = templateElement.content
    .querySelector(".to-do__item")
    .cloneNode(true);

  const textElement = clone.querySelector(".to-do__item-text");
  const deleteButton = clone.querySelector(
    ".to-do__item-button_type_delete"
  );
  const duplicateButton = clone.querySelector(
    ".to-do__item-button_type_duplicate"
  );
  const editButton = clone.querySelector(
    ".to-do__item-button_type_edit"
  );

  textElement.textContent = item;

  let originalText = item;

  deleteButton.addEventListener("click", function () {
    clone.remove();
    saveTasks(getTasksFromDOM());
  });

  duplicateButton.addEventListener("click", function () {
    const newItem = createItem(textElement.textContent);
    listElement.prepend(newItem);
    saveTasks(getTasksFromDOM());
  });

  editButton.addEventListener("click", function () {
    originalText = textElement.textContent;
    textElement.contentEditable = "true";
    textElement.focus();
  });

  textElement.addEventListener("keydown", function (evt) {
    if (evt.key === "Enter") {
      evt.preventDefault();
      textElement.blur();
    }

    if (evt.key === "Escape") {
      textElement.textContent = originalText;
      textElement.blur();
    }
  });

  textElement.addEventListener("blur", function () {
    textElement.contentEditable = "false";

    const editedText = textElement.textContent.trim();

    if (editedText) {
      textElement.textContent = editedText;
    } else {
      textElement.textContent = originalText;
    }

    saveTasks(getTasksFromDOM());
  });

  return clone;
}

const savedItems = loadTasks();

savedItems.forEach((item) => {
  listElement.append(createItem(item));
});

inputElement.addEventListener("input", function () {
  inputElement.setCustomValidity("");
});

formElement.addEventListener("submit", function (evt) {
  evt.preventDefault();

  const item = inputElement.value.trim();

  if (!item) {
    inputElement.setCustomValidity("Введите текст задачи.");
    inputElement.reportValidity();
    return;
  }

  listElement.prepend(createItem(item));
  saveTasks(getTasksFromDOM());

  inputElement.value = "";
});
