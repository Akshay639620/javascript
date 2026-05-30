const todoList = [];

renderTodoList();

function renderTodoList() {
  let todoListHTML = '';
  for (let i = 0; i < todoList.length; i++) {
    const todoObj = todoList[i];
    // const name=todoObj.name;
    // const date=todoObj.date; OR
    const { name, dueDate } = todoObj;
    const html = `
      <p> 
        ${name} ${dueDate} <button onclick="
        todoList.splice(${i},1);
        renderTodoList();
        "> Delete </button>
        </p>`;//generating html using javascript//
    todoListHTML += html;
  }
  document.querySelector('.js-show')
    .innerHTML = todoListHTML;
}
function addTodo() {
  const inputElement = document.querySelector('.js-input');
  const dateInputElement = document.querySelector('.js-due-date');
  const dueDate = dateInputElement.value;
  const name = inputElement.value;
  todoList.push({
    // name:name,
    // dueDate:dueDate OR
    name, dueDate

  });
  renderTodoList();
  inputElement.value = '';

  renderTodoList();
}