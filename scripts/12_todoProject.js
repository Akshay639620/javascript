  const todoList=[{
    name:'make dinner',
    dueDate:'2022-23-89'
  }];

  renderTodoList();

    function renderTodoList(){
    let todoListHTML='';
    todoList.forEach((todoObj,index)  => {
      // const name=todoObj.name;
      // const date=todoObj.date; OR
      const{name,dueDate} = todoObj;
      const html = `
      <div>${name}</div
      <div>${dueDate} </div>
      <button class="delete-todo-button js-delete-button"> Delete </button>
      `;//generating html using javascript//
      todoListHTML+=html;
      });
      document.querySelector('.js-todo-list')
      .innerHTML=todoListHTML;
      document.querySelectorAll('.js-delete-button')
      .forEach((deleteButton,index) => {
        deleteButton.addEventListener('click',() =>{
          todoList.splice(index,1);
          renderTodoList();
            });
          });
  }
      document.querySelector('.js-add-button')
      .addEventListener('click',()=>{
        addTodo();
      });

    function addTodo(){
      const inputElement = document.querySelector('.js-input');
      const dateInputElement=document.querySelector('.js-due-date');
      const dueDate=dateInputElement.value; 
      const name = inputElement.value;
      todoList.push({
        // name:name,
        // dueDate:dueDate OR
        name,dueDate
      });
      inputElement.value=''; 

      renderTodoList();
    }