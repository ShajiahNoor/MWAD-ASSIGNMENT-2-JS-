/////////// Chapter 1: Alerts ///////////
// Task 1 //
alert("Assalam-o-Alaikum! Welcome to my JavaScript Project.");

// Task 2 //
// alert("Invalid PIN! Please try again.");

// Task 3 //
// alert("Learning JavaScript...\nStep by Step!");

// Task 4 //
// alert("Welcome to Web Development...");
// alert("Let's start coding!");

// Task 5 //
// console.log("Hello! I am running JavaScript inside the browser console.");


/////////// Chapter 2: Variables for Strings ///////////
// Task 1 //
// var developerUsername;

// Task 2 //
// var developerName = "Zainab Fatima";

// Task 3 //
// var welcomeMsg = "Hello JavaScript World";
// alert(welcomeMsg);

// Task 4 //
// var internName = "Zainab Fatima";
// var internAge = "20 Years Old";
// var skillTrack = "Frontend Development";
// alert(internName);
// alert(internAge);
// alert(skillTrack);

// Task 5 //
// var wordPattern = "CODING\nCODIN\nCODI\nCOD\nCO\nC";
// alert(wordPattern);

// Task 6 //
// var contactEmail = "zainab.dev@example.com";
// alert("You can contact me at " + contactEmail);

// Task 7 //
// var referenceBook = "A Smarter Way to Learn JavaScript";
// alert("I am practicing chapters from " + referenceBook);

// Task 8 //
// document.write("<h3>Chapter 2</h3>Yay! I can display text on the webpage using JavaScript.<br><br>");

// Task 9 //
// var borderDesign = "===*** HAPPY CODING ***===";
// alert(borderDesign);
// document.write(borderDesign);


/////////// Chapter 3: Variables for Numbers ///////////
// Task 1 //
// var totalCourses = 6;
// alert("I have enrolled in " + totalCourses + " online courses");

// Task 2 //
// var loginStreak = 21;
// alert("You have logged in for " + loginStreak + " consecutive days");

// Task 3 //
// var graduationYear = 2027;
// document.write("My expected graduation year is " + graduationYear + "<br>");
// document.write("Data type of my variable is " + typeof graduationYear);

// Task 4 //
// var customerName = "Hamza Ali";
// var bookTitle = "JavaScript Guide";
// var orderQty = 3;
// document.write("<b>" + customerName + "</b> ordered " + orderQty + " <b>" + bookTitle + "(s)</b> from BookWorld Store");


/////////// Chapter 4: Variable Names: Legal & Illegal ///////////
// Task 1 //
// var laptopBrand, processorModel, ramSize;

// Task 2 //
// 5 Legal Variable Names
// var userCity;
// var batch2026;
// var _accountBalance;
// var $discountPrice;
// var moduleName;

// 5 Illegal Variable Names
// var 1stRank;
// var user-city;
// var full address;
// var @username;
// var function;

// Task 3 //
// document.write("<h3>Rules for naming JS variables</h3>");
// document.write("Variable names can only contain letters, numbers, $ and _. For example: $price_1stItem<br><br>");
// document.write("Variable names must begin with a letter, $ or _. For example: $total, _count or item<br><br>");
// document.write("Variable names are case sensitive<br><br>");
// document.write("Variable names should not be JS keywords");


/////////// Chapter 5: Math Expressions: Familiar Operators ///////////
// Task 1 // Addition of two numbers
// var itemA = 12;
// var itemB = 8;
// var totalItems = itemA + itemB;
// document.write("Sum of " + itemA + " and " + itemB + " is " + totalItems);

// Task 2 // Subtraction, Multiplication, Division & Modulus
// var val1 = 20;
// var val2 = 6;
// document.write("Subtraction: " + (val1 - val2) + "<br>");
// document.write("Multiplication: " + (val1 * val2) + "<br>");
// document.write("Division: " + (val1 / val2) + "<br>");
// document.write("Modulus (Remainder): " + (val1 % val2));

// Task 3 // Increment, Decrement & Remainder
// var points;
// document.write("Value after variable declaration is: " + points + "<br>");
// points = 10;
// document.write("Initial value: " + points + "<br>");
// points++;
// document.write("Value after increment is: " + points + "<br>");
// points = points + 9;
// document.write("Value after addition is: " + points + "<br>");
// points--;
// document.write("Value after decrement is: " + points + "<br>");
// var leftOver = points % 4;
// document.write("The remainder is: " + leftOver);

// Task 4 // Bus Ticket Cost
// var farePerSeat = 450;
// var totalSeats = 4;
// var totalFare = farePerSeat * totalSeats;
// document.write("Total cost to buy " + totalSeats + " bus tickets is " + totalFare + " PKR");

// Task 5 // Multiplication Table using for loop
// var tableNum = 6;
// document.write("<h3>Table of " + tableNum + "</h3>");
// for (var i = 1; i <= 10; i++) {
//     document.write(tableNum + " x " + i + " = " + (tableNum * i) + "<br>");
// }

// Task 6 // Temperature Converter
// var celsiusTemp = 30;
// var toFahrenheit = (celsiusTemp * 9 / 5) + 32;
// document.write(celsiusTemp + "°C is " + toFahrenheit + "°F<br>");
// var fahrenheitVal = 86;
// var toCelsius = (fahrenheitVal - 32) * 5 / 9;
// document.write(fahrenheitVal + "°F is " + toCelsius + "°C");

// Task 7 // Stationery Cart
// var notebookPrice = 300;
// var notebookQty = 4;
// var penPrice = 50;
// var penQty = 6;
// var deliveryFee = 150;
// var grandTotal = (notebookPrice * notebookQty) + (penPrice * penQty) + deliveryFee;
// document.write("<h2>Stationery Cart</h2>");
// document.write("Price of Notebook is " + notebookPrice + "<br>");
// document.write("Quantity of Notebooks is " + notebookQty + "<br>");
// document.write("Price of Pen is " + penPrice + "<br>");
// document.write("Quantity of Pens is " + penQty + "<br>");
// document.write("Delivery Fee: " + deliveryFee + "<br><br>");
// document.write("Total cost of your order is " + grandTotal);

// Task 8 // Quiz Result Sheet
// var maxMarks = 500;
// var scoredMarks = 425;
// var resultPercent = (scoredMarks / maxMarks) * 100;
// document.write("<h2>Quiz Result Sheet</h2>");
// document.write("Total marks: " + maxMarks + "<br>");
// document.write("Marks obtained: " + scoredMarks + "<br>");
// document.write("Percentage: " + resultPercent + "%");

// Task 9 // Currency in PKR
// var pkrAmount = (15 * 278) + (20 * 74);
// document.write("<h2>Currency in PKR</h2>");
// document.write("Total Currency in PKR: " + pkrAmount);

// Task 10 // Arithmetic Sequence
// var startNum = 8;
// var calcResult = ((startNum + 4) * 5) / 2;
// document.write("Result: " + calcResult);

// Task 11 // Experience Calculator
// var thisYear = 2026;
// var joinedYear = 2021;
// var exp1 = thisYear - joinedYear;
// var exp2 = exp1 - 1;
// document.write("<h2>Experience Calculator</h2>");
// document.write("Current Year: " + thisYear + "<br>");
// document.write("Joining Year: " + joinedYear + "<br>");
// document.write("They have either " + exp2 + " or " + exp1 + " years of experience");

// Task 12 // Circle Geometry
// var circleRadius = 14;
// var piVal = 3.142;
// var circumferenceVal = 2 * piVal * circleRadius;
// var areaVal = piVal * circleRadius * circleRadius;
// document.write("<h2>Circle Geometry</h2>");
// document.write("Radius of circle: " + circleRadius + "<br>");
// document.write("The circumference is: " + circumferenceVal + "<br>");
// document.write("The area is: " + areaVal);

// Task 13 // Monthly Coffee Supply Calculator
// var favDrink = "iced coffee";
// var ageNow = 20;
// var targetAge = 60;
// var cupsPerDay = 2;
// var totalCups = (targetAge - ageNow) * 365 * cupsPerDay;
// document.write("<h2>Coffee Supply Calculator</h2>");
// document.write("Favourite Drink: " + favDrink + "<br>");
// document.write("Current age: " + ageNow + "<br>");
// document.write("Estimated Age: " + targetAge + "<br>");
// document.write("Cups per day: " + cupsPerDay + "<br>");
// document.write("You will need " + totalCups + " cups of " + favDrink + " until the age of " + targetAge);


/////////// Chapter 6: Math Expressions: Unfamiliar Operators ///////////
// Task 1 // Increment and Decrement
// var x = 15;
// document.write("Result:<br>");
// document.write("The value of x is: " + x + "<br>");
// document.write("..................................<br><br>");
// document.write("The value of ++x is: " + (++x) + "<br>");
// document.write("Now the value of x is: " + x + "<br><br>");
// document.write("The value of x++ is: " + (x++) + "<br>");
// document.write("Now the value of x is: " + x + "<br><br>");
// document.write("The value of --x is: " + (--x) + "<br>");
// document.write("Now the value of x is: " + x + "<br><br>");
// document.write("The value of x-- is: " + (x--) + "<br>");
// document.write("Now the value of x is: " + x);


/////////// Chapter 7: Math Expressions: Eliminating Ambiguity ///////////
// Task 1 // Step-by-step operator precedence
// var p = 3, q = 2;
// var finalOutput = --p - --q + ++q + q--;
// document.write("p is: " + p + "<br>");
// document.write("q is: " + q + "<br>");
// document.write("finalOutput is: " + finalOutput);


/////////// Chapter 8: Concatenating Text Strings ///////////
// Task 1 // Combine strings into a welcome banner
// var userFirst = "Zainab";
// var userLast = "Fatima";
// var fullGreeting = "Hello, " + userFirst + " " + userLast + "! Welcome to JS Coding.";
// alert(fullGreeting);


/////////// Chapter 9: Prompts ///////////
// Task 1 // Take user name and greet
// var visitorName = prompt("Enter your full name:");
// alert("Assalam-o-Alaikum " + visitorName + "! Have a productive day.");

// Task 2 // Multiplication Table from user input
// var userTable = prompt("Enter a number for multiplication table:");
// if (userTable === "" || userTable === null) {
//     userTable = 7;
// }
// userTable = Number(userTable);
// document.write("<h2>Multiplication Table of " + userTable + "</h2>");
// for (var i = 1; i <= 10; i++) {
//     document.write(userTable + " x " + i + " = " + (userTable * i) + "<br>");
// }

// Task 3 // 3 Subjects Marks Table
// var sub1 = prompt("Enter first subject name:");
// var sub2 = prompt("Enter second subject name:");
// var sub3 = prompt("Enter third subject name:");
// var maxPerSub = 100;
// var score1 = Number(prompt("Enter marks in " + sub1 + ":"));

// var score2 = Number(prompt("Enter marks in " + sub2 + ":"));
// var score3 = Number(prompt("Enter marks in " + sub3 + ":"));
// var totalObtained = score1 + score2 + score3;
// var grandMax = maxPerSub * 3;
// document.write("Result Card");
// document.write("");
// document.write("SubjectTotalObtainedPercentage");
// document.write("" + sub1 + "100" + score1 + "" + ((score1 / maxPerSub) * 100) + "%");
// document.write("" + sub2 + "100" + score2 + "" + ((score2 / maxPerSub) * 100) + "%");
// document.write("" + sub3 + "100" + score3 + "" + ((score3 / maxPerSub) * 100) + "%");
// document.write("Total" + grandMax + "" + totalObtained + "" + ((totalObtained / grandMax) * 100) + "%");
// document.write("");
/////////// Chapter 10: if statements ///////////
// Task 1 // City Welcome
// var userCity = prompt("Enter your city name:");
// if (userCity === "Lahore") {
//     alert("Welcome to the Heart of Pakistan!");
// }
// Task 2 // Battery Low Check
// var batteryLevel = Number(prompt("Enter your phone battery percentage:"));
// if (batteryLevel < 20) {
//     alert("Low Battery! Please connect your charger.");
// }
/////////// Chapter 11: Comparison Operators ///////////
// Task 1 // Condition Testing
// var numCheck = 10;
// if (++numCheck === 11) {
//     alert("Pre-increment condition is true!");
// }
// var itemA = 1500;
// var itemB = 500;
// var sumCost = itemA + itemB;
// if (sumCost === itemB + itemA) {
//     alert("Both totals match!");
// }

/////////// Chapter 12: if...else and else if statements ///////////
// Task 1 // Traffic Signal
// var lightColor = prompt("Enter signal light color (Red, Yellow, Green):");
// if (lightColor === "Red") {
//     alert("Stop your vehicle!");
// } else if (lightColor === "Yellow") {
//     alert("Start engine and get ready!");
// } else if (lightColor === "Green") {
//     alert("Drive safely now!");
// }

// Task 2 // Larger Integer
// var firstInt = Number(prompt("Enter first integer:"));
// var secondInt = Number(prompt("Enter second integer:"));
// if (firstInt > secondInt) {
//     document.write(firstInt + " is larger.");
// } else if (secondInt > firstInt) {
//     document.write(secondInt + " is larger.");
// } else {
//     document.write("Both integers are equal.");
// }

// Task 3 // Positive, Negative or Zero
// var checkNum = Number(prompt("Enter any number:"));
// if (checkNum > 0) {
//     document.write("The number is Positive.");
// } else if (checkNum < 0) {
//     document.write("The number is Negative.");
// } else {
//     document.write("The number is Zero.");
// }

// Task 4 // Even or Odd
// var numEvenOdd = Number(prompt("Enter a number to check Even or Odd:"));
// if (numEvenOdd % 2 === 0) {
//     alert("The number is Even");
// } else {
//     alert("The number is Odd");
// }

// Task 5 // Simple Calculator
// var valA = Number(prompt("Enter first number:"));
// var valB = Number(prompt("Enter second number:"));
// var operatorSign = prompt("Enter operation (+, -, *, /, %):");
// var calcAnswer;
// if (operatorSign === "+") {
//     calcAnswer = valA + valB;
// } else if (operatorSign === "-") {
//     calcAnswer = valA - valB;
// } else if (operatorSign === "*") {
//     calcAnswer = valA * valB;
// } else if (operatorSign === "/") {
//     calcAnswer = valA / valB;
// } else if (operatorSign === "%") {
//     calcAnswer = valA % valB;
// }
// document.write("<h2>Simple Calculator</h2>");
// document.write("Result: " + calcAnswer);


/////////// Chapter 13: Testing Sets of Conditions ///////////
// Task 1 // Character Identification (ASCII)
// var inputChar = prompt("Enter a single character:");
// var charCode = inputChar.charCodeAt(0);
// if (charCode >= 48 && charCode <= 57) {
//     document.write("The input is a number.");
// } else if (charCode >= 65 && charCode <= 90) {
//     document.write("The input is an uppercase letter.");
// } else if (charCode >= 97 && charCode <= 122) {
//     document.write("The input is a lowercase letter.");
// } else {
//     document.write("The input is a special symbol.");
// }

