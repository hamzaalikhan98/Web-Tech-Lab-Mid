let tasks = [];

// Part c: Rendering Task Table[cite: 1]
const renderTable = (data = tasks) => {
    const tbody = document.getElementById('taskTableBody');
    const msg = document.getElementById('noTasksMsg');
    tbody.innerHTML = '';

    if (data.length === 0) {
        msg.style.display = 'block';
        return;
    }
    
    msg.style.display = 'none';
    data.forEach((task, index) => {
        // ES6 Destructuring[cite: 1]
        const { name, subject, date } = task;
        const row = `
            <tr>
                <td>${index + 1}</td>
                <td>${name}</td>
                <td><span class="badge">${subject}</span></td>
                <td>${date}</td>
                <td><button onclick="deleteTask(${index})" style="color:red; border:none; background:none; cursor:pointer;"><i class="fa-solid fa-trash"></i></button></td>
            </tr>
        `;
        tbody.innerHTML += row;
    });
};

// Form Submission[cite: 1]
document.getElementById('taskForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const newTask = {
        name: document.getElementById('taskName').value,
        subject: document.getElementById('subject').value,
        date: document.getElementById('dueDate').value
    };
    tasks.push(newTask);
    renderTable();
    e.target.reset();
});

// Part e: Filter & Sort[cite: 1]
document.getElementById('filterSubject').addEventListener('change', (e) => {
    const val = e.target.value;
    const filtered = val === 'all' ? tasks : tasks.filter(t => t.subject === val);
    renderTable(filtered);
});

document.getElementById('sortBtn').addEventListener('click', () => {
    const sorted = [...tasks].sort((a, b) => new Date(a.date) - new Date(b.date));
    renderTable(sorted);
});

// Part d: API Implementation (Matching image logic)[cite: 1]
document.getElementById('fetchApiBtn').addEventListener('click', async () => {
    const grid = document.getElementById('apiGrid');
    const status = document.getElementById('apiStatus');
    grid.innerHTML = 'Loading...';

    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/todos?_limit=8');
        const data = await response.json();
        
        grid.innerHTML = '';
        status.style.display = 'block';
        document.getElementById('count').innerText = data.length;

        data.forEach((item, idx) => {
            const card = document.createElement('div');
            card.className = 'api-card';
            const statusHtml = item.completed 
                ? '<span class="status-completed">✔ Completed</span>' 
                : '<span class="status-pending">✖ Pending</span>';
            
            card.innerHTML = `
                <strong style="color:#1e2a78">Task #${idx + 1}</strong>
                <p style="font-size:0.85rem; margin:10px 0;">${item.title}</p>
                ${statusHtml}
            `;
            grid.appendChild(card);
        });
    } catch (err) {
        grid.innerHTML = 'Failed to fetch data.';
    }
});

function deleteTask(idx) {
    tasks.splice(idx, 1);
    renderTable();
}