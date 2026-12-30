// Create a list of 10 students
const students = [
    { name: "Ram", email: "ram@gmail.com", phone: "9800000001", faculty: "BBS", batch: 2024 },
    { name: "Sita", email: "sita@gmail.com", phone: "9800000002", faculty: "BBA", batch: 2025 },
    { name: "Hari", email: "hari@gmail.com", phone: "9800000003", faculty: "BCA", batch: 2023 },
    { name: "Gita", email: "gita@gmail.com", phone: "9800000004", faculty: "CSIT", batch: 2024 },
    { name: "Amit", email: "amit@gmail.com", phone: "9800000005", faculty: "BBS", batch: 2025 },
    { name: "Nisha", email: "nisha@gmail.com", phone: "9800000006", faculty: "BBA", batch: 2023 },
    { name: "Kiran", email: "kiran@gmail.com", phone: "9800000007", faculty: "BCA", batch: 2024 },
    { name: "Bikash", email: "bikash@gmail.com", phone: "9800000008", faculty: "CSIT", batch: 2025 },
    { name: "Anita", email: "anita@gmail.com", phone: "9800000009", faculty: "BBS", batch: 2023 },
    { name: "Rita", email: "rita@gmail.com", phone: "9800000010", faculty: "BBA", batch: 2024 }];
// 1. Using map() - Convert AD batch into BS
const studentsBS = students.map(student => {
    return {
        ...student,
        batch: student.batch + 57
    };
});
console.log("Students with BS Batch:");
console.log(studentsBS);
// 2. Using filter() - Find students with BBS faculty
const bbsStudents = students.filter(student => student.faculty === "BBS");
console.log("BBS Students:");
console.log(bbsStudents);
// 3. Using sort() - Sort students by name in ascending order
const sortedStudents = [...students].sort((a, b) => {
    return a.name.localeCompare(b.name);
});
console.log("Students Sorted by Name:");
console.log(sortedStudents);
// 4. Using find() - Find a student with BBA faculty
const bbaStudent = students.find(student => student.faculty === "BBA");
console.log("Student with BBA Faculty:");
console.log(bbaStudent);
