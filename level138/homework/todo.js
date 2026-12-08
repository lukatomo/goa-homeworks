const todoInput = document.getElementById('todoInput');
const addBtn = document.getElementById('addBtn');
const todoList = document.getElementById('todoList');

// მონაცემების წამოღება localStorage-დან (თუ ცარიელია, ჩაიწერება სურათზე ნაჩვენები საწყისი სია)
let todos = JSON.parse(localStorage.getItem('todos')) || ['Milk', 'Sugar', 'Butter'];

// localStorage-ში შენახვის ფუნქცია
function saveToLocalStorage() {
  localStorage.setItem('todos', JSON.stringify(todos));
}

// ეკრანზე ელემენტების გამოტანის (რენდერის) ფუნქცია
function renderTodos() {
  todoList.innerHTML = '';

  todos.forEach((todo, index) => {
    const li = document.createElement('li');
    li.className = 'todo-item';

    const span = document.createElement('span');
    span.className = 'todo-text';
    span.textContent = todo;

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.textContent = 'Delete';

    // წაშლის ღილაკის ფუნქციონალი
    deleteBtn.addEventListener('click', () => {
      deleteTodo(index);
    });

    li.appendChild(span);
    li.appendChild(deleteBtn);
    todoList.appendChild(li);
  });
}

// ახალი ელემენტის დამატება
function addTodo() {
  const text = todoInput.value.trim();
  
  if (text === '') return;

  todos.push(text);
  saveToLocalStorage();
  renderTodos();
  todoInput.value = '';
}

// ელემენტის წაშლა ინდექსის მიხედვით
function deleteTodo(index) {
  todos.splice(index, 1);
  saveToLocalStorage();
  renderTodos();
}

// ღილაკზე დაჭერით დამატება
addBtn.addEventListener('click', addTodo);

// Enter კლავიშზე დაჭერით დამატება
todoInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    addTodo();
  }
});

// გვერდის ჩატვირთვისას სიის გამოტანა
renderTodos();