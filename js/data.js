const TOPICS = [
  { id: 1, name: "Variables", difficulty: "Beginner", reactRelevance: 1, projectId: 1, days: "1-3", weight: 1 },
  { id: 2, name: "Functions", difficulty: "Beginner", reactRelevance: 5, projectId: 1, days: "1-3", weight: 3 },
  { id: 3, name: "Arrow Functions", difficulty: "Beginner", reactRelevance: 5, projectId: 2, days: "4-6", weight: 3 },
  { id: 4, name: "Higher-Order Functions", difficulty: "Intermediate", reactRelevance: 4, projectId: 5, days: "13-15", weight: 3 },
  { id: 5, name: "Arrays & Objects", difficulty: "Intermediate", reactRelevance: 5, projectId: 2, days: "4-6", weight: 3 },
  { id: 6, name: "Destructuring", difficulty: "Intermediate", reactRelevance: 5, projectId: 4, days: "10-12", weight: 3 },
  { id: 7, name: "Rest & Spread", difficulty: "Intermediate", reactRelevance: 5, projectId: 4, days: "10-12", weight: 3 },
  { id: 8, name: "Conditional Operator", difficulty: "Beginner", reactRelevance: 3, projectId: 4, days: "10-12", weight: 2 },
  { id: 9, name: "Optional Chaining", difficulty: "Beginner", reactRelevance: 3, projectId: 4, days: "10-12", weight: 2 },
  { id: 10, name: "map filter reduce sort", difficulty: "Intermediate", reactRelevance: 5, projectId: 3, days: "7-9", weight: 3 },
  { id: 11, name: "Events", difficulty: "Beginner", reactRelevance: 3, projectId: 5, days: "13-15", weight: 2 },
  { id: 12, name: "Intervals", difficulty: "Beginner", reactRelevance: 1, projectId: 5, days: "13-15", weight: 1 },
  { id: 13, name: "Callbacks", difficulty: "Intermediate", reactRelevance: 3, projectId: 5, days: "13-15", weight: 3 },
  { id: 14, name: "Callback Hell", difficulty: "Intermediate", reactRelevance: 1, projectId: 8, days: "22-24", weight: 1 },
  { id: 15, name: "Promises", difficulty: "Advanced", reactRelevance: 5, projectId: 8, days: "22-24", weight: 3 },
  { id: 16, name: "Promise APIs", difficulty: "Advanced", reactRelevance: 4, projectId: 9, days: "25-27", weight: 3 },
  { id: 17, name: "async await", difficulty: "Advanced", reactRelevance: 5, projectId: 8, days: "22-24", weight: 3 },
  { id: 18, name: "try catch", difficulty: "Intermediate", reactRelevance: 3, projectId: 8, days: "22-24", weight: 1 },
  { id: 19, name: "Scope", difficulty: "Intermediate", reactRelevance: 2, projectId: 5, days: "13-15", weight: 2 },
  { id: 20, name: "Closures Basics", difficulty: "Advanced", reactRelevance: 2, projectId: 5, days: "13-15", weight: 2 },
  { id: 21, name: "import export", difficulty: "Intermediate", reactRelevance: 4, projectId: 7, days: "19-21", weight: 2 }
];

const PROJECTS = [
  { id: 1, title: "Expense Tracker", days: [1, 2, 3], concepts: ["Variables", "Functions", "if/else", "return", "DOM", "Events", "values", "basic calculations"] },
  { id: 2, title: "Student Grade & Result Manager", days: [4, 5, 6], concepts: ["Arrays", "Objects", "for", "forEach", "Functions", "Arrow Functions"] },
  { id: 3, title: "Product Search & Shopping Cart", days: [7, 8, 9], concepts: ["map", "filter", "find", "some", "every", "reduce", "sort"] },
  { id: 4, title: "User Dashboard", days: [10, 11, 12], concepts: ["Objects", "Nested Objects", "Destructuring", "Spread", "Rest", "Template Literals", "Conditional Operator", "Optional Chaining"] },
  { id: 5, title: "Quiz & Game App", days: [13, 14, 15], concepts: ["Callbacks", "Higher-Order Functions", "Scope", "Closures", "Events"] },
  { id: 6, title: "Advanced Expense & Budget App", days: [16, 17, 18], concepts: ["State-like Thinking", "Array/Object Mutation", "Immutability", "Event Delegation", "Form Handling", "Validation"] },
  { id: 7, title: "Notes & Journal App", days: [19, 20, 21], concepts: ["LocalStorage", "JSON", "CRUD", "Modules", "import/export"] },
  { id: 8, title: "Weather & Movie Search App", days: [22, 23, 24], concepts: ["Promises", "fetch", "async/await", "try/catch", "Loading States", "Error Handling"] },
  { id: 9, title: "Search + API Dashboard", days: [25, 26, 27], concepts: ["Promise APIs", "Debouncing", "Async Flows", "API Errors", "Multiple Requests"] },
  { id: 10, title: "Mini Real-World Application", days: [28, 29, 30], concepts: ["Arrays", "Objects", "Functions", "map/filter/reduce", "Destructuring", "Spread", "Callbacks", "Promises", "async/await", "fetch", "DOM", "Events", "Error Handling"] }
];

const DAILY_TASKS = [
  { id: 'watch', label: 'Watch & Learn' },
  { id: 'understand', label: 'Understand' },
  { id: 'inspect', label: 'Inspect Project' },
  { id: 'break', label: 'Break Code' },
  { id: 'debug', label: 'Debug' },
  { id: 'modify', label: 'Modify' },
  { id: 'explain', label: 'Explain Back' }
];

const ACHIEVEMENTS = [
  { id: 'first_step', icon: '🔓', title: 'First Step', desc: 'Complete your first concept' },
  { id: 'seven_day', icon: '🔥', title: '7 Day Warrior', desc: 'Complete 7 days' },
  { id: 'function_master', icon: '🧠', title: 'Function Master', desc: 'Master Functions + Arrow Functions' },
  { id: 'array_beast', icon: '⚡', title: 'Array Beast', desc: 'Master map + filter + reduce + sort' },
  { id: 'browser_builder', icon: '🌐', title: 'Browser Builder', desc: 'Complete DOM + Events project' },
  { id: 'async_warrior', icon: '☁️', title: 'Async Warrior', desc: 'Master Promises + async/await' },
  { id: 'project_finisher', icon: '🚀', title: 'Project Finisher', desc: 'Complete all 10 projects' },
  { id: 'react_ready', icon: '⚛️', title: 'React Ready', desc: 'Pass the final JavaScript assessment' }
];

const FINAL_ASSESSMENT = [
  "Code Reading",
  "Debugging",
  "What Happens If",
  "Arrays",
  "Objects",
  "Functions",
  "DOM",
  "Events",
  "Promises",
  "Async & Await",
  "API Problems",
  "Logic Problems",
  "Final Project"
];


