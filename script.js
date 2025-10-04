function calculateGrade() {
  let totalMarks = 0;
  let numberOfSubjects = 5;

  for (let i = 1; i <= numberOfSubjects; i++) {
    let mark = prompt(`Enter marks for subject ${i}:`);
    mark = Number(mark);

    // Validate input
    if (isNaN(mark) || mark < 0 || mark > 100) {
      alert("Please enter a valid number between 0 and 100.");
      return;
    }

    totalMarks += mark;
  }

  let average = totalMarks / numberOfSubjects;
  let grade = "";

  if (average >= 90) {
    grade = "A+";
  } else if (average >= 80) {
    grade = "A";
  } else if (average >= 70) {
    grade = "B";
  } else if (average >= 60) {
    grade = "C";
  } else if (average >= 50) {
    grade = "D";
  } else {
    grade = "F";
  }

  alert(
    `Total Marks: ${totalMarks}\nAverage Marks: ${average.toFixed(
      2
    )}\nGrade: ${grade}`
  );
}
