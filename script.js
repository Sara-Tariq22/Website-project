// 1. Navigation Switcher
function showSection(id, btn) {
    document.querySelectorAll('section').forEach(section => {
        section.style.display = 'none';
    });
    
    document.getElementById(id).style.display = 'block';

    document.querySelectorAll('.nav-btn').forEach(button => button.classList.remove('active'));
    btn.classList.add('active');
}

// 2. Assignment Tracker Logic
function addTask() {
    const input = document.getElementById('taskInput');
    const taskValue = input.value.trim();

    if (taskValue === '') return;

    const listItem = document.createElement('li');
    listItem.innerHTML = `
        <span style="font-weight: 500;">${taskValue}</span>
        <button style="color:#ef4444; cursor:pointer; border:none; background:none; font-size: 1.2rem;" onclick="this.parentElement.remove()">✕</button>
    `;
    
    document.getElementById('taskList').appendChild(listItem);
    input.value = '';
}

// 3. Average Calculator Logic
function addGPARow() {
    const container = document.getElementById('gpa-rows');
    const row = document.createElement('div');
    row.className = 'gpa-row fade-in';
    row.innerHTML = `
        <input type="text" placeholder="Subject Name">
        <input type="number" class="grade-input" placeholder="Grade" oninput="calculateGPA()">
        <input type="number" class="credits" placeholder="Credits" oninput="calculateGPA()">
    `;
    container.appendChild(row);
}

function calculateGPA() {
    const gradesList = document.querySelectorAll('.grade-input');
    const creditsList = document.querySelectorAll('.credits');
    
    let totalWeightedPoints = 0;
    let totalCredits = 0;

    for (let i = 0; i < gradesList.length; i++) {
        const currentGrade = parseFloat(gradesList[i].value);
        const currentCredit = parseFloat(creditsList[i].value);

        if (!isNaN(currentGrade) && !isNaN(currentCredit)) {
            totalWeightedPoints += (currentGrade * currentCredit);
            totalCredits += currentCredit;
        }
    }

    const resultSpan = document.getElementById('gpaScore');
    if (totalCredits > 0) {
        resultSpan.innerText = (totalWeightedPoints / totalCredits).toFixed(1);
    } else {
        resultSpan.innerText = "0.0";
    }
}