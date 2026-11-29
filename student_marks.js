
// 1. Create an array of marks
let marks = [78, 45, 32, 90, 65];

// 2. Display all marks using forEach()
console.log("Original Marks:");
marks.forEach(function (mark) {
    console.log(mark);
});

// 3. Filter students who passed
let passedStudents = marks.filter(function (mark) {
    return mark >= 40;
});

// 4. Add 5 grace marks using map()
let updatedMarks = marks.map(function (mark) {
    return mark + 5;
});

// 5. Calculate average using reduce()
function calculateAverage() {
    let total = marks.reduce(function (sum, mark) {
        return sum + mark;
    }, 0);

    return total / marks.length;
}

// 6. Display all results
console.log("Original Marks: " + marks);
console.log("Passed Students: " + passedStudents);
console.log("Updated Marks: " + updatedMarks);
console.log("Average Marks: " + calculateAverage());
