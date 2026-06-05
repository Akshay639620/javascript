  const todoList=[{
    name:'make dinner',
    dueDate:'2022-23-89'
  },
    {
    name:'wash dishes',
    dueDate:'2022-34-89'
    }];

  renderTodoList();

    function renderTodoList(){  
      todoList.forEach(function(todoObj,index){
        // const name=todoObj.name;
        // const date=todoObj.date; OR
        const { name, dueDate } = todoObj;
        const html = `
      <div>${name}</div
      <div>${dueDate} </div>
      <button onclick=" 
      todoList.splice(${i},1);
      renderTodoList();
      " class="delete-todo-button"> Delete </button>`
      }) 
    let todoListHTML='';
      document.querySelector('.js-todo-list')
      .innerHTML=todoListHTML;
  }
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