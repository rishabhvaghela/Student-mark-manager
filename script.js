console.log('Script loaded successfully.');
// Get references to the input fields and buttons
const studentName = document.getElementById('studentName');
const studentMark = document.getElementById('studentMark');
const addStudentButton = document.getElementById('addStudent');
const studentList = document.getElementById('studentsTable').getElementsByTagName('tbody')[0];

// Initialize an empty array to store students and load any existing students from local storage and render the table
const students = [];
loadStudentsFromLocalStorage();
renderTable();

// Add event listener to the "Add Student" button
addStudentButton.addEventListener('click', () => {
    const name = studentName.value.trim();
    const mark = parseFloat(studentMark.value.trim());

    if (name && !isNaN(mark)) {
        const student = { name, mark };
        students.push(student);
        saveStudentsToLocalStorage();
        renderTable();
        console.log('Student added:', student);
    }
});

// Function to render the student table
function renderTable() {
    studentList.innerHTML = '';
    for (let i = 0; i < students.length; i++) {
        const tableRow = document.createElement('tr');
        const nameCell = document.createElement('td');
        const markCell = document.createElement('td');
        const deleteCell = document.createElement('td');
        const deleteButton = document.createElement('button');
        nameCell.textContent = students[i].name;
        markCell.textContent = students[i].mark;
        deleteButton.textContent = 'Remove';
        deleteButton.onclick = () => deleteStudent(i);
        deleteCell.appendChild(deleteButton);
        tableRow.appendChild(nameCell);
        tableRow.appendChild(markCell);
        tableRow.appendChild(deleteCell);
        studentList.appendChild(tableRow);
        studentName.value = '';
        studentMark.value = '';
    }
}

// Function to delete a student from the list
function deleteStudent(index) {
    students.splice(index, 1);
    saveStudentsToLocalStorage();
    renderTable();
}

// Function to save students to local storage
function saveStudentsToLocalStorage() {
    localStorage.setItem('students', JSON.stringify(students));
}

// Function to load students from local storage
function loadStudentsFromLocalStorage() {
    const storedStudents = localStorage.getItem('students');
    if (storedStudents) {
        const parsedStudents = JSON.parse(storedStudents);
        students.push(...parsedStudents);
    }
}