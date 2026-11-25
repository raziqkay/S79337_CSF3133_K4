// ===== ERRORS FOUND AND FIXED =====
// Error 1 (grade.html, Line 9): onsubmit="checkMark()" has no "return", so the
// form still submitted and reloaded the page (result disappeared).
// Fixed: onsubmit="return checkMark()".
// Error 2 (grade.html, Line 17): showtable() does not exist; JavaScript is
// case-sensitive. Fixed: showTable().
// Error 3 (grade.html, Line 19): script file is grades.js but the file is
// grade.js, so nothing loaded. Fixed: src="grade.js".
// Error 4 (grade.js, Line 5): name = "" is an assignment, not a comparison.
// Fixed: name.trim() === "".
// Error 5 (grade.js, Line 9): isNan is not a function. Fixed: isNaN.
// Error 6 (grade.js, Line 14): mark < 0 && mark > 100 can never be true.
// Fixed: mark < 0 || mark > 100.
// Error 7 (grade.js, Line 28): getElementByID is wrong. Fixed: getElementById.
// Error 8 (grade.js, Line 30): style.colour is not a property.
// Fixed: style.color.
// Error 9 (grade.js, Line 31): return true lets the form submit and reload the
// page, so the result disappears. Fixed: return false.
// Error 10 (grade.js, Line 38): loop starts at i = 1, so grade "A" (index 0)
// is skipped. Fixed: i = 0.
// Error 11 (grade.js, Line 42): innerHtml is wrong. Fixed: innerHTML.
// ---------- checkMark(): validate input and show the grade ----------
function checkMark() {
    let name = document.forms["gradeForm"]["name"].value;
    let mark = document.forms["gradeForm"]["mark"].value;

    if (name.trim() === "") {
        alert("Name must be filled out.");
        return false;
    }
// Extension 5: empty mark check (must come before isNaN, because
// isNaN("") is false)
    if (mark.trim() === "") {
        alert("Mark field cannot be empty.");
        return false;
    }
// Validate numeric value (Error 5 fixed)
    if (isNaN(mark)) {
        alert("Please enter a valid numeric value.");
        return false;
    }
    mark = parseInt(mark);
// Validate range (Error 6 fixed)
    if (mark < 0 || mark > 100) {
        alert("Mark must be between 0 and 100.");
        return false;
    }
// Decide the grade
    let grade;
    if (mark >= 80) {
        grade = "A";
    } else if (mark >= 65) {
        grade = "B";
    } else if (mark >= 50) {
        grade = "C";
    } else {
        grade = "F";
    }
// Show the result (Errors 7 and 8 fixed)
    let resultBox = document.getElementById("result");
    resultBox.innerHTML = name + " got grade " + grade;
// Extension 6: colour by grade
    if (grade === "A" || grade === "B") {
        resultBox.style.color = "green";
    } else if (grade === "C") {
        resultBox.style.color = "orange";
    } else {
        resultBox.style.color = "red";
    }
// Extension 8: date and time the grade was checked
    document.getElementById("checkedOn").innerHTML = "Checked on: " + new Date();
// Error 9 fixed: return false so the page is not reloaded
    return false;
}
// ---------- Extension 7: put a random whole number 0-100 in the mark field ----------
function randomMark() {
    let random = Math.floor(Math.random() * 101);
    document.getElementById("mark").value = random;
    }
// ---------- showTable(): build the grade table with a for loop ----------
function showTable() {
    let grades = ["A", "B", "C", "F"];
    let ranges = ["80-100", "65-79", "50-64", "0-49"];
    let tableHTML = "<table class='gradeTable'>";
    tableHTML += "<tr><th>Grade</th><th>Mark range</th></tr>"; // header row
    for (let i = 0; i < grades.length; i++) { // Error 10 fixed
        tableHTML += "<tr><td>" + grades[i] + "</td><td>" + ranges[i] +
        "</td></tr>";
    }
    tableHTML += "</table>";
    document.getElementById("tableContainer").innerHTML = tableHTML;
}