// chapter 23 start 

// Question 03

// var str =
// "Pakistani";
// var findIndex = str.indexOf("n");
// document.write("String:"+ str+"<br>")
// document.write("Index of 'n':" + findIndex)

// Question 04

// var str = "Hello World";
// document.write("String:"+ str+"<br>")
// document.write( "Last index of 'l:' "+ str.lastIndexOf("l"));

// Question 05
//   var str = "Pakistani";
//     var charAtIndex3 = str.charAt(3);
//     document.write("String: " + str + "<br>");
//     document.write("Character at index 3: " + charAtIndex3);

// Question 06
//  var str = "Pakistani";
//     var charAtIndex3 = str.charAt(3);
//     var result = "String: ".concat(str, "<br>", "Character at index 3: ", charAtIndex3);
//     document.write(result);

// Question 07
// var city = "Hyderabad";
// var replacetext="Islamabad";
// var result = city.replace("Hyderabad","Islamabad");
// document.write( "city: "+ city+"<br>");
// document.write("After replacement:"+result);

// Question 08
// var message = "Ali and Sami are best friends. They play cricket and football together.";
//     var newMessage = message.replace(/and/g, "&"); 
//     document.write("Message: " + message + "<br>");
//     document.write("After replacement: " + newMessage);

//Question 09
//   var str = "472";    
//     var num = Number(str); 

//     document.write("Value: " + str + "<br>");
//     document.write("Type: " + typeof(str) + "<br><br>");

//     document.write("Value: " + num + "<br>");
//     document.write("Type: " + typeof(num));

// Question 10
//   var userInput = prompt("Enter any text:");
//     var upperCaseText = userInput.toUpperCase();
//     document.write("User Input: " + userInput + "<br>");
//     document.write("Upper Case: " + upperCaseText);

// Question 11
    // var userInput = prompt("Enter any text:");
    // var upperCaseText = userInput.toUpperCase();
    // document.write("User Input: " + userInput + "<br>");
    // document.write("Upper Case: " + upperCaseText);

    // Question 12
//  var num = 35.36;
//   var str = num.toString();
//     var result = str.replace(".", "");
//     document.write("Number: " + num + "<br>");
//     document.write("Result: " + result);

// Question 13
    // var username = prompt("Enter your username:");
    // var isInvalid = false;

    // for (var i = 0; i < username.length; i++) {
    //   var code = username.charCodeAt(i);
    //   if (code === 33 || code === 44 || code === 46 || code === 64) {
    //     isInvalid = true;
    //     break;
    //   }
    // }
    // if (isInvalid) {
    //   alert("Please enter a valid username without @ . , !");
    // } else {
    //   document.write("Your username is: " + username);
    // }

    // Question 14
    //  var A = ["cake", "apple pie", "cookie", "chips", "patties"];
    // var userInput = prompt("Welcome to ABC Bakery. What do you want to order sir/ma'am?");
    // var found = false;
    // for (var i = 0; i < A.length; i++) {
    //   if (A[i].toLowerCase() === userInput.toLowerCase()) {
    //     document.write(userInput + " is available at index " + i + " in our bakery <br> <br>");
    //     found = true;
    //     break;
    //   }
    // }
    // if (!found) {
    //   document.write("We are sorry. " + userInput + " is not available in our bakery <br> <br>");
    // }
    
    // Question 15
    // var pass = +prompt("Enter a valid password");

    // // Question 16
    //     var university = "University of Karachi";
    // for (var i = 0; i < university.length; i++) {
    //   document.write(university.charAt(i)+ "<br>");
    // }

    // Question 16
//     var userInput = "Pakistan";
//   document.write( "User Input :" + userInput +"<br>");
//    for (var i = 0; i < userInput.length; i++) {
//       lastChar = userInput.charAt(i);
//     }
//     document.write("Last Character:  " + lastChar)


// chapter 26-30

// Question 1
// var positiveInt = + prompt("Enter a positive Integar");
// var round = (Math.round(positiveInt));
// var floor = (Math.floor(positiveInt));
// var ceil = (Math.ceil(positiveInt));

// document.write("number: " + positiveInt + "<br>");
// document.write("round off value: " + round + "<br>");
// document.write("floor value: " + floor + "<br>");
// document.write("ceil value: " + ceil + "<br><br>");

// Question 2
// var negativeInt = + prompt("Enter a negative Integar");
// var round = (Math.round(negativeInt));
// var floor = (Math.floor(negativeInt));
// var ceil = (Math.ceil(negativeInt));

// document.write("number: " + negativeInt + "<br>");
// document.write("round off value: " + round + "<br>");
// document.write("floor value: " + floor + "<br>");
// document.write("ceil value: " + ceil + "<br><br>");

// Question 3
// var ludo = Math.ceil(Math.random() * 6);
// console.log(ludo);
// document.write("Random dice value: " + ludo + "<br><br>");

// Question 4
// var coin = Math.ceil(Math.random() * 2);

// if (coin === 1) {
//     document.write(coin + "<br> random coin value: Tails" + "<br><br>");
// } else {
//     document.write(coin + "<br> random coin value: Heads" + "<br><br>");
// }

// Question 5
// var randomNumber = Math.ceil(Math.random() * 100);
// document.write("random number between 1 and 100: " + randomNumber + "<br><br>");

// Question 6
// var userInput = prompt("Enter your weight in kilogram):");

// var weight = +(userInput);

// document.write("The weight of user is " + weight + " kilograms" + "<br><br>");

// Question 7
// var secretNumber = 7;
// var guessNumber = + prompt("Guess a secret number from 1-10");

// if(secretNumber === guessNumber){
//     alert("Congratulation, it is correct!")
// }
// else{
//     alert("Try again...")
// }
