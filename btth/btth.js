import {
  getStudentById,
  getTopStudents,
  getClassAverage,
  getStudentsByScoreRange,
  sortStudentsByName,
} from "./help-function.js";

class Student {
  constructor(id, name, age, scores) {
    this.id = id;
    this.name = name;
    this.age = age;
    this.scores = scores;
  }

  getAverage() {
    const sum = this.scores.reduce((a, b) => a + b, 0);
    return this.scores.length ? sum / this.scores.length : 0;
  }
}

const studentList = [
  new Student("S001", "Trang", 20, [8, 9, 7]),
  new Student("S002", "An", 21, [9, 9, 9]),
  new Student("S003", "Binh", 22, [6, 7, 6]),
  new Student("S004", "Hanh", 20, [10, 9, 10]),
  new Student("S005", "Linh", 23, [7, 8, 7]),
];

console.log(getStudentById(studentList, "S003"));
console.log(getTopStudents(studentList));
console.log("Class Average:", getClassAverage(studentList));
console.log("From 7.5 to 9:", getStudentsByScoreRange(studentList, 7.5, 9));
console.log("Sorted by name:", sortStudentsByName(studentList));
