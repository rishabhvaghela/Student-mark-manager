console.log('Script loaded successfully.');
// Get references to the input fields and buttons
const studentName = document.getElementById('studentName');
const studentMark = document.getElementById('studentMark');
const addStudentButton = document.getElementById('addStudent');
const studentList = document.getElementById('studentsTable').getElementsByTagName('tbody')[0];
let Grade
let Status

// Initialize an empty array to store students and load any existing students from local storage and render the table
const students = [];
loadStudentsFromLocalStorage();
renderTable();

// Add event listener to the "Add Student" button
addStudentButton.addEventListener('click', () => {

    const name = studentName.value.trim();
    const mark = parseFloat(studentMark.value.trim());

    studentGrade(mark);
    studentStatus(mark);

    let grade = Grade;
    let status = Status;

    if (name && !isNaN(mark)) {
        const student = { name, mark, grade, status };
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
        const gradeCell = document.createElement('td')
        const statusCell= document.createElement('td')
        const deleteCell = document.createElement('td');
        const deleteButton = document.createElement('button');

        nameCell.textContent = students[i].name;
        markCell.textContent = students[i].mark;
        gradeCell.textContent = students[i].grade;
        statusCell.textContent = students[i].status;
        
        deleteButton.textContent = 'Remove';
        deleteButton.onclick = () => deleteStudent(i);
        deleteCell.appendChild(deleteButton);

        tableRow.appendChild(nameCell);
        tableRow.appendChild(markCell);
        tableRow.appendChild(gradeCell);
        tableRow.appendChild(statusCell);
        tableRow.appendChild(deleteCell);

        studentList.appendChild(tableRow);
        studentName.value = '';
        studentMark.value = '';
    }
}

function studentGrade(mark) {
    if (mark >= 85) {
        Grade = 'A';
    }
    else if (mark >= 75) {
        Grade = 'B';
    }
    else if (mark >= 65) {
        Grade = "C";
    }
    else if (mark >= 50) {
        Grade = "D";
    }
    else if (mark >= 35) {
        Grade = "E";
    }
    else {
        Grade = 'F';
    }
}

console.log(studentGrade())

function studentStatus(mark) {
    if (mark >= 35) {
        Status = 'Pass';
    }
    else {
        Status = 'Fail';
    }
}

console.log(studentStatus());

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