
const mcqQuestions = [
  {
    question: "Which keyword is used to declare a variable in JavaScript?",
    options: ["var", "let", "const", "All of the above"],
    rightAnswer: "All of the above"
  },
  {
    question: "What is the output of `typeof null`?",
    options: ["null", "undefined", "object", "string"],
    rightAnswer: "object"
  },
  {
    question: "Which method is used to parse a JSON string?",
    options: ["JSON.parse()", "JSON.stringify()", "JSON.toObject()", "JSON.decode()"],
    rightAnswer: "JSON.parse()"
  },
  {
    question: "What is the purpose of `localStorage`?",
    options: [
      "Store data that persists even after closing the browser",
      "Store data temporarily in memory",
      "Store session data only",
      "Store data in a database"
    ],
    rightAnswer: "Store data that persists even after closing the browser"
  },
  {
    question: "Which function is used to execute a function after a delay?",
    options: ["setTimeout()", "setInterval()", "delay()", "wait()"],
    rightAnswer: "setTimeout()"
  },
  {
    question: "Which symbol is used for single-line comments in JavaScript?",
    options: ["//", "/* */", "#", "--"],
    rightAnswer: "//"
  },
  {
    question: "How do you declare an arrow function?",
    options: [
      "function() => {}",
      "() => {}",
      "=> function() {}",
      "arrow() {}"
    ],
    rightAnswer: "() => {}"
  },
  {
    question: "Which loop is used to iterate over the properties of an object?",
    options: ["for", "forEach", "for...in", "for...of"],
    rightAnswer: "for...in"
  },
  {
    question: "What will `console.log(2 + '2')` output?",
    options: ["22", "4", "NaN", "Error"],
    rightAnswer: "22"
  },
  {
    question: "What does `==` do in JavaScript?",
    options: [
      "Strict equality comparison",
      "Checks for both value and type",
      "Loose equality comparison",
      "None of the above"
    ],
    rightAnswer: "Loose equality comparison"
  }
];

// Store in localStorage
localStorage.setItem("mcqQuestions", JSON.stringify(mcqQuestions));

// Load from localStorage
const storedQuestions = JSON.parse(localStorage.getItem("mcqQuestions"));


function getRandomQuestions(questions) {
  return questions.sort(() => 0.5 - Math.random()).slice(0, 10);
}

let randomQuestions = getRandomQuestions(storedQuestions);
let count = 0;
let score = 0;
let selectedAnswers = [];

const progressTitles = [
  "Question 1 of 10", "Question 2 of 10", "Question 3 of 10",
  "Question 4 of 10", "Question 5 of 10", "Question 6 of 10",
  "Question 7 of 10", "Question 8 of 10", "Last 2 Questions Left",
  "Hey this is the Last Question"
];

// DOM elements
const progressBar = document.querySelector(".progress-bar");
const questionTitle = document.getElementById("title");
const questionText = document.getElementById("Question");
// const options = [
//   document.getElementById("list1"),
//   document.getElementById("list2"),
//   document.getElementById("list3"),
//   document.getElementById("list4")
// ];
// dry-> do not repeat yourself


let options = []
for (i = 1; i <= 4; i++) {
  options.push(document.getElementById("list" + i))
}

// Display question
function displayQuestion() {
  const q = randomQuestions[count];
  questionTitle.innerText = progressTitles[count];
  questionText.innerText = q.question;

  options.forEach((opt, index) => {
    opt.textContent = q.options[index];
    opt.classList.remove("selected");
    if (selectedAnswers[count] === q.options[index]) {
      opt.classList.add("selected");
    }
    opt.onclick = () => selectAnswer(q.options[index], opt);
  });

  updateProgressBar();
}

function selectAnswer(selectedOption, element) {
  selectedAnswers[count] = selectedOption;

  options.forEach(opt => opt.classList.remove("selected"));
  element.classList.add("selected");
}

function updateProgressBar() {
  const percentage = ((count + 1) / randomQuestions.length) * 100;
  progressBar.style.width = `${percentage}%`;
}
// 0+10/10
function nextQuestion() {
  if (!selectedAnswers[count]) {
    alert("Please select an option!");
    return;
  }

  if (selectedAnswers[count] === randomQuestions[count].rightAnswer) {
    score++;
  }

  if (count < randomQuestions.length - 1) {
    count++;
    displayQuestion();
  } else {
    localStorage.setItem("userAnswers", JSON.stringify(selectedAnswers));
    localStorage.setItem("userScore", score);
    alert("Quiz Completed!");
    window.location.href = "rank.html";
  }
}

function previousQuestion() {
  if (count > 0) {
    count--;
    displayQuestion();
  }
}

document.getElementById("sumbit-btn").addEventListener("click", nextQuestion);
document.getElementById("previous").addEventListener("click", previousQuestion);

displayQuestion();

function goTorank(){
  window.location.href = "rank.html";

}
