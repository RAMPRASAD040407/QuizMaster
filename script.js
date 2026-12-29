/* =========================================================
   QuizMaster — Interactive Quiz Application Logic
   InternCircle Full Stack Web Development – Project 05
   Vanilla JavaScript (ES6+) | No External Dependencies
   ========================================================= */

"use strict";

/* ---------------------------------------------------------
   1. Constants & Configuration
   --------------------------------------------------------- */
const QUIZ_DURATION_SECONDS = 600; // 10 minutes
const HISTORY_STORAGE_KEY = "quizmaster_history_v1";
const OPTION_LABELS = ["A", "B", "C", "D"];
const SCORE_RING_CIRCUMFERENCE = 2 * Math.PI * 84; // r = 84

/* ---------------------------------------------------------
   2. Category Metadata (Array of Objects)
   --------------------------------------------------------- */
const categories = [
  {
    id: "Java",
    name: "Java Programming",
    description: "Test your grasp of OOP principles, JVM internals, collections, exceptions, and modern Java fundamentals.",
    colorClass: "cat-java",
    difficulty: "Intermediate",
    icon: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/><line x1="6" y1="2" x2="6" y2="4"/><line x1="10" y1="2" x2="10" y2="4"/><line x1="14" y1="2" x2="14" y2="4"/></svg>`
  },
  {
    id: "Python",
    name: "Python Programming",
    description: "Explore Python syntax, data structures, comprehensions, functions, and idiomatic programming concepts.",
    colorClass: "cat-python",
    difficulty: "Beginner–Int.",
    icon: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/><line x1="14" y1="4" x2="10" y2="20"/></svg>`
  },
  {
    id: "JavaScript",
    name: "JavaScript",
    description: "Challenge yourself on ES6+ syntax, closures, promises, array methods, scope, and browser DOM behavior.",
    colorClass: "cat-js",
    difficulty: "Intermediate",
    icon: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`
  },
  {
    id: "HTML & CSS",
    name: "HTML & CSS",
    description: "Sharpen your frontend foundations with semantic HTML5, Flexbox, Grid, specificity, and responsive design.",
    colorClass: "cat-web",
    difficulty: "Beginner–Int.",
    icon: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/></svg>`
  },
  {
    id: "General Knowledge",
    name: "General Knowledge",
    description: "Broaden your horizons across world geography, science discoveries, history, space, and global facts.",
    colorClass: "cat-gk",
    difficulty: "All Levels",
    icon: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`
  }
];

/* ---------------------------------------------------------
   3. Question Bank (12 Original Questions per Category = 60)
   --------------------------------------------------------- */
const questions = [
  // ---------- JAVA (1–12) ----------
  {
    id: 1,
    category: "Java",
    question: "Which keyword is used to inherit a class in Java?",
    options: ["this", "extends", "implements", "super"],
    correctAnswer: "extends",
    explanation: "The extends keyword is used when a subclass inherits fields and methods from a parent class in Java."
  },
  {
    id: 2,
    category: "Java",
    question: "Which component of Java is responsible for executing compiled bytecode?",
    options: ["JDK", "JVM", "Javadoc", "JAR"],
    correctAnswer: "JVM",
    explanation: "The Java Virtual Machine (JVM) interprets and JIT-compiles bytecode into machine instructions for the host platform."
  },
  {
    id: 3,
    category: "Java",
    question: "What is the default value of an instance boolean variable in Java?",
    options: ["true", "false", "null", "0"],
    correctAnswer: "false",
    explanation: "In Java, uninitialized instance variables of primitive type boolean automatically default to false."
  },
  {
    id: 4,
    category: "Java",
    question: "Which collection class does NOT allow duplicate elements?",
    options: ["ArrayList", "LinkedList", "HashSet", "Vector"],
    correctAnswer: "HashSet",
    explanation: "HashSet implements the Set interface, which guarantees that no duplicate elements are stored."
  },
  {
    id: 5,
    category: "Java",
    question: "Which keyword prevents a method from being overridden in a subclass?",
    options: ["static", "abstract", "final", "private"],
    correctAnswer: "final",
    explanation: "Marking a method as final locks its implementation so subclasses cannot override it."
  },
  {
    id: 6,
    category: "Java",
    question: "What is the size of an int data type in Java?",
    options: ["16 bits", "32 bits", "64 bits", "Platform dependent"],
    correctAnswer: "32 bits",
    explanation: "Java guarantees platform-independent primitive sizes; an int is always a 32-bit signed two's complement integer."
  },
  {
    id: 7,
    category: "Java",
    question: "Which block always executes after a try-catch sequence, whether an exception occurs or not?",
    options: ["throw", "finally", "default", "catch"],
    correctAnswer: "finally",
    explanation: "The finally block runs after try and catch regardless of whether an exception was thrown, making it ideal for cleanup."
  },
  {
    id: 8,
    category: "Java",
    question: "Which String class is mutable and designed for thread-safe string manipulation?",
    options: ["String", "StringBuilder", "StringBuffer", "CharSequence"],
    correctAnswer: "StringBuffer",
    explanation: "StringBuffer is mutable and its methods are synchronized, making it thread-safe unlike StringBuilder."
  },
  {
    id: 9,
    category: "Java",
    question: "Which keyword is used inside a subclass constructor to invoke its parent class constructor?",
    options: ["parent", "super", "this", "base"],
    correctAnswer: "super",
    explanation: "Calling super() as the first statement in a constructor invokes the constructor of the immediate superclass."
  },
  {
    id: 10,
    category: "Java",
    question: "Which OOP feature allows multiple methods in the same class to share a name with different parameters?",
    options: ["Method Overriding", "Method Overloading", "Encapsulation", "Abstraction"],
    correctAnswer: "Method Overloading",
    explanation: "Method overloading is compile-time polymorphism where methods share a name but differ in parameter lists."
  },
  {
    id: 11,
    category: "Java",
    question: "Which interface must a class implement to define a natural ordering for its objects?",
    options: ["Serializable", "Comparable", "Cloneable", "Iterable"],
    correctAnswer: "Comparable",
    explanation: "Implementing Comparable<T> and its compareTo() method establishes a class's natural sort order."
  },
  {
    id: 12,
    category: "Java",
    question: "What happens if the main method is declared without the static keyword in Java?",
    options: ["Syntax error at compile time", "Runs normally", "JVM cannot invoke it as an entry point", "Automatically converted to static"],
    correctAnswer: "JVM cannot invoke it as an entry point",
    explanation: "The code compiles, but at runtime the JVM requires a public static void main(String[] args) entry point to launch without creating an instance."
  },

  // ---------- PYTHON (13–24) ----------
  {
    id: 13,
    category: "Python",
    question: "Which keyword is used to define a function in Python?",
    options: ["func", "define", "def", "function"],
    correctAnswer: "def",
    explanation: "Python uses the def keyword followed by the function name and parentheses to declare a function."
  },
  {
    id: 14,
    category: "Python",
    question: "Which of the following Python data types is immutable?",
    options: ["list", "dict", "set", "tuple"],
    correctAnswer: "tuple",
    explanation: "Once a tuple is created, its elements cannot be modified, added, or removed, unlike lists, dicts, or sets."
  },
  {
    id: 15,
    category: "Python",
    question: "What does the expression 7 // 2 evaluate to in Python 3?",
    options: ["3.5", "3", "4", "1"],
    correctAnswer: "3",
    explanation: "The // operator performs floor division in Python, returning the largest integer less than or equal to the quotient."
  },
  {
    id: 16,
    category: "Python",
    question: "Which built-in function returns the number of items in a list or string?",
    options: ["size()", "count()", "length()", "len()"],
    correctAnswer: "len()",
    explanation: "len() returns the length (number of items or characters) of any sequence or collection object."
  },
  {
    id: 17,
    category: "Python",
    question: "How do you safely retrieve a value from a dictionary without raising a KeyError if the key is missing?",
    options: ["dict.find(key)", "dict.get(key)", "dict.fetch(key)", "dict[key]"],
    correctAnswer: "dict.get(key)",
    explanation: "dict.get(key) returns None (or a supplied default value) instead of raising a KeyError when the key is absent."
  },
  {
    id: 18,
    category: "Python",
    question: "What is the output of bool([]) in Python?",
    options: ["True", "False", "None", "TypeError"],
    correctAnswer: "False",
    explanation: "Empty sequences and collections such as [], (), {}, and '' are considered falsy in Python."
  },
  {
    id: 19,
    category: "Python",
    question: "Which keyword creates a compact anonymous single-expression function in Python?",
    options: ["anon", "arrow", "lambda", "inline"],
    correctAnswer: "lambda",
    explanation: "lambda defines an anonymous function restricted to a single expression, e.g., lambda x: x * 2."
  },
  {
    id: 20,
    category: "Python",
    question: "What does the list comprehension [x**2 for x in range(3)] produce?",
    options: ["[1, 4, 9]", "[0, 1, 4]", "[0, 2, 4]", "[1, 2, 3]"],
    correctAnswer: "[0, 1, 4]",
    explanation: "range(3) yields 0, 1, and 2. Squaring each gives 0, 1, and 4."
  },
  {
    id: 21,
    category: "Python",
    question: "Which statement is commonly used in Python to ensure a file is automatically closed after use?",
    options: ["try...close", "open...end", "with open(...) as f:", "using open(...)"],
    correctAnswer: "with open(...) as f:",
    explanation: "The with statement uses a context manager to guarantee file resources are properly released even if an error occurs."
  },
  {
    id: 22,
    category: "Python",
    question: "Which method adds a single element to the end of a Python list?",
    options: ["add()", "push()", "append()", "insertEnd()"],
    correctAnswer: "append()",
    explanation: "append() adds its argument as a single new element at the end of a list in place."
  },
  {
    id: 23,
    category: "Python",
    question: "In Python slicing, what does 'Python'[::-1] return?",
    options: ["'Python'", "'nohtyP'", "'P'", "IndexError"],
    correctAnswer: "'nohtyP'",
    explanation: "A step of -1 traverses the string backwards from end to start, reversing it."
  },
  {
    id: 24,
    category: "Python",
    question: "What is the purpose of the __init__ method inside a Python class?",
    options: ["Deletes an object", "Initializes a new instance's attributes", "Converts an object to a string", "Imports external modules"],
    correctAnswer: "Initializes a new instance's attributes",
    explanation: "__init__ is automatically invoked when a new class instance is created to set up its initial state."
  },

  // ---------- JAVASCRIPT (25–36) ----------
  {
    id: 25,
    category: "JavaScript",
    question: "Which keyword declares a block-scoped variable whose value cannot be reassigned?",
    options: ["var", "let", "const", "static"],
    correctAnswer: "const",
    explanation: "const creates a block-scoped binding that cannot be reassigned after initialization."
  },
  {
    id: 26,
    category: "JavaScript",
    question: "Which array method returns a new array containing only elements that pass a provided test?",
    options: ["map()", "filter()", "forEach()", "reduce()"],
    correctAnswer: "filter()",
    explanation: "filter() evaluates a predicate function on each element and keeps only those returning true in a new array."
  },
  {
    id: 27,
    category: "JavaScript",
    question: "What does the strict equality operator (===) compare in JavaScript?",
    options: ["Only values", "Only data types", "Both value and data type", "Memory addresses only"],
    correctAnswer: "Both value and data type",
    explanation: "=== checks both value and type without performing implicit type coercion."
  },
  {
    id: 28,
    category: "JavaScript",
    question: "What does typeof null return in JavaScript?",
    options: ["'null'", "'undefined'", "'object'", "'boolean'"],
    correctAnswer: "'object'",
    explanation: "Due to a long-standing historical quirk in JavaScript's original design, typeof null evaluates to 'object'."
  },
  {
    id: 29,
    category: "JavaScript",
    question: "Which method converts a JavaScript object into a JSON string?",
    options: ["JSON.parse()", "JSON.stringify()", "JSON.toString()", "Object.json()"],
    correctAnswer: "JSON.stringify()",
    explanation: "JSON.stringify() serializes JavaScript values and objects into a JSON-formatted string for storage or transfer."
  },
  {
    id: 30,
    category: "JavaScript",
    question: "What is a closure in JavaScript?",
    options: [
      "A function that cannot accept parameters",
      "A function bundled with references to its lexical outer scope",
      "A loop that exits early using break",
      "A syntax rule for closing curly braces"
    ],
    correctAnswer: "A function bundled with references to its lexical outer scope",
    explanation: "A closure allows an inner function to remember and access variables from its outer function even after the outer function has returned."
  },
  {
    id: 31,
    category: "JavaScript",
    question: "Which DOM method returns the first element matching a specified CSS selector?",
    options: ["getElementsByClassName()", "querySelectorAll()", "querySelector()", "getElementBySelector()"],
    correctAnswer: "querySelector()",
    explanation: "document.querySelector() returns the first matching Element node for any valid CSS selector, or null if none matches."
  },
  {
    id: 32,
    category: "JavaScript",
    question: "Which Promise state indicates that an asynchronous operation completed successfully?",
    options: ["Pending", "Fulfilled", "Rejected", "Suspended"],
    correctAnswer: "Fulfilled",
    explanation: "A Promise starts in pending and settles into either fulfilled (resolved with a value) or rejected (failed with a reason)."
  },
  {
    id: 33,
    category: "JavaScript",
    question: "What does the spread operator (...) do when used inside an array literal like [...arr]?",
    options: ["Deletes all items", "Creates a shallow copy of the array's elements", "Sorts the array alphabetically", "Converts it to a string"],
    correctAnswer: "Creates a shallow copy of the array's elements",
    explanation: "The spread syntax expands an iterable's elements into a new array literal, forming a shallow copy."
  },
  {
    id: 34,
    category: "JavaScript",
    question: "Which event method stops a form from reloading the page on submit?",
    options: ["event.stopPropagation()", "event.preventDefault()", "event.cancelBubble()", "event.halt()"],
    correctAnswer: "event.preventDefault()",
    explanation: "preventDefault() cancels the browser's default action for an event, such as submitting a form and refreshing the page."
  },
  {
    id: 35,
    category: "JavaScript",
    question: "What is the key difference between localStorage and sessionStorage?",
    options: [
      "localStorage only stores numbers",
      "sessionStorage persists after closing the browser",
      "localStorage persists across browser restarts; sessionStorage clears when the tab closes",
      "They have identical lifetimes"
    ],
    correctAnswer: "localStorage persists across browser restarts; sessionStorage clears when the tab closes",
    explanation: "Data in localStorage has no expiration time, whereas sessionStorage is scoped to a single browser tab session."
  },
  {
    id: 36,
    category: "JavaScript",
    question: "Which operator returns the right-hand operand only when the left-hand operand is null or undefined?",
    options: ["|| (Logical OR)", "&& (Logical AND)", "?? (Nullish Coalescing)", "?: (Ternary)"],
    correctAnswer: "?? (Nullish Coalescing)",
    explanation: "Unlike ||, the nullish coalescing operator (??) treats 0, '', and false as valid values and falls back only on null or undefined."
  },

  // ---------- HTML & CSS (37–48) ----------
  {
    id: 37,
    category: "HTML & CSS",
    question: "Which HTML5 element is best suited for representing independent, self-contained content such as a blog post?",
    options: ["<div>", "<span>", "<article>", "<aside>"],
    correctAnswer: "<article>",
    explanation: "The semantic <article> element represents a standalone piece of content that makes sense on its own."
  },
  {
    id: 38,
    category: "HTML & CSS",
    question: "Which HTML attribute provides alternative descriptive text when an image cannot load?",
    options: ["title", "alt", "caption", "label"],
    correctAnswer: "alt",
    explanation: "The alt attribute improves accessibility for screen readers and displays fallback text if an image fails to load."
  },
  {
    id: 39,
    category: "HTML & CSS",
    question: "Which CSS property controls the space between an element's content and its border?",
    options: ["margin", "padding", "gap", "outline"],
    correctAnswer: "padding",
    explanation: "Padding creates internal spacing inside an element's border, while margin creates external spacing outside it."
  },
  {
    id: 40,
    category: "HTML & CSS",
    question: "In CSS Flexbox, which property aligns flex items along the main axis?",
    options: ["align-items", "justify-content", "align-content", "flex-wrap"],
    correctAnswer: "justify-content",
    explanation: "justify-content distributes space and aligns items along the main axis (horizontal by default in flex-direction: row)."
  },
  {
    id: 41,
    category: "HTML & CSS",
    question: "Which CSS selector has the highest specificity?",
    options: ["p", ".card", "#header", "*"],
    correctAnswer: "#header",
    explanation: "An ID selector (#header) outweighs class selectors (.card), element selectors (p), and the universal selector (*)."
  },
  {
    id: 42,
    category: "HTML & CSS",
    question: "What does box-sizing: border-box change about an element's dimensions?",
    options: [
      "Ignores width and height",
      "Includes padding and border inside the declared width and height",
      "Adds margin inside the border",
      "Forces the element to display inline"
    ],
    correctAnswer: "Includes padding and border inside the declared width and height",
    explanation: "With border-box, setting width: 300px guarantees the total rendered box width remains 300px even with padding and border."
  },
  {
    id: 43,
    category: "HTML & CSS",
    question: "Which CSS Grid declaration creates three equal-width flexible columns?",
    options: [
      "grid-template-columns: 3fr;",
      "grid-template-columns: repeat(3, 1fr);",
      "grid-columns: 33% 33%;",
      "display: flex-3;"
    ],
    correctAnswer: "grid-template-columns: repeat(3, 1fr);",
    explanation: "repeat(3, 1fr) divides the available container width into three equal fractional columns."
  },
  {
    id: 44,
    category: "HTML & CSS",
    question: "Which HTML tag ensures proper mobile scaling and layout width on responsive websites?",
    options: [
      "<meta name='viewport' content='width=device-width, initial-scale=1.0'>",
      "<meta name='responsive' content='true'>",
      "<link rel='mobile' href='screen'>",
      "<style media='all'>"
    ],
    correctAnswer: "<meta name='viewport' content='width=device-width, initial-scale=1.0'>",
    explanation: "The viewport meta tag tells mobile browsers to match the layout width to the device's screen width at 1:1 scale."
  },
  {
    id: 45,
    category: "HTML & CSS",
    question: "Which CSS unit is relative to the font size of the root <html> element?",
    options: ["em", "rem", "px", "vh"],
    correctAnswer: "rem",
    explanation: "rem (root em) always scales relative to the root element's font size, preventing compounding inheritance issues."
  },
  {
    id: 46,
    category: "HTML & CSS",
    question: "Which CSS property applies a frosted glass blur behind a semi-transparent card?",
    options: ["filter: blur()", "backdrop-filter: blur()", "box-shadow: blur()", "opacity: glass"],
    correctAnswer: "backdrop-filter: blur()",
    explanation: "backdrop-filter blurs the content rendered behind an element, creating the signature glassmorphism effect."
  },
  {
    id: 47,
    category: "HTML & CSS",
    question: "Which position value keeps an element fixed relative to the browser viewport even while scrolling?",
    options: ["relative", "absolute", "fixed", "static"],
    correctAnswer: "fixed",
    explanation: "position: fixed removes an element from normal flow and anchors it to the viewport coordinates."
  },
  {
    id: 48,
    category: "HTML & CSS",
    question: "What is the correct HTML element for associating a clickable text caption with an input field?",
    options: ["<span>", "<label>", "<legend>", "<hint>"],
    correctAnswer: "<label>",
    explanation: "Using <label for='id'> improves accessibility and lets users focus or toggle the associated input by clicking the label text."
  },

  // ---------- GENERAL KNOWLEDGE (49–60) ----------
  {
    id: 49,
    category: "General Knowledge",
    question: "Which planet in our solar system is known for having the most prominent ring system?",
    options: ["Mars", "Venus", "Saturn", "Mercury"],
    correctAnswer: "Saturn",
    explanation: "Saturn is famous for its bright, extensive ring system composed largely of ice and rocky debris."
  },
  {
    id: 50,
    category: "General Knowledge",
    question: "What is the chemical symbol for the element Gold?",
    options: ["Gd", "Go", "Ag", "Au"],
    correctAnswer: "Au",
    explanation: "Gold's chemical symbol Au derives from its Latin name, 'aurum', meaning shining dawn."
  },
  {
    id: 51,
    category: "General Knowledge",
    question: "Which ocean is the largest and deepest on Earth?",
    options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
    correctAnswer: "Pacific Ocean",
    explanation: "The Pacific Ocean covers roughly a third of Earth's surface and contains the Mariana Trench, the deepest known point."
  },
  {
    id: 52,
    category: "General Knowledge",
    question: "Who is credited with inventing the World Wide Web in 1989?",
    options: ["Alan Turing", "Tim Berners-Lee", "Vint Cerf", "Dennis Ritchie"],
    correctAnswer: "Tim Berners-Lee",
    explanation: "Sir Tim Berners-Lee created the World Wide Web, HTTP, HTML, and the first web browser while working at CERN."
  },
  {
    id: 53,
    category: "General Knowledge",
    question: "Which gas makes up the largest percentage of Earth's atmosphere?",
    options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Argon"],
    correctAnswer: "Nitrogen",
    explanation: "Dry air in Earth's atmosphere is approximately 78% nitrogen and about 21% oxygen."
  },
  {
    id: 54,
    category: "General Knowledge",
    question: "Which continent has the largest number of sovereign countries?",
    options: ["Asia", "Europe", "Africa", "South America"],
    correctAnswer: "Africa",
    explanation: "Africa is home to 54 recognized sovereign nations, more than any other continent."
  },
  {
    id: 55,
    category: "General Knowledge",
    question: "What is the hardest naturally occurring mineral on the Mohs hardness scale?",
    options: ["Quartz", "Topaz", "Corundum", "Diamond"],
    correctAnswer: "Diamond",
    explanation: "Diamond ranks at 10 on the Mohs scale due to the rigid tetrahedral bonding of its carbon atoms."
  },
  {
    id: 56,
    category: "General Knowledge",
    question: "Which ancient wonder was located in the city of Alexandria, Egypt?",
    options: ["Colossus of Rhodes", "Hanging Gardens", "Lighthouse of Alexandria", "Temple of Artemis"],
    correctAnswer: "Lighthouse of Alexandria",
    explanation: "Built on the island of Pharos, the Lighthouse of Alexandria guided sailors into the city's busy harbor for centuries."
  },
  {
    id: 57,
    category: "General Knowledge",
    question: "How many bones are there in the average adult human body?",
    options: ["196", "206", "216", "226"],
    correctAnswer: "206",
    explanation: "Adults typically have 206 bones after several bones present at birth fuse together during growth."
  },
  {
    id: 58,
    category: "General Knowledge",
    question: "Which city hosted the 2024 Summer Olympic Games?",
    options: ["Tokyo", "Los Angeles", "Paris", "London"],
    correctAnswer: "Paris",
    explanation: "Paris hosted the 2024 Summer Olympics, marking its third time hosting the modern Games (1900, 1924, and 2024)."
  },
  {
    id: 59,
    category: "General Knowledge",
    question: "What instrument is used to measure atmospheric pressure?",
    options: ["Anemometer", "Hygrometer", "Barometer", "Thermometer"],
    correctAnswer: "Barometer",
    explanation: "A barometer measures air pressure, helping meteorologists forecast weather changes."
  },
  {
    id: 60,
    category: "General Knowledge",
    question: "Which country is known as the 'Land of the Rising Sun'?",
    options: ["South Korea", "Japan", "Thailand", "New Zealand"],
    correctAnswer: "Japan",
    explanation: "Japan's native name, Nippon or Nihon, translates directly to 'origin of the sun'."
  }
];

/* ---------------------------------------------------------
   4. Application State Object
   --------------------------------------------------------- */
const state = {
  currentView: "home",
  selectedCategoryId: categories[0].id,
  timerEnabled: true,
  activeQuestions: [],
  currentIndex: 0,
  answers: {}, // { [questionId]: selectedOptionString }
  remainingSeconds: QUIZ_DURATION_SECONDS,
  timerIntervalId: null,
  quizStartTimestamp: null,
  quizActive: false,
  lastResult: null,
  reviewFilter: "all"
};

/* ---------------------------------------------------------
   5. Cached DOM References
   --------------------------------------------------------- */
const dom = {
  header: document.getElementById("siteHeader"),
  navLinks: document.getElementById("navLinks"),
  mobileMenuBtn: document.getElementById("mobileMenuBtn"),
  brandLogo: document.getElementById("brandLogo"),
  navStartBtn: document.getElementById("navStartBtn"),
  heroStartBtn: document.getElementById("heroStartBtn"),
  heroCategoryCount: document.getElementById("heroCategoryCount"),
  heroQuestionCount: document.getElementById("heroQuestionCount"),
  categoriesGrid: document.getElementById("categoriesGrid"),
  footerCategoriesList: document.getElementById("footerCategoriesList"),
  footerYear: document.getElementById("footerYear"),

  // History / Stats
  statTotalAttempts: document.getElementById("statTotalAttempts"),
  statAvgScore: document.getElementById("statAvgScore"),
  statBestScore: document.getElementById("statBestScore"),
  statTotalQuestions: document.getElementById("statTotalQuestions"),
  historyPanel: document.getElementById("historyPanel"),
  clearHistoryBtn: document.getElementById("clearHistoryBtn"),

  // Views
  views: {
    home: document.getElementById("homeView"),
    instructions: document.getElementById("instructionsView"),
    quiz: document.getElementById("quizView"),
    results: document.getElementById("resultsView")
  },

  // Instructions View
  instructionsBackBtn: document.getElementById("instructionsBackBtn"),
  instructionsCancelBtn: document.getElementById("instructionsCancelBtn"),
  instructionsCatIcon: document.getElementById("instructionsCatIcon"),
  instructionsTitle: document.getElementById("instructionsTitle"),
  instructionsDesc: document.getElementById("instructionsDesc"),
  setupCategorySelect: document.getElementById("setupCategorySelect"),
  instructionsCount: document.getElementById("instructionsCount"),
  instructionsTime: document.getElementById("instructionsTime"),
  timerToggle: document.getElementById("timerToggle"),
  beginQuizBtn: document.getElementById("beginQuizBtn"),

  // Quiz View
  quizCatBadge: document.getElementById("quizCatBadge"),
  quizQuestionIndicator: document.getElementById("quizQuestionIndicator"),
  quizTimer: document.getElementById("quizTimer"),
  timerDisplay: document.getElementById("timerDisplay"),
  restartQuizBtn: document.getElementById("restartQuizBtn"),
  exitQuizBtn: document.getElementById("exitQuizBtn"),
  progressAnsweredText: document.getElementById("progressAnsweredText"),
  progressPercentText: document.getElementById("progressPercentText"),
  quizProgressBar: document.getElementById("quizProgressBar"),
  quizProgressFill: document.getElementById("quizProgressFill"),
  questionCard: document.getElementById("questionCard"),
  questionNumChip: document.getElementById("questionNumChip"),
  clearAnswerBtn: document.getElementById("clearAnswerBtn"),
  questionText: document.getElementById("questionText"),
  optionsList: document.getElementById("optionsList"),
  prevQuestionBtn: document.getElementById("prevQuestionBtn"),
  nextQuestionBtn: document.getElementById("nextQuestionBtn"),
  submitQuizBtn: document.getElementById("submitQuizBtn"),
  paletteCount: document.getElementById("paletteCount"),
  paletteGrid: document.getElementById("paletteGrid"),

  // Results View
  resultCategoryBadge: document.getElementById("resultCategoryBadge"),
  resultDate: document.getElementById("resultDate"),
  scoreRingProgress: document.getElementById("scoreRingProgress"),
  resultPercentage: document.getElementById("resultPercentage"),
  resultGradeLabel: document.getElementById("resultGradeLabel"),
  resultsHeading: document.getElementById("resultsHeading"),
  resultMessage: document.getElementById("resultMessage"),
  resTotal: document.getElementById("resTotal"),
  resCorrect: document.getElementById("resCorrect"),
  resIncorrect: document.getElementById("resIncorrect"),
  resUnanswered: document.getElementById("resUnanswered"),
  resultTimeNote: document.getElementById("resultTimeNote"),
  reviewAnswersBtn: document.getElementById("reviewAnswersBtn"),
  retakeQuizBtn: document.getElementById("retakeQuizBtn"),
  resultsHomeBtn: document.getElementById("resultsHomeBtn"),
  reviewSection: document.getElementById("reviewSection"),
  reviewList: document.getElementById("reviewList"),

  // Modal & Toast
  confirmModal: document.getElementById("confirmModal"),
  modalIcon: document.getElementById("modalIcon"),
  modalTitle: document.getElementById("modalTitle"),
  modalMessage: document.getElementById("modalMessage"),
  modalExtra: document.getElementById("modalExtra"),
  modalCancelBtn: document.getElementById("modalCancelBtn"),
  modalConfirmBtn: document.getElementById("modalConfirmBtn"),
  toastContainer: document.getElementById("toastContainer")
};

let activeModalConfirmCallback = null;
let activeModalCancelCallback = null;

/* ---------------------------------------------------------
   6. Utility Helpers
   --------------------------------------------------------- */

/** Escape HTML special characters for safe rendering */
function escapeHTML(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Fisher-Yates shuffle returning a new randomized array */
function shuffleArray(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/** Format seconds into MM:SS without allowing negative values */
function formatTime(totalSeconds) {
  const safeSeconds = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safeSeconds / 60);
  const secs = safeSeconds % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

/** Format percentage cleanly (e.g., 83.3% or 100%) */
function formatPercent(value) {
  const rounded = Math.round(value * 10) / 10;
  return Number.isInteger(rounded) ? `${rounded}%` : `${rounded.toFixed(1)}%`;
}

/** Format ISO date string into readable local date/time */
function formatDate(isoString) {
  try {
    const date = new Date(isoString);
    if (Number.isNaN(date.getTime())) return "Unknown date";
    return date.toLocaleString(undefined, {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit"
    });
  } catch {
    return "Unknown date";
  }
}

function getCategoryById(id) {
  return categories.find((cat) => cat.id === id) || categories[0];
}

function getQuestionsForCategory(categoryId) {
  return questions.filter((q) => q.category === categoryId);
}

/* ---------------------------------------------------------
   7. LocalStorage Helpers (Fault-Tolerant)
   --------------------------------------------------------- */
function loadQuizHistory() {
  try {
    const raw = localStorage.getItem(HISTORY_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    // Validate shape of stored entries
    return parsed.filter(
      (entry) =>
        entry &&
        typeof entry === "object" &&
        typeof entry.categoryName === "string" &&
        typeof entry.totalQuestions === "number" &&
        typeof entry.correctAnswers === "number" &&
        typeof entry.percentage === "number" &&
        typeof entry.completedAt === "string"
    );
  } catch (err) {
    console.warn("QuizMaster: Failed to read quiz history from LocalStorage.", err);
    return [];
  }
}

function saveQuizHistory(history) {
  try {
    localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(history));
  } catch (err) {
    console.warn("QuizMaster: Unable to save history to LocalStorage.", err);
    showToast("Could not save quiz history to browser storage.", "warning");
  }
}

function addHistoryEntry(entry) {
  const history = loadQuizHistory();
  history.unshift(entry);
  // Keep latest 50 attempts
  saveQuizHistory(history.slice(0, 50));
}

function clearQuizHistory() {
  try {
    localStorage.removeItem(HISTORY_STORAGE_KEY);
  } catch (err) {
    console.warn("QuizMaster: Failed to clear LocalStorage.", err);
  }
  renderDashboardStats();
  renderCategories();
  showToast("Quiz history cleared.", "info");
}

/* ---------------------------------------------------------
   8. Toast Notification System
   --------------------------------------------------------- */
function showToast(message, type = "info", duration = 3200) {
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  toast.setAttribute("role", "status");

  toast.innerHTML = `
    <span class="toast-dot" aria-hidden="true"></span>
    <span class="toast-text">${escapeHTML(message)}</span>
    <button type="button" class="toast-close" aria-label="Dismiss notification">&times;</button>
  `;

  const removeToast = () => {
    if (toast.classList.contains("removing")) return;
    toast.classList.add("removing");
    setTimeout(() => toast.remove(), 240);
  };

  toast.querySelector(".toast-close").addEventListener("click", removeToast);
  dom.toastContainer.appendChild(toast);

  if (duration > 0) {
    setTimeout(removeToast, duration);
  }
}

/* ---------------------------------------------------------
   9. Reusable Confirmation Modal
   --------------------------------------------------------- */
function openConfirmModal({
  title,
  message,
  confirmText = "Confirm",
  cancelText = "Cancel",
  confirmClass = "btn-primary",
  variant = "default",
  extraHtml = "",
  onConfirm,
  onCancel
}) {
  dom.modalTitle.textContent = title;
  dom.modalMessage.textContent = message;
  dom.modalConfirmBtn.textContent = confirmText;
  dom.modalCancelBtn.textContent = cancelText;
  dom.modalConfirmBtn.className = `btn ${confirmClass}`;

  dom.modalIcon.className = `modal-icon ${variant === "warn" ? "warn" : variant === "danger" ? "danger" : ""}`;
  dom.modalIcon.innerHTML =
    variant === "danger"
      ? `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/></svg>`
      : variant === "warn"
      ? `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`
      : `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9 12l2 2 4-4"/></svg>`;

  if (extraHtml) {
    dom.modalExtra.innerHTML = extraHtml;
    dom.modalExtra.classList.remove("hidden");
  } else {
    dom.modalExtra.innerHTML = "";
    dom.modalExtra.classList.add("hidden");
  }

  activeModalConfirmCallback = onConfirm || null;
  activeModalCancelCallback = onCancel || null;
  dom.confirmModal.classList.remove("hidden");
  dom.modalConfirmBtn.focus();
}

function closeConfirmModal() {
  dom.confirmModal.classList.add("hidden");
  activeModalConfirmCallback = null;
  activeModalCancelCallback = null;
}

/* ---------------------------------------------------------
   10. View Navigation Controller
   --------------------------------------------------------- */
function switchView(viewName, scrollToTop = true) {
  Object.entries(dom.views).forEach(([key, el]) => {
    if (el) {
      el.classList.toggle("active", key === viewName);
    }
  });
  state.currentView = viewName;

  // Toggle mobile menu closed if open
  closeMobileMenu();

  if (viewName === "home") {
    renderDashboardStats();
    renderCategories();
  }

  if (scrollToTop) {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

function closeMobileMenu() {
  dom.navLinks.classList.remove("open");
  dom.mobileMenuBtn.classList.remove("open");
  dom.mobileMenuBtn.setAttribute("aria-expanded", "false");
}

function navigateToHomeSection(sectionId) {
  const scrollNow = () => {
    if (sectionId === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  if (state.currentView === "quiz" && state.quizActive) {
    openConfirmModal({
      title: "Leave Current Quiz?",
      message: "Your current quiz progress will be lost if you leave before submitting.",
      confirmText: "Leave Quiz",
      cancelText: "Stay Here",
      confirmClass: "btn-danger",
      variant: "warn",
      onConfirm: () => {
        stopTimer();
        state.quizActive = false;
        switchView("home", false);
        setTimeout(scrollNow, 60);
      }
    });
    return;
  }

  if (state.currentView !== "home") {
    switchView("home", false);
    setTimeout(scrollNow, 60);
  } else {
    closeMobileMenu();
    scrollNow();
  }
}

/* ---------------------------------------------------------
   11. Render Home Page (Categories, Footer & Stats)
   --------------------------------------------------------- */
function renderCategories() {
  const history = loadQuizHistory();

  dom.heroCategoryCount.textContent = String(categories.length);
  dom.heroQuestionCount.textContent = String(questions.length);

  dom.categoriesGrid.innerHTML = categories
    .map((cat) => {
      const catQuestions = getQuestionsForCategory(cat.id);
      const catHistory = history.filter((h) => h.category === cat.id);
      const bestScore = catHistory.length
        ? Math.max(...catHistory.map((h) => h.percentage))
        : null;

      return `
        <article class="category-card glass-card ${cat.colorClass}" role="listitem">
          <div class="cat-card-top">
            <div class="cat-icon" aria-hidden="true">${cat.icon}</div>
            ${
              bestScore !== null
                ? `<span class="cat-best-badge">Best: ${formatPercent(bestScore)}</span>`
                : ""
            }
          </div>
          <h3>${escapeHTML(cat.name)}</h3>
          <p>${escapeHTML(cat.description)}</p>
          <div class="cat-meta">
            <span>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
              ${catQuestions.length} Questions
            </span>
            <span>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>
              ${escapeHTML(cat.difficulty)}
            </span>
          </div>
          <button type="button" class="btn btn-primary btn-sm start-category-btn" data-category-id="${escapeHTML(cat.id)}">
            Start Quiz
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
          </button>
        </article>
      `;
    })
    .join("");

  // Populate footer category quick links
  dom.footerCategoriesList.innerHTML = categories
    .map(
      (cat) =>
        `<li><a href="#categories" class="footer-cat-link" data-category-id="${escapeHTML(cat.id)}">${escapeHTML(cat.name)}</a></li>`
    )
    .join("");

  // Populate setup dropdown in instructions view
  dom.setupCategorySelect.innerHTML = categories
    .map(
      (cat) =>
        `<option value="${escapeHTML(cat.id)}">${escapeHTML(cat.name)} (${getQuestionsForCategory(cat.id).length} Questions)</option>`
    )
    .join("");
}

function renderDashboardStats() {
  const history = loadQuizHistory();
  const totalAttempts = history.length;

  if (totalAttempts === 0) {
    dom.statTotalAttempts.textContent = "0";
    dom.statAvgScore.textContent = "0%";
    dom.statBestScore.textContent = "0%";
    dom.statTotalQuestions.textContent = "0";
    dom.clearHistoryBtn.classList.add("hidden");

    dom.historyPanel.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon" aria-hidden="true">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
            <path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/>
          </svg>
        </div>
        <h3>No Quiz Attempts Yet</h3>
        <p>Complete your first quiz to start tracking your scores, accuracy, and improvement right here.</p>
        <button type="button" class="btn btn-primary btn-sm" id="emptyStartQuizBtn">Take Your First Quiz</button>
      </div>
    `;

    const emptyBtn = document.getElementById("emptyStartQuizBtn");
    if (emptyBtn) {
      emptyBtn.addEventListener("click", () => openInstructions(categories[0].id));
    }
    return;
  }

  const avgScore = history.reduce((sum, item) => sum + item.percentage, 0) / totalAttempts;
  const bestScore = Math.max(...history.map((item) => item.percentage));
  const totalQs = history.reduce((sum, item) => sum + item.totalQuestions, 0);

  dom.statTotalAttempts.textContent = String(totalAttempts);
  dom.statAvgScore.textContent = formatPercent(avgScore);
  dom.statBestScore.textContent = formatPercent(bestScore);
  dom.statTotalQuestions.textContent = String(totalQs);
  dom.clearHistoryBtn.classList.remove("hidden");

  const recent = history.slice(0, 8);
  dom.historyPanel.innerHTML = `
    <div class="history-table-wrap">
      <table class="history-table">
        <thead>
          <tr>
            <th>Category</th>
            <th>Score</th>
            <th>Correct</th>
            <th>Time Used</th>
            <th>Completed</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          ${recent
            .map((item) => {
              const tierClass = item.percentage >= 75 ? "high" : item.percentage >= 50 ? "mid" : "low";
              return `
                <tr>
                  <td><strong>${escapeHTML(item.categoryName)}</strong></td>
                  <td><span class="score-pill ${tierClass}">${formatPercent(item.percentage)}</span></td>
                  <td>${item.correctAnswers} / ${item.totalQuestions}</td>
                  <td>${item.timerEnabled && typeof item.timeTaken === "number" ? formatTime(item.timeTaken) : "Untimed"}</td>
                  <td>${escapeHTML(formatDate(item.completedAt))}</td>
                  <td>
                    <button type="button" class="btn btn-ghost btn-sm history-retake-btn" data-category-id="${escapeHTML(item.category || "")}">
                      Retake
                    </button>
                  </td>
                </tr>
              `;
            })
            .join("")}
        </tbody>
      </table>
    </div>
  `;
}

/* ---------------------------------------------------------
   12. Quiz Instructions Setup
   --------------------------------------------------------- */
function openInstructions(categoryId) {
  const cat = getCategoryById(categoryId || state.selectedCategoryId);
  state.selectedCategoryId = cat.id;

  const catQuestions = getQuestionsForCategory(cat.id);
  dom.setupCategorySelect.value = cat.id;
  dom.instructionsCatIcon.innerHTML = cat.icon;
  dom.instructionsTitle.textContent = cat.name;
  dom.instructionsDesc.textContent = cat.description;
  dom.instructionsCount.textContent = `${catQuestions.length}`;
  dom.timerToggle.checked = state.timerEnabled;
  updateInstructionsTimeLabel();

  switchView("instructions");
}

function updateInstructionsTimeLabel() {
  dom.instructionsTime.textContent = dom.timerToggle.checked ? "10:00 min" : "Untimed";
}

/* ---------------------------------------------------------
   13. Active Quiz Engine
   --------------------------------------------------------- */
function startQuiz(categoryId) {
  const cat = getCategoryById(categoryId || state.selectedCategoryId);
  state.selectedCategoryId = cat.id;
  state.timerEnabled = dom.timerToggle.checked;

  // Randomize question order AND option order while keeping answer matching intact
  const rawQuestions = getQuestionsForCategory(cat.id);
  state.activeQuestions = shuffleArray(rawQuestions).map((q) => ({
    ...q,
    options: shuffleArray(q.options)
  }));

  state.currentIndex = 0;
  state.answers = {};
  state.remainingSeconds = QUIZ_DURATION_SECONDS;
  state.quizStartTimestamp = Date.now();
  state.quizActive = true;
  state.reviewFilter = "all";

  dom.quizCatBadge.textContent = cat.name;

  // Timer setup
  stopTimer();
  if (state.timerEnabled) {
    dom.quizTimer.classList.remove("hidden", "warning", "danger");
    dom.timerDisplay.textContent = formatTime(state.remainingSeconds);
    startTimer();
  } else {
    dom.quizTimer.classList.add("hidden");
  }

  switchView("quiz");
  renderQuestion();
  renderPalette();
  updateProgressUI();

  showToast(`Started ${cat.name} quiz (${state.activeQuestions.length} questions).`, "info");
}

function startTimer() {
  stopTimer();
  state.timerIntervalId = setInterval(() => {
    state.remainingSeconds = Math.max(0, state.remainingSeconds - 1);
    dom.timerDisplay.textContent = formatTime(state.remainingSeconds);

    // Visual timer warnings
    dom.quizTimer.classList.toggle("warning", state.remainingSeconds <= 120 && state.remainingSeconds > 30);
    dom.quizTimer.classList.toggle("danger", state.remainingSeconds <= 30);

    if (state.remainingSeconds === 120) {
      showToast("2 minutes remaining!", "warning");
    } else if (state.remainingSeconds === 30) {
      showToast("Only 30 seconds left! Finish up soon.", "warning");
    }

    if (state.remainingSeconds <= 0) {
      stopTimer();
      showToast("Time is up! Submitting your quiz automatically.", "error", 4500);
      finalizeQuiz(true);
    }
  }, 1000);
}

function stopTimer() {
  if (state.timerIntervalId !== null) {
    clearInterval(state.timerIntervalId);
    state.timerIntervalId = null;
  }
}

function renderQuestion() {
  const total = state.activeQuestions.length;
  const currentQ = state.activeQuestions[state.currentIndex];
  if (!currentQ) return;

  const selectedAnswer = state.answers[currentQ.id] || null;

  // Smooth swap animation
  dom.questionCard.classList.remove("animate-swap");
  void dom.questionCard.offsetWidth;
  dom.questionCard.classList.add("animate-swap");

  dom.quizQuestionIndicator.textContent = `Question ${state.currentIndex + 1} of ${total}`;
  dom.questionNumChip.textContent = `Q${state.currentIndex + 1}`;
  dom.questionText.textContent = currentQ.question;
  dom.clearAnswerBtn.classList.toggle("hidden", !selectedAnswer);

  dom.optionsList.innerHTML = currentQ.options
    .map((option, idx) => {
      const isSelected = selectedAnswer === option;
      const label = OPTION_LABELS[idx] || String(idx + 1);
      return `
        <button
          type="button"
          class="option-btn ${isSelected ? "selected" : ""}"
          role="radio"
          aria-checked="${isSelected ? "true" : "false"}"
          data-option-index="${idx}"
        >
          <span class="option-letter">${label}</span>
          <span class="option-text">${escapeHTML(option)}</span>
          <span class="option-check" aria-hidden="true">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
          </span>
        </button>
      `;
    })
    .join("");

  // Prev / Next button states
  dom.prevQuestionBtn.disabled = state.currentIndex === 0;
  const isLast = state.currentIndex === total - 1;
  dom.nextQuestionBtn.classList.toggle("hidden", isLast);
}

function selectOptionByIndex(optionIndex) {
  const currentQ = state.activeQuestions[state.currentIndex];
  if (!currentQ || optionIndex < 0 || optionIndex >= currentQ.options.length) return;

  const chosen = currentQ.options[optionIndex];
  state.answers[currentQ.id] = chosen;

  renderQuestion();
  renderPalette();
  updateProgressUI();
}

function clearCurrentSelection() {
  const currentQ = state.activeQuestions[state.currentIndex];
  if (!currentQ) return;
  delete state.answers[currentQ.id];
  renderQuestion();
  renderPalette();
  updateProgressUI();
}

function goToQuestion(index) {
  if (index < 0 || index >= state.activeQuestions.length) return;
  state.currentIndex = index;
  renderQuestion();
  renderPalette();
}

function renderPalette() {
  dom.paletteGrid.innerHTML = state.activeQuestions
    .map((q, idx) => {
      const isCurrent = idx === state.currentIndex;
      const isAnswered = Object.prototype.hasOwnProperty.call(state.answers, q.id);
      const classes = ["palette-btn"];
      if (isAnswered) classes.push("answered");
      if (isCurrent) classes.push("current");
      return `
        <button
          type="button"
          class="${classes.join(" ")}"
          data-q-index="${idx}"
          aria-label="Go to question ${idx + 1}${isAnswered ? " (answered)" : " (unanswered)"}"
          ${isCurrent ? 'aria-current="step"' : ""}
        >${idx + 1}</button>
      `;
    })
    .join("");
}

function updateProgressUI() {
  const total = state.activeQuestions.length;
  const answeredCount = state.activeQuestions.filter((q) =>
    Object.prototype.hasOwnProperty.call(state.answers, q.id)
  ).length;
  const percent = total > 0 ? Math.round((answeredCount / total) * 100) : 0;

  dom.progressAnsweredText.textContent = `${answeredCount} of ${total} answered`;
  dom.progressPercentText.textContent = `${percent}% complete`;
  dom.paletteCount.textContent = `${answeredCount}/${total}`;
  dom.quizProgressFill.style.width = `${percent}%`;
  dom.quizProgressBar.setAttribute("aria-valuenow", String(percent));
}

/* ---------------------------------------------------------
   14. Submission & Score Calculation
   --------------------------------------------------------- */
function handleManualSubmitRequest() {
  const total = state.activeQuestions.length;
  const answeredCount = state.activeQuestions.filter((q) =>
    Object.prototype.hasOwnProperty.call(state.answers, q.id)
  ).length;
  const unansweredCount = total - answeredCount;

  if (unansweredCount > 0) {
    openConfirmModal({
      title: "Unanswered Questions Remaining",
      message: `You still have ${unansweredCount} unanswered ${unansweredCount === 1 ? "question" : "questions"}. Do you want to submit your quiz anyway?`,
      confirmText: "Submit Anyway",
      cancelText: "Keep Answering",
      confirmClass: "btn-success",
      variant: "warn",
      extraHtml: `<span>Answered: <strong>${answeredCount}</strong></span><span>Unanswered: <strong>${unansweredCount}</strong></span>`,
      onConfirm: () => finalizeQuiz(false),
      onCancel: () => {
        // Jump to first unanswered question to be helpful
        const firstUnanswered = state.activeQuestions.findIndex(
          (q) => !Object.prototype.hasOwnProperty.call(state.answers, q.id)
        );
        if (firstUnanswered !== -1) goToQuestion(firstUnanswered);
      }
    });
  } else {
    openConfirmModal({
      title: "Ready to Submit?",
      message: `You have answered all ${total} questions. Submit now to see your score and detailed answer review.`,
      confirmText: "Submit Quiz",
      cancelText: "Review Again",
      confirmClass: "btn-success",
      variant: "default",
      extraHtml: `<span>Answered: <strong>${answeredCount} / ${total}</strong></span>`,
      onConfirm: () => finalizeQuiz(false)
    });
  }
}

function getPerformanceFeedback(percentage) {
  if (percentage >= 90) {
    return {
      grade: "Outstanding",
      heading: "Outstanding Mastery!",
      message: "Incredible performance! You demonstrated deep command of this subject."
    };
  }
  if (percentage >= 75) {
    return {
      grade: "Great Work",
      heading: "Great Job!",
      message: "Strong score! Review the few missed items below to reach perfection."
    };
  }
  if (percentage >= 60) {
    return {
      grade: "Good Effort",
      heading: "Solid Effort!",
      message: "You have a solid foundation. A quick review of the explanations will boost your mastery."
    };
  }
  if (percentage >= 40) {
    return {
      grade: "Keep Going",
      heading: "Keep Practicing!",
      message: "You're making progress. Read through each explanation and retake the quiz to improve."
    };
  }
  return {
    grade: "Needs Review",
    heading: "Good Start — Time to Review!",
    message: "Don't get discouraged! Use the answer review below to strengthen the core concepts."
  };
}

function finalizeQuiz(wasAutoSubmitted = false) {
  if (!state.quizActive) return;

  stopTimer();
  state.quizActive = false;

  const cat = getCategoryById(state.selectedCategoryId);
  const totalQuestions = state.activeQuestions.length;

  let correctAnswers = 0;
  let incorrectAnswers = 0;
  let unansweredQuestions = 0;

  const reviewedItems = state.activeQuestions.map((q, index) => {
    const hasAnswered = Object.prototype.hasOwnProperty.call(state.answers, q.id);
    const userAnswer = hasAnswered ? state.answers[q.id] : null;
    let status = "unanswered";

    if (!hasAnswered) {
      unansweredQuestions++;
      status = "unanswered";
    } else if (userAnswer === q.correctAnswer) {
      correctAnswers++;
      status = "correct";
    } else {
      incorrectAnswers++;
      status = "incorrect";
    }

    return {
      number: index + 1,
      question: q.question,
      userAnswer,
      correctAnswer: q.correctAnswer,
      explanation: q.explanation,
      status
    };
  });

  // Exact formula required by specification
  const percentage = totalQuestions > 0 ? (correctAnswers / totalQuestions) * 100 : 0;

  const elapsedSeconds = state.timerEnabled
    ? Math.min(QUIZ_DURATION_SECONDS, Math.max(0, QUIZ_DURATION_SECONDS - state.remainingSeconds))
    : Math.max(0, Math.floor((Date.now() - (state.quizStartTimestamp || Date.now())) / 1000));

  const completedAt = new Date().toISOString();

  const resultRecord = {
    id: `attempt_${Date.now()}`,
    category: cat.id,
    categoryName: cat.name,
    totalQuestions,
    correctAnswers,
    incorrectAnswers,
    unansweredQuestions,
    percentage,
    timeTaken: elapsedSeconds,
    timerEnabled: state.timerEnabled,
    wasAutoSubmitted,
    completedAt
  };

  state.lastResult = { ...resultRecord, reviewedItems };
  addHistoryEntry(resultRecord);
  renderResultsView(state.lastResult);
  switchView("results");

  if (!wasAutoSubmitted) {
    showToast(`Quiz submitted! You scored ${formatPercent(percentage)}.`, "success");
  }
}

/* ---------------------------------------------------------
   15. Results Dashboard & Answer Review
   --------------------------------------------------------- */
function renderResultsView(result) {
  const feedback = getPerformanceFeedback(result.percentage);

  dom.resultCategoryBadge.textContent = result.categoryName;
  dom.resultDate.textContent = `Completed ${formatDate(result.completedAt)}${result.wasAutoSubmitted ? " (Auto-submitted)" : ""}`;
  dom.resultPercentage.textContent = formatPercent(result.percentage);
  dom.resultGradeLabel.textContent = feedback.grade;
  dom.resultsHeading.textContent = feedback.heading;
  dom.resultMessage.textContent = feedback.message;

  dom.resTotal.textContent = String(result.totalQuestions);
  dom.resCorrect.textContent = String(result.correctAnswers);
  dom.resIncorrect.textContent = String(result.incorrectAnswers);
  dom.resUnanswered.textContent = String(result.unansweredQuestions);

  dom.resultTimeNote.textContent = result.timerEnabled
    ? `Time used: ${formatTime(result.timeTaken)} of ${formatTime(QUIZ_DURATION_SECONDS)}`
    : `Completed in untimed mode (${formatTime(result.timeTaken)} elapsed)`;

  // Animate circular score ring
  dom.scoreRingProgress.style.strokeDasharray = String(SCORE_RING_CIRCUMFERENCE);
  dom.scoreRingProgress.style.strokeDashoffset = String(SCORE_RING_CIRCUMFERENCE);
  requestAnimationFrame(() => {
    const offset = SCORE_RING_CIRCUMFERENCE * (1 - result.percentage / 100);
    dom.scoreRingProgress.style.strokeDashoffset = String(offset);
  });

  // Reset review section collapsed state with rendered items ready
  dom.reviewSection.classList.add("hidden");
  state.reviewFilter = "all";
  document.querySelectorAll(".filter-chip").forEach((chip) => {
    chip.classList.toggle("active", chip.dataset.filter === "all");
  });
  renderReviewList();
}

function renderReviewList() {
  if (!state.lastResult) return;

  const items = state.lastResult.reviewedItems.filter((item) => {
    if (state.reviewFilter === "all") return true;
    return item.status === state.reviewFilter;
  });

  if (items.length === 0) {
    dom.reviewList.innerHTML = `
      <div class="glass-card empty-state">
        <h3>No ${escapeHTML(state.reviewFilter)} questions</h3>
        <p>Select another filter above to inspect the rest of your answers.</p>
      </div>
    `;
    return;
  }

  dom.reviewList.innerHTML = items
    .map((item) => {
      const badgeLabel =
        item.status === "correct"
          ? "Correct"
          : item.status === "incorrect"
          ? "Incorrect"
          : "Unanswered";

      const badgeIcon =
        item.status === "correct"
          ? `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`
          : item.status === "incorrect"
          ? `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`
          : `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`;

      const userBoxClass =
        item.status === "correct"
          ? "box-correct"
          : item.status === "incorrect"
          ? "box-incorrect"
          : "box-unanswered";

      return `
        <article class="review-item glass-card status-${item.status}">
          <div class="review-item-top">
            <span class="review-qnum">Question ${item.number}</span>
            <span class="status-badge ${item.status}">${badgeIcon} ${badgeLabel}</span>
          </div>
          <h4 class="review-question">${escapeHTML(item.question)}</h4>
          <div class="review-answers">
            <div class="review-answer-box ${userBoxClass}">
              <span>Your Answer</span>
              <strong>${item.userAnswer ? escapeHTML(item.userAnswer) : "Not answered"}</strong>
            </div>
            <div class="review-answer-box box-correct">
              <span>Correct Answer</span>
              <strong>${escapeHTML(item.correctAnswer)}</strong>
            </div>
          </div>
          <div class="review-explanation">
            <strong>Explanation:</strong> ${escapeHTML(item.explanation)}
          </div>
        </article>
      `;
    })
    .join("");
}

/* ---------------------------------------------------------
   16. Event Listeners & Keyboard Accessibility
   --------------------------------------------------------- */
function bindEvents() {
  // Sticky header scroll elevation
  window.addEventListener("scroll", () => {
    dom.header.classList.toggle("scrolled", window.scrollY > 18);
  });

  // Mobile nav toggle
  dom.mobileMenuBtn.addEventListener("click", () => {
    const isOpen = dom.navLinks.classList.toggle("open");
    dom.mobileMenuBtn.classList.toggle("open", isOpen);
    dom.mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
  });

  // Brand logo
  dom.brandLogo.addEventListener("click", (e) => {
    e.preventDefault();
    navigateToHomeSection("home");
  });

  // Primary nav links
  dom.navLinks.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      dom.navLinks.querySelectorAll(".nav-link").forEach((l) => l.classList.remove("active"));
      link.classList.add("active");
      navigateToHomeSection(link.dataset.nav);
    });
  });

  // Footer platform links
  document.querySelectorAll("[data-footer-nav]").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      navigateToHomeSection(link.dataset.footerNav);
    });
  });

  // Start Quiz CTA buttons
  dom.navStartBtn.addEventListener("click", () => openInstructions(state.selectedCategoryId));
  dom.heroStartBtn.addEventListener("click", () => openInstructions(state.selectedCategoryId));

  // Category grid event delegation
  dom.categoriesGrid.addEventListener("click", (e) => {
    const btn = e.target.closest(".start-category-btn");
    if (btn) openInstructions(btn.dataset.categoryId);
  });

  // Footer category links delegation
  dom.footerCategoriesList.addEventListener("click", (e) => {
    const link = e.target.closest(".footer-cat-link");
    if (!link) return;
    e.preventDefault();
    if (state.currentView === "quiz" && state.quizActive) {
      navigateToHomeSection("categories");
    } else {
      openInstructions(link.dataset.categoryId);
    }
  });

  // History table retake button delegation
  dom.historyPanel.addEventListener("click", (e) => {
    const btn = e.target.closest(".history-retake-btn");
    if (btn && btn.dataset.categoryId) {
      openInstructions(btn.dataset.categoryId);
    }
  });

  // Clear history
  dom.clearHistoryBtn.addEventListener("click", () => {
    openConfirmModal({
      title: "Clear Quiz History?",
      message: "This will permanently remove all saved attempts and personal stats from this browser.",
      confirmText: "Clear History",
      cancelText: "Keep History",
      confirmClass: "btn-danger",
      variant: "danger",
      onConfirm: clearQuizHistory
    });
  });

  // Instructions view events
  dom.instructionsBackBtn.addEventListener("click", () => switchView("home"));
  dom.instructionsCancelBtn.addEventListener("click", () => switchView("home"));

  dom.setupCategorySelect.addEventListener("change", (e) => {
    const cat = getCategoryById(e.target.value);
    state.selectedCategoryId = cat.id;
    dom.instructionsCatIcon.innerHTML = cat.icon;
    dom.instructionsTitle.textContent = cat.name;
    dom.instructionsDesc.textContent = cat.description;
    dom.instructionsCount.textContent = String(getQuestionsForCategory(cat.id).length);
  });

  dom.timerToggle.addEventListener("change", () => {
    state.timerEnabled = dom.timerToggle.checked;
    updateInstructionsTimeLabel();
  });

  dom.beginQuizBtn.addEventListener("click", () => startQuiz(state.selectedCategoryId));

  // Quiz view events
  dom.optionsList.addEventListener("click", (e) => {
    const btn = e.target.closest(".option-btn");
    if (!btn) return;
    selectOptionByIndex(Number(btn.dataset.optionIndex));
  });

  dom.clearAnswerBtn.addEventListener("click", clearCurrentSelection);
  dom.prevQuestionBtn.addEventListener("click", () => goToQuestion(state.currentIndex - 1));
  dom.nextQuestionBtn.addEventListener("click", () => goToQuestion(state.currentIndex + 1));
  dom.submitQuizBtn.addEventListener("click", handleManualSubmitRequest);

  dom.paletteGrid.addEventListener("click", (e) => {
    const btn = e.target.closest(".palette-btn");
    if (!btn) return;
    goToQuestion(Number(btn.dataset.qIndex));
  });

  dom.restartQuizBtn.addEventListener("click", () => {
    openConfirmModal({
      title: "Restart Quiz?",
      message: "All selected answers will be cleared and questions will be reshuffled for a fresh attempt.",
      confirmText: "Restart",
      cancelText: "Continue Quiz",
      confirmClass: "btn-primary",
      variant: "warn",
      onConfirm: () => startQuiz(state.selectedCategoryId)
    });
  });

  dom.exitQuizBtn.addEventListener("click", () => {
    openConfirmModal({
      title: "Exit to Home?",
      message: "Your current progress will be discarded if you leave before submitting.",
      confirmText: "Exit Quiz",
      cancelText: "Stay Here",
      confirmClass: "btn-danger",
      variant: "warn",
      onConfirm: () => {
        stopTimer();
        state.quizActive = false;
        switchView("home");
      }
    });
  });

  // Results view events
  dom.reviewAnswersBtn.addEventListener("click", () => {
    const isHidden = dom.reviewSection.classList.contains("hidden");
    dom.reviewSection.classList.toggle("hidden", !isHidden);
    if (isHidden) {
      dom.reviewSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });

  document.querySelectorAll(".filter-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      state.reviewFilter = chip.dataset.filter;
      document.querySelectorAll(".filter-chip").forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      renderReviewList();
    });
  });

  dom.retakeQuizBtn.addEventListener("click", () => startQuiz(state.selectedCategoryId));
  dom.resultsHomeBtn.addEventListener("click", () => switchView("home"));

  // Confirmation Modal buttons & backdrop
  dom.modalCancelBtn.addEventListener("click", () => {
    const cb = activeModalCancelCallback;
    closeConfirmModal();
    if (cb) cb();
  });

  dom.modalConfirmBtn.addEventListener("click", () => {
    const cb = activeModalConfirmCallback;
    closeConfirmModal();
    if (cb) cb();
  });

  dom.confirmModal.addEventListener("click", (e) => {
    if (e.target === dom.confirmModal) {
      closeConfirmModal();
    }
  });

  // Keyboard shortcuts
  document.addEventListener("keydown", (e) => {
    // Escape closes modal or mobile menu
    if (e.key === "Escape") {
      if (!dom.confirmModal.classList.contains("hidden")) {
        closeConfirmModal();
        return;
      }
      closeMobileMenu();
      return;
    }

    // Active quiz keyboard navigation (ignore when modal is open or typing in form field)
    if (
      state.currentView !== "quiz" ||
      !state.quizActive ||
      !dom.confirmModal.classList.contains("hidden")
    ) {
      return;
    }

    const key = e.key.toLowerCase();
    if (["1", "2", "3", "4"].includes(key)) {
      selectOptionByIndex(Number(key) - 1);
    } else if (["a", "b", "c", "d"].includes(key)) {
      selectOptionByIndex(key.charCodeAt(0) - 97);
    } else if (e.key === "ArrowRight") {
      if (state.currentIndex < state.activeQuestions.length - 1) {
        goToQuestion(state.currentIndex + 1);
      }
    } else if (e.key === "ArrowLeft") {
      if (state.currentIndex > 0) {
        goToQuestion(state.currentIndex - 1);
      }
    }
  });
}

/* ---------------------------------------------------------
   17. Initialization
   --------------------------------------------------------- */
function init() {
  if (dom.footerYear) {
    dom.footerYear.textContent = String(new Date().getFullYear());
  }
  renderCategories();
  renderDashboardStats();
  bindEvents();
}

document.addEventListener("DOMContentLoaded", init);
