export const getStudentById = (studentList, id) => {
  const student = studentList.find((st) => st.id === id);
  return student
    ? { id: student.id, name: student.name, avg: student.getAverage() }
    : null;
};

export const getTopStudents = (studentList) => {
  let max = Math.max(...studentList.map((st) => st.getAverage()));
  return studentList.filter((st) => st.getAverage() === max);
};

export const getClassAverage = (studentList) => {
  const total = studentList.reduce((sum, st) => sum + st.getAverage(), 0);
  return total / studentList.length;
};

export const getStudentsByScoreRange = (studentList, min, max) => {
  return studentList.filter((st) => {
    const avg = st.getAverage();
    return avg >= min && avg <= max;
  });
};

export const sortStudentsByName = (studentList) => {
  return [...studentList].sort((a, b) => a.name.localeCompare(b.name));
};
