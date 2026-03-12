function updateGradePoint(selectElement) {
  const gradePointInput = selectElement.nextElementSibling;
  gradePointInput.value = selectElement.value;
}

function addSubject() {
  const subjects = document.getElementById("subjects");

  const row = document.createElement("div");
  row.className = "row";

  row.innerHTML = `
    <select class="grade" onchange="updateGradePoint(this)">
      <option value="">Grade</option>
      <option value="10">O</option>
      <option value="9">A+</option>
      <option value="8">A</option>
      <option value="7">B+</option>
      <option value="6">B</option>
      <option value="5">C</option>
      <option value="0">U</option>
    </select>

    <input type="number" class="point" placeholder="Points" readonly>
    <input type="number" class="credit" placeholder="Credits">
  `;

  subjects.appendChild(row);
}

function calculateCGPA() {
  const points = document.querySelectorAll(".point");
  const credits = document.querySelectorAll(".credit");

  let totalPoints = 0;
  let totalCredits = 0;

  for (let i = 0; i < points.length; i++) {
    const p = parseFloat(points[i].value);
    const c = parseFloat(credits[i].value);

    if (!isNaN(p) && !isNaN(c)) {
      totalPoints += p * c;
      totalCredits += c;
    }
  }

  const result = document.getElementById("result");

  if (totalCredits === 0) {
    result.innerHTML = "❌ Please enter all values correctly";
  } else {
    const cgpa = (totalPoints / totalCredits).toFixed(2);
    result.innerHTML = `
      <h3>Your CGPA: ${cgpa}</h3>
      <p>Total Credits: ${totalCredits}</p>
    `;
  }
}
