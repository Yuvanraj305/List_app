let tasks = [];
let deletedTasks = [];

function showSection(sectionId, element) {
  const sections = document.querySelectorAll('.todo-app > div');
  sections.forEach(div => div.classList.remove('active-section'));
  document.getElementById(sectionId).classList.add('active-section');

  document.querySelectorAll('nav span').forEach(span => span.classList.remove('active'));
  element.classList.add('active');

  renderTasks();
}

function addTask() {
  const input = document.getElementById('taskInput');
  const text = input.value.trim();
  if (!text) return;

  const date = document.getElementById('taskDate').value || "-";
  const priority = document.getElementById('taskPriority').value || "-";

  tasks.push({ text, date, priority, completed: false });
  input.value = '';
  document.getElementById('taskDate').value = '';
  renderTasks();
  showSection('list', document.querySelector("nav span[onclick*='list']"));
}

function renderTasks() {
  const taskList = document.getElementById('taskList');
  const deletedList = document.getElementById('deletedList');
  const listEmpty = document.getElementById('listEmpty');
  const deletedEmpty = document.getElementById('deletedEmpty');

  // Clear lists
  taskList.innerHTML = '';
  deletedList.innerHTML = '';

  // Task counters
  const active = tasks.filter(t=>!t.completed).length;
  const completed = tasks.filter(t=>t.completed).length;
  document.getElementById('activeCount').textContent = `Active: ${active}`;
  document.getElementById('completedCount').textContent = `Completed: ${completed}`;

  // Render tasks
  if(tasks.length === 0) listEmpty.style.display = 'block';
  else listEmpty.style.display = 'none';

  tasks.forEach((task,index)=>{
    const li = document.createElement('li');
    li.className = task.completed ? 'completed' : '';
    li.innerHTML = `
      <input type="checkbox" ${task.completed ? 'checked' : ''} onchange="toggleComplete(${index})">
      <span>
        ${task.text} [${task.date}]
        ${task.priority ? `<span class="badge" style="background:${getPriorityColor(task.priority)}">${task.priority}</span>` : ''}
      </span>
      <button class="icon" onclick="deleteTask(${index})">🗑️</button>
    `;
    taskList.appendChild(li);
    li.style.height='0px'; li.style.opacity=0;
    const fullHeight = li.scrollHeight+'px';
    setTimeout(()=>{ li.style.height=fullHeight; li.style.opacity=1; },10);
  });

  // Deleted tasks
  if(deletedTasks.length===0) deletedEmpty.style.display='block';
  else deletedEmpty.style.display='none';

  deletedTasks.forEach((task,index)=>{
    const li = document.createElement('li');
    li.innerHTML = `<span>
      ${task.text} [${task.date}]
      ${task.priority ? `<span class="badge" style="background:${getPriorityColor(task.priority)}">${task.priority}</span>` : ''}
      </span>
      <button class="icon" onclick="restoreTask(${index})">♻️</button>`;
    deletedList.appendChild(li);
    li.style.height='0px'; li.style.opacity=0;
    const fullHeight = li.scrollHeight+'px';
    setTimeout(()=>{ li.style.height=fullHeight; li.style.opacity=1; },10);
  });
}

function getPriorityColor(priority){
  if(priority==="Easy") return "#2ecc71";
  if(priority==="Medium") return "#f1c40f";
  if(priority==="Hard") return "#e74c3c";
  return "#3498db";
}

function toggleComplete(index){
  tasks[index].completed = !tasks[index].completed;
  renderTasks();
}

function deleteTask(index){
  deletedTasks.push(tasks[index]);
  tasks.splice(index,1);
  renderTasks();
}

function restoreTask(index){
  tasks.push(deletedTasks[index]);
  deletedTasks.splice(index,1);
  renderTasks();
}



