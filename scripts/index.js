"use strict";

const app = document.getElementById("quiz-app");
const quizCard = document.getElementById("quiz-details");
const questionsCard = document.getElementById("questions-card");
const resultCard = document.getElementById("result-card");

let quiz;

function initApp() {
    const questions = 
        [
    {
        title: "Which one is the correct file extension for Python files?",
        options: [".pt", ".py", ".pyt", ".python"]
    }, 
    {
        title: "Which keyword is used to define a function in Python?",
        options: ["func", "def", "function", "define"]
    }, 
    {
        title: "What is the correct syntax to output text in Python?",
        options: [
            'echo("Hello World")',
            'print("Hello World")',
            'console.log("Hello World")',
            'printf("Hello World")'
        ]
    }, 
    {
        title: "How do you start writing a comment in Python?",
        options: [
            "// This is a comment",
            "/* This is a comment */",
            "# This is a comment",
            "<!-- This is a comment -->"
        ]
    }, 
    {
        title: "Which of the following is used to create a list in Python?",
        options: ["{}", "[]", "()", "<>"]
    }, 
    {
        title: "How do you call a function named 'myFunction' in Python?",
        options: ["call myFunction()", "myFunction()", "execute myFunction", "run myFunction()"]
    }, 
    {
        title: "Which operator is used for exponentiation (power) in Python?",
        options: ["^", "**", "exp()", "pow"]
    }, 
    {
        title: "Which keyword is used to create a class in Python?",
        options: ["object", "defclass", "class", "cls"]
    }, 
    {
        title: "Which data type is immutable in Python?",
        options: ["list", "set", "tuple", "dictionary"]
    }, 
    {
        title: "Which of the following is the correct way to import a module in Python?",
        options: [
            "include math",
            "require math",
            "import math",
            "using math"
        ]
    }
];


    quiz = new Quiz(
        "Quiz Game",
        `Quiz Game is a fun new way to practice, improve, and test your Python skills.`,
        70,
        questions);

    // questions.map(q => quiz.addQuestion(q.title, q.options));

    new QuizElementsHelper(app, quizCard, questionsCard, resultCard, quiz);
}

initApp();