// Task 2 // Vowel Check
// var letter = prompt("Enter a single alphabet letter:");
// if (
//     letter === "a" || letter === "e" || letter === "i" || letter === "o" || letter === "u" ||
//     letter === "A" || letter === "E" || letter === "I" || letter === "O" || letter === "U"
// ) {
//     document.write("true (It is a Vowel)");
// } else {
//     document.write("false (Not a Vowel)");
// }

// Task 3 // 24-Hour Clock Greeting
// var clockTime = Number(prompt("Enter time in 24-hour format (e.g. 1430):"));
// if (clockTime >= 0 && clockTime < 1200) {
//     document.write("Good morning!");
// } else if (clockTime >= 1200 && clockTime < 1700) {
//     document.write("Good afternoon!");
// } else if (clockTime >= 1700 && clockTime < 2100) {
//     document.write("Good evening!");
// } else if (clockTime >= 2100 && clockTime <= 2359) {
//     document.write("Good night!");
// } else {
//     document.write("Invalid time entered!");
// }


/////////// Chapter 14: if statements nested ///////////
// Task 1 // Password & Account Verification
// var savedPass = "dev2026";
// var typedPass = prompt("Enter your portal password:");
// if (typedPass === "" || typedPass === null) {
//     alert("Please enter your password");
// } else {
//     if (typedPass === savedPass) {
//         alert("Correct! Access granted to Student Portal.");
//     } else {
//         alert("Incorrect password. Try again.");
//     }
// }

// Task 2 // Exam Eligibility Check
// var attendancePercent = 82;
// var feeCleared = true;
// if (feeCleared === true) {
//     if (attendancePercent >= 75) {
//         document.write("Eligible for Final Exams!");
//     } else {
//         document.write("Short attendance. Not eligible.");
//     }
// } else {
//     document.write("Please clear your semester dues first.");
// }


/////////// Chapter 15: Arrays ///////////
// Task 1 // Empty Literal Array
// var bookList = [];

// Task 2 // Empty Object Array
// var bookListObj = new Array();

// Task 3 // Strings Array
// var teamMembers = ["Zainab", "Bilal", "Hina", "Usman"];

// Task 4 // Numbers Array
// var quizScores =;

// Task 5 // Boolean Array
// var taskStatus = [true, false, true, true];

// Task 6 // Mixed Array
// var profileData = ["Zainab", 20, true, "Lahore"];

// Task 7 // Degrees List
// var degrees = ["Matric", "Intermediate", "BSCS", "BBA", "MSCS", "PhD"];
// document.write("<h2>Available Degrees:</h2>");
// for (var i = 0; i < degrees.length; i++) {
//     document.write((i + 1) + ") " + degrees[i] + "<br>");
// }

// Task 8 // Student Marks & Percentage
// var pupils = ["Ayesha", "Omar", "Zara"];
// var marksList =;
// var maxTotal = 500;
// for (var i = 0; i < pupils.length; i++) {
//     var percentScore = (marksList[i] / maxTotal) * 100;
//     document.write("Score of " + pupils[i] + " is " + marksList[i] + ". Percentage: " + percentScore + "%<br>");
// }


/////////// Chapter 16: Arrays: Adding and Removing Elements ///////////
// Task 1 (a) // Add gadget at beginning
// var gadgets = ["Laptop", "Tablet", "Smartwatch"];
// document.write("Original Array: " + gadgets + "<br>");
// var startGadget = prompt("Which gadget do you want to add at the beginning?");
// gadgets.unshift(startGadget);
// document.write("Updated Array: " + gadgets);

// Task 1 (b) // Add gadget at end
// var gadgets = ["Laptop", "Tablet", "Smartwatch"];
// var endGadget = prompt("Which gadget do you want to add at the end?");
// gadgets.push(endGadget);
// document.write("Updated Array: " + gadgets);

// Task 1 (c) // Add two gadgets at beginning
// var gadgets = ["Laptop", "Tablet", "Smartwatch"];
// gadgets.unshift("Earbuds", "Keyboard");
// document.write("Updated Array: " + gadgets);

// Task 1 (d) // Delete first gadget
// var gadgets = ["Laptop", "Tablet", "Smartwatch"];
// gadgets.shift();
// document.write("Updated Array: " + gadgets);

// Task 1 (e) // Delete last gadget
// var gadgets = ["Laptop", "Tablet", "Smartwatch"];
// gadgets.pop();
// document.write("Updated Array: " + gadgets);

// Task 2 // FIFO (Queue)
// var printQueue = [];
// printQueue.push("Page 1");
// printQueue.push("Page 2");
// printQueue.push("Page 3");
// document.write("Queue: " + printQueue + "<br>");
// document.write("First Out: " + printQueue.shift() + "<br>");
// document.write("Second Out: " + printQueue.shift() + "<br>");
// document.write("Third Out: " + printQueue.shift());

// Task 3 // LIFO (Stack)
// var browserHistory = [];
// browserHistory.push("Home");
// browserHistory.push("Courses");
// browserHistory.push("Profile");
// document.write("History: " + browserHistory + "<br>");
// document.write("Last Visited: " + browserHistory.pop() + "<br>");
// document.write("Previous: " + browserHistory.pop() + "<br>");
// document.write("First: " + browserHistory.pop());


/////////// Chapter 17: Arrays: Removing, Inserting, and Extracting Elements ///////////
// Task 1 // Insert at specific index using splice
// var subjects = ["Math", "Physics", "Chemistry"];
// var insertIdx = Number(prompt("At which index do you want to add a subject?"));
// var newSub = prompt("Enter the subject name:");
// subjects.splice(insertIdx, 0, newSub);
// document.write("Updated Subjects: " + subjects);

// Task 2 // Delete from specific index using splice
// var subjects = ["Math", "Physics", "Chemistry", "Biology", "English"];
// var delIdx = Number(prompt("Enter index number to delete from:"));
// var delCount = Number(prompt("How many subjects to delete?"));
// subjects.splice(delIdx, delCount);
// document.write("Updated Subjects: " + subjects);

// Task 3 // Sort scores in ascending order
// var testScores =;
// document.write("Original Scores: " + testScores + "<br>");
// testScores.sort(function(a, b) {
//     return a - b;
// });
// document.write("Sorted Scores: " + testScores);

// Task 4 // Extract elements using slice
// var pakCities = ["Karachi", "Lahore", "Islamabad", "Multan", "Faisalabad"];
// var capitalCities = pakCities.slice(1, 4);
// document.write("All Cities: " + pakCities + "<br>");
// document.write("Selected Cities: " + capitalCities);

// Task 5 // Join array into a single string
// var sentenceParts = ["JavaScript ", "is ", "fun ", "to ", "learn!"];
// var completeSentence = sentenceParts.join("");
// document.write("Combined String: " + completeSentence);


// Chapter 15 - Task 4 (Numbers Array) //
// var quizScores = new Array(15, 25, 35, 45, 50);

// Chapter 15 - Task 8 (Student Marks & Percentage) //
// var marksList = new Array(380, 410, 465);

// Chapter 17 - Task 3 (Sort Scores) //
// var testScores = new Array(410, 190, 495, 250);

// Chapter 19 - Task 2 (Find Largest Number) //
// var marksArray = new Array(34, 67, 89, 95, 21);

// Chapter 19 - Task 3 (Find Smallest Number) //
// var pricesArray = new Array(45, 82, 19, 64, 30);

// Chapter 20 - Task 2 (Matrix Display using Nested Loop) //
// var numberGrid = new Array(
//     new Array(1, 2, 3, 4),
//     new Array(5, 6, 7, 8),
//     new Array(9, 1, 2, 3)
// );


/////////// Chapter 18: for loops ///////////
// Task 1 // Counting 1 to 10
// for (var i = 1; i <= 10; i++) {
//     document.write(i + "<br>");
// }

