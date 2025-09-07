// Dynamically create subject input fields
function createSubjectFields() {
  const num = document.getElementById("num_subjects").value;
  const container = document.getElementById("subjects");
  container.innerHTML = "";
  for (let i = 0; i < num; i++) {
    container.innerHTML += `
      <h4>Subject ${i+1}</h4>
      Name: <input type="text" name="subject_${i}" required><br>
      Theory per week: <input type="number" name="subject_${i}_theory" value="3" min="0" required><br>
      Practical per week: <input type="number" name="subject_${i}_practical" value="3" min="0" required><br><br>
    `;
  }
}

// Dynamically create faculty input fields
function createFacultyFields() {
  const num = document.getElementById("num_faculty").value;
  const container = document.getElementById("faculties");
  container.innerHTML = "";
  for (let i = 0; i < num; i++) {
    container.innerHTML += `
      <h4>Faculty ${i+1}</h4>
      Name: <input type="text" name="faculty_${i}_name" required><br>
      Number of subjects: <input type="number" name="faculty_${i}_subs" id="faculty_${i}_subs" value="1" min="1" required
         onchange="createFacultySubjects(${i})"><br>
      <div id="faculty_${i}_subjects"></div><br>
    `;
  }
}

// Dynamically add subject assignments for each faculty
function createFacultySubjects(i) {
  const num = document.getElementById(`faculty_${i}_subs`).value;
  const container = document.getElementById(`faculty_${i}_subjects`);
  container.innerHTML = "";
  for (let j = 0; j < num; j++) {
    container.innerHTML += `
      Subject ${j+1}: <input type="text" name="faculty_${i}_sub_${j}" required><br>
    `;
  }
}