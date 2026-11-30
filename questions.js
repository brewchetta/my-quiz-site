// All quiz content lives here. app.js reads QUESTIONS and needs no changes when this list grows.
//
// Schema per question:
//   question: string
//   options:  array of 4 strings (order doesn't matter; app.js shuffles them)
//   answer:   index (0-3) into `options` of the correct answer
//
// Correct answers are supplied by Chett; the wrong options are made up by Claude.
const QUESTIONS = [
  {
    question: "Which state is Chett from?",
    options: ["Virginia", "North Carolina", "Georgia", "South Carolina"],
    answer: 1
  },
  {
    question: "What is Chett's favorite food?",
    options: ["Fried chicken", "Brisket", "Shrimp and grits", "Crab cakes"],
    answer: 3
  },
  {
    question: "What does Chett do for work?",
    options: ["Instructor at Noble Desktop", "Software engineer at a startup", "High school history teacher", "Graphic designer at an ad agency"],
    answer: 0
  },
  {
    question: "Which hobby does Chett spend a lot of time on?",
    options: ["Woodworking", "Miniature model art", "Birdwatching", "Pottery"],
    answer: 1
  },
  {
    question: "What pets does Chett have?",
    options: ["One dog", "A cat and a dog", "Two cats", "A parrot and a rabbit"],
    answer: 2
  },
  {
    question: "Which TV show is Chett's favorite?",
    options: ["Breaking Bad", "The Sopranos", "Mad Men", "The Wire"],
    answer: 3
  },
  {
    question: "Which country has Chett traveled to or wanted to visit?",
    options: ["Portugal", "Iceland", "New Zealand", "Morocco"],
    answer: 0
  },
  {
    question: "Which of these is true about Chett?",
    options: ["He was once a competitive skateboarder", "He has a professional cooking background", "He used to work as a commercial airline pilot", "He is a certified scuba diving instructor"],
    answer: 1
  }
];