// Task 2 // Custom Multiplication Table
// var tableNum = Number(prompt("Enter a number for multiplication table:"));
// var tableLen = Number(prompt("Enter length of multiplication table:"));
// document.write("<h2>Multiplication table of " + tableNum + "</h2>");
// for (var i = 1; i <= tableLen; i++) {
//     document.write(tableNum + " x " + i + " = " + (tableNum * i) + "<br>");
// }

// Task 3 // Print Array Items with Index
// var dryFruits = ["almond", "walnut", "cashew", "pistachio", "raisin"];
// for (var i = 0; i < dryFruits.length; i++) {
//     document.write("Element at index " + i + " is " + dryFruits[i] + "<br>");
// }

// Task 4 // Number Series
// a. Counting 1 to 15
// document.write("<h3>Counting:</h3>");
// for (var i = 1; i <= 15; i++) { document.write(i + ", "); }
// b. Reverse Counting 10 to 1
// document.write("Reverse Counting:");
// for (var i = 10; i >= 1; i--) { document.write(i + ", "); }
// c. Even 0 to 20
// document.write("Even:");
// for (var i = 0; i <= 20; i += 2) { document.write(i + ", "); }
// d. Odd 1 to 19
// document.write("Odd:");
// for (var i = 1; i <= 19; i += 2) { document.write(i + ", "); }
// e. Series 2k to 20k
// document.write("Series:");
// for (var i = 2; i <= 20; i += 2) { document.write(i + "k, "); }
// Task 5 // Multiples of 5 from 1 to 100
// document.write("Multiples of 5:");
// for (var i = 5; i <= 100; i += 5) {
//     document.write(i + ", ");
// }
/////////// Chapter 19: for loops: Flags, Booleans, Array Length, and Breaks ///////////
// Task 1 // Search Item in Stationery Shop
// var shopStock = ["notebook", "pen", "marker", "highlighter", "stapler"];
// var userOrder = prompt("Welcome to Student Bookshop! What do you want to buy?").toLowerCase();
// var isFound = false;
// var foundIndex = -1;
// for (var i = 0; i < shopStock.length; i++) {
//     if (shopStock[i] === userOrder) {
//         isFound = true;
//         foundIndex = i;
//         break;
//     }
// }
// if (isFound === true) {
//     document.write(userOrder + " is available at index " + foundIndex + " in our shop.");
// } else {
//     document.write("Sorry, " + userOrder + " is not available right now.");
// }
// Task 2 // Find Largest Number in Array
// var marksArray =;
// var highestMark = marksArray[0];
// for (var i = 1; i < marksArray.length; i++) {
//     if (marksArray[i] > highestMark) {
//         highestMark = marksArray[i];
//     }
// }
// document.write("Array items: " + marksArray + "");
// document.write("The largest number is " + highestMark);
// Task 3 // Find Smallest Number in Array
// var pricesArray =;
// var lowestPrice = pricesArray[0];
// for (var i = 1; i < pricesArray.length; i++) {
//     if (pricesArray[i] < lowestPrice) {
//         lowestPrice = pricesArray[i];
//     }
// }
// document.write("Array items: " + pricesArray + "");
// document.write("The smallest number is " + lowestPrice);
/////////// Chapter 20: for loops nested ///////////
// Task 1 // Empty Multidimensional Array
// var emptyGrid = [[], [], []];
// Task 2 // Matrix Display using Nested Loop
// var numberGrid = [
//,
//,
//     [3, 4, 1, 2]
// ];
// for (var i = 0; i < numberGrid.length; i++) {
//     for (var j = 0; j < numberGrid[i].length; j++) {
//         document.write(numberGrid[i][j] + " ");
//     }
//     document.write("");
// }
// Task 3 // Star Pattern using Nested Loop
// for (var row = 1; row <= 5; row++) {
//     for (var col = 1; col <= row; col++) {
//         document.write("* ");
//     }
//     document.write("");
// }

