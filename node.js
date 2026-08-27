class Student {
 
    constructor(studentID, name, course, yearLevel, email, enrollmentStatus) {
        this.studentID = studentID;
        this.name = name;
        this.course = course;
        this.yearLevel = yearLevel;
        this.enrollmentStatus = enrollmentStatus;
        this.email = email;
        this.subjects = [];
 
        this.studentType = "Student";
    }
 
    // ADD METHOD
 
    printStudentNameAndSection() {
        return `${this.name} - Section ${this.section || "Not assigned"}`;
    }
 
    displayInfo() {
        return `
            <h2>${this.name}</h2>
 
            <div class="student-info">
                <strong>Student ID:</strong>
                ${this.studentID}
            </div>
 
            <div class="student-info">
                <strong>Course:</strong>
                ${this.course}
            </div>
 
            <div class="student-info">
                <strong>Year Level:</strong>
                ${this.yearLevel}
            </div>
 
            ${this.email ? `
                <div class="student-info">
                    <strong>Email:</strong>
                    ${this.email}
                </div>
            ` : ""}
 
            <div class="student-info">
                <strong>Enrollment Status:</strong>
                ${this.enrollmentStatus}
            </div>
 
            <div class="student-info">
                <strong>Subjects:</strong>
                ${this.subjects.join(", ")}
            </div>
 
            <div class="student-type">
                Student Type: ${this.studentType}
            </div>
        `;
    }
 
    introduce() {
        return "Hi! I am " + this.name;
    }
}
 
 
// REGULAR STUDENT
 
class RegularStudent extends Student {
 
    constructor(studentID, name, course, yearLevel, email, enrollmentStatus) {
 
        super(
            studentID,
            name,
            course,
            yearLevel,
            email,
            enrollmentStatus
        );
 
        this.studentType = "Regular Student";
    }
 
    introduce() {
        return "Hi! I am " + this.name +
               ". I am a Regular Student.";
    }
}
 
 
// IRREGULAR STUDENT
 
class IrregularStudent extends Student {
 
    constructor(studentID, name, course, yearLevel, email, enrollmentStatus) {
 
        super(
            studentID,
            name,
            course,
            yearLevel,
            email,
            enrollmentStatus
        );
 
        this.studentType = "Irregular Student";
    }
 
    introduce() {
        return "Hi! I am " + this.name +
               ". I am an Irregular Student.";
    }
}
 
 
// HONOR STUDENT
 
class HonorStudent extends Student {
 
    constructor(studentID, name, course, yearLevel, email, enrollmentStatus) {
 
        super(
            studentID,
            name,
            course,
            yearLevel,
            email,
            enrollmentStatus
        );
 
        this.studentType = "Honor Student";
    }
 
    introduce() {
        return "Hi! I am " + this.name +
               ". I am an Honor Student.";
    }
}
 
 
// CREATE STUDENTS
 
const student1 = new RegularStudent(
    "2024-1004142",
    "Rayver James MacArthur",
    "BSIT-MWA",
    2,
    "Mcarthur@gmail.com",
    "Active"
);
 
const student2 = new IrregularStudent(
    "2024-1004141",
    "Elijah Shaq Baterbonai",
    "BSCS",
    2,
    "Shaqqu@gmail.com",
    "Inactive"
);
 
const student3 = new HonorStudent(
    "2024-1004143",
    "Grock Teretisa",
    "BSIT",
    3,
    "teretisa@gmail.com",
    "Active"
);
 
 
// ADD SUBJECTS
 
student1.subjects = [
    "Integrative Programming",
    "Advanced Mobile Programming",
    "Database Systems"
];
 
student2.subjects = [
    "Integrative Programming",
    "Advanced Mobile Programming",
    "Database Systems"
];
 
student3.subjects = [
    "Integrative Programming",
    "Advanced Mobile Programming",
    "Database Systems"
];
 
 
// 1. ACCESS PROPERTIES - DOT NOTATION
 
console.log(student1.name);
console.log(student1.course);
console.log(student1.email);
 
 
// 2. ACCESS PROPERTIES - BRACKET NOTATION
 
console.log(student1["name"]);
console.log(student1["course"]);
console.log(student1["email"]);
 
 
// 3. ADD A NEW PROPERTY
 
student1.section = "INF246";
student2.section = "INF231";
student3.section = "INF251";
 
console.log(student1.section);
console.log(student2.section);
console.log(student3.section);
 
 
// 4. UPDATE A PROPERTY
 
student1.yearLevel = 3;
student2.yearLevel = 4;
student3.yearLevel = 2;
 
console.log(student1.yearLevel);
console.log(student2.yearLevel);
console.log(student3.yearLevel);
 
 
// 5. DELETE A PROPERTY
delete student1.email;
 
 
// 6. ADD / USE A METHOD
console.log(student1.printStudentNameAndSection());
 
 
// 7. DESTRUCTURING
 
const {
    name,
    course,
    yearLevel
} = student2;
 
console.log(name);
console.log(course);
console.log(yearLevel);
 
 
// 8. REMOVE DURING DESTRUCTURING
 
// email is extracted separately,
// while the remaining properties are stored in studentData
 
const {
    email,
    ...studentData
} = student2;
 
console.log("Email:", email);
console.log("Remaining student data:", studentData);
 
 
// DISPLAY STUDENTS ON WEBPAGE
 
const students = [
    student1,
    student2,
    student3
];
 
const studentContainer =
    document.getElementById("studentContainer");
 
 
// Make the cards side-by-side
 
studentContainer.style.display = "flex";
studentContainer.style.justifyContent = "center";
studentContainer.style.gap = "20px";
studentContainer.style.flexWrap = "wrap";
 
 
for (let student of students) {
    const studentCard =
        document.createElement("div");
    studentCard.className = "student-card";
 
    // Make each card a fixed width
 
    studentCard.style.width = "300px";
 
 
    // Display student information
 
    studentCard.innerHTML =
        student.displayInfo() +
        `
            <div class="introduction">
                <strong>Introduction:</strong>
                <p>${student.introduce()}</p>
                <strong>Section:</strong>
                <p>${student.section || "Not assigned"}</p>
 
            </div>
        `;
 
 
    studentContainer.appendChild(studentCard);
}