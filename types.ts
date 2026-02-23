export interface Topic {
  id: string;
  title: string;
  subtopics: string[];
  difficulty: 'Easy' | 'Medium' | 'Hard';
  estimatedTime: string;
}

export interface Video {
  id: string;
  title: string;
  channel: string;
  url: string;
  duration: string;
  language: 'English' | 'Hindi';
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
}

export interface Note {
  id: string;
  title: string;
  content: string;
  type: 'Cheat Sheet' | 'Notes' | 'Code Snippet' | 'Full Notes';
}

export interface PracticeQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
}

export interface CodingProblem {
  id: string;
  title: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  category?: string;
  problemStatement: string;
  inputFormat?: string;
  outputFormat?: string;
  constraints?: string;
  testCases?: { input: string; output: string }[];
  approach?: string;
  solution?: string;
}

export interface ProjectIdea {
  id: string;
  title: string;
  description: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced' | 'Capstone';
  techStack: string[];
  features: string[];
  learningOutcome?: string;
}

export interface LanguageContent {
  name: string;
  icon: string;
  description: string;
  prerequisites: string[];
  topics: Topic[];
  videos: Video[];
  notes: Note[];
  questions: PracticeQuestion[];
  codingProblems?: CodingProblem[];
  projects?: ProjectIdea[];
}

export const languageData: Record<string, LanguageContent> = {
  C: {
    name: 'C Programming',
    icon: '🔧',
    description: 'Foundation of system programming and embedded development.',
    prerequisites: ['Basic Math', 'Logical Thinking'],
    topics: [
      { id: 'c1', title: 'Introduction to C', subtopics: ['History', 'Setup Environment', 'First Program', 'Compilation Process'], difficulty: 'Easy', estimatedTime: '3 hrs' },
      { id: 'c2', title: 'Variables & Data Types', subtopics: ['int, float, char', 'Constants', 'Type Casting', 'sizeof operator'], difficulty: 'Easy', estimatedTime: '4 hrs' },
      { id: 'c3', title: 'Control Statements', subtopics: ['if-else', 'switch-case', 'Ternary Operator', 'Nested Conditions'], difficulty: 'Easy', estimatedTime: '4 hrs' },
      { id: 'c4', title: 'Loops', subtopics: ['for loop', 'while loop', 'do-while', 'break & continue', 'Nested loops'], difficulty: 'Medium', estimatedTime: '5 hrs' },
      { id: 'c5', title: 'Functions', subtopics: ['Function Declaration', 'Parameters', 'Recursion', 'Call by Value/Reference'], difficulty: 'Medium', estimatedTime: '6 hrs' },
      { id: 'c6', title: 'Arrays & Strings', subtopics: ['1D Arrays', '2D Arrays', 'String Functions', 'Character Arrays'], difficulty: 'Medium', estimatedTime: '6 hrs' },
      { id: 'c7', title: 'Pointers', subtopics: ['Pointer Basics', 'Pointer Arithmetic', 'Pointers & Arrays', 'Double Pointers', 'Function Pointers'], difficulty: 'Hard', estimatedTime: '8 hrs' },
      { id: 'c8', title: 'Structures & Unions', subtopics: ['Defining Structures', 'Nested Structures', 'Unions', 'typedef', 'Bit Fields'], difficulty: 'Hard', estimatedTime: '5 hrs' },
      { id: 'c9', title: 'File Handling', subtopics: ['File Operations', 'fread/fwrite', 'fprintf/fscanf', 'Binary Files'], difficulty: 'Hard', estimatedTime: '5 hrs' },
      { id: 'c10', title: 'Dynamic Memory', subtopics: ['malloc', 'calloc', 'realloc', 'free', 'Memory Leaks'], difficulty: 'Hard', estimatedTime: '6 hrs' },
      { id: 'c11', title: 'Preprocessor Directives', subtopics: ['#define', '#include', '#ifdef', 'Macros', 'Conditional Compilation'], difficulty: 'Medium', estimatedTime: '3 hrs' },
      { id: 'c12', title: 'Advanced C Concepts', subtopics: ['Volatile keyword', 'Inline functions', 'Bit manipulation', 'Command line args', 'Variadic functions'], difficulty: 'Hard', estimatedTime: '6 hrs' },
    ],
    videos: [
      { id: 'cv1', title: 'C Programming Full Course', channel: 'freeCodeCamp', url: 'https://www.youtube.com/watch?v=KJgsSFOSQv0', duration: '3h 46m', language: 'English', difficulty: 'Beginner' },
      { id: 'cv2', title: 'C Language Tutorial for Beginners', channel: 'Programming with Mosh', url: 'https://www.youtube.com/watch?v=87SH2Cn0s9A', duration: '1h 30m', language: 'English', difficulty: 'Beginner' },
      { id: 'cv3', title: 'C Programming in Hindi', channel: 'Code with Harry', url: 'https://www.youtube.com/watch?v=7Dh73z3icd8', duration: '4h 20m', language: 'Hindi', difficulty: 'Beginner' },
      { id: 'cv4', title: 'Pointers in C Explained', channel: 'CS Dojo', url: 'https://www.youtube.com/watch?v=zuegQmMdy8M', duration: '30m', language: 'English', difficulty: 'Intermediate' },
      { id: 'cv5', title: 'C Programming & Data Structures', channel: "Jenny's Lectures", url: 'https://www.youtube.com/watch?v=EQo5nS2Onsw', duration: '8h', language: 'English', difficulty: 'Advanced' },
    ],
  notes: [
      { id: 'cn1', title: 'Introduction to C', content: '## Definition\nC is a general-purpose, procedural programming language developed by Dennis Ritchie in 1972. It is one of the most widely used languages for system programming.\n\n## Syntax\n```c\n#include <stdio.h>\n\nint main() {\n  printf("Hello, World!\\n");\n  return 0;\n}\n```\n\n## Explanation\n- `#include <stdio.h>` — includes the Standard I/O header file so you can use printf/scanf.\n- `int main()` — the entry point of every C program. The OS calls this function first.\n- `printf()` — prints output to the console. Use format specifiers like %d, %f, %c.\n- `return 0;` — tells the OS the program finished successfully.\n\n## Example\n```c\n#include <stdio.h>\n\nint main() {\n  int age = 20;\n  char name[] = "Rahul";\n  printf("Name: %s, Age: %d\\n", name, age);\n  return 0;\n}\n// Output: Name: Rahul, Age: 20\n```', type: 'Full Notes' },
      { id: 'cn2', title: 'Variables & Data Types', content: '## Definition\nVariables are named memory locations that store data. Data types define what kind of data a variable can hold.\n\n## Syntax\n```c\nint a = 10;       // Integer (4 bytes)\nfloat b = 3.14;   // Decimal (4 bytes)\nchar c = \'A\';     // Character (1 byte)\ndouble d = 3.14159; // Double precision (8 bytes)\n```\n\n## Explanation\n- **int** — stores whole numbers (e.g., 5, -100, 0)\n- **float** — stores decimal numbers with ~6 digits precision\n- **double** — stores decimal numbers with ~15 digits precision\n- **char** — stores a single character (uses ASCII values internally)\n- Use `sizeof(type)` to check the size of any data type on your system.\n\n## Example\n```c\n#include <stdio.h>\n\nint main() {\n  int marks = 95;\n  float percentage = 94.5;\n  char grade = \'A\';\n  printf("Marks: %d\\n", marks);\n  printf("Percentage: %.1f\\n", percentage);\n  printf("Grade: %c\\n", grade);\n  printf("Size of int: %lu bytes\\n", sizeof(int));\n  return 0;\n}\n```', type: 'Full Notes' },
      { id: 'cn3', title: 'Control Statements', content: '## Definition\nControl statements determine the flow of execution in a program. They allow decisions and branching.\n\n## Syntax\n```c\n// if-else\nif (condition) {\n  // code if true\n} else if (another_condition) {\n  // code if this is true\n} else {\n  // code if all false\n}\n\n// switch-case\nswitch (variable) {\n  case value1: /* code */ break;\n  case value2: /* code */ break;\n  default: /* code */\n}\n```\n\n## Explanation\n- **if-else** — checks a condition and runs different code based on whether it is true or false.\n- **switch-case** — used when you have multiple possible values for a variable. Cleaner than many if-else.\n- **Ternary operator** — shorthand: `result = (a > b) ? a : b;`\n- Always use `break` in switch-case to prevent fall-through.\n\n## Example\n```c\n#include <stdio.h>\n\nint main() {\n  int marks = 75;\n  if (marks >= 90) printf("Grade A\\n");\n  else if (marks >= 70) printf("Grade B\\n");\n  else if (marks >= 50) printf("Grade C\\n");\n  else printf("Fail\\n");\n  // Output: Grade B\n  return 0;\n}\n```', type: 'Full Notes' },
      { id: 'cn4', title: 'Loops in C', content: '## Definition\nLoops allow you to execute a block of code repeatedly until a condition is met.\n\n## Syntax\n```c\n// for loop\nfor (int i = 0; i < n; i++) {\n  // code\n}\n\n// while loop\nwhile (condition) {\n  // code\n}\n\n// do-while loop\ndo {\n  // code (runs at least once)\n} while (condition);\n```\n\n## Explanation\n- **for loop** — best when you know how many times to repeat. Has init, condition, and update in one line.\n- **while loop** — best when you don\'t know how many iterations. Checks condition BEFORE each iteration.\n- **do-while** — similar to while but guarantees at least ONE execution.\n- **break** — exits the loop immediately.\n- **continue** — skips the rest of current iteration, goes to next.\n\n## Example\n```c\n// Print multiplication table of 5\n#include <stdio.h>\n\nint main() {\n  for (int i = 1; i <= 10; i++) {\n    printf("5 x %d = %d\\n", i, 5 * i);\n  }\n  return 0;\n}\n```', type: 'Full Notes' },
      { id: 'cn5', title: 'Functions in C', content: '## Definition\nA function is a reusable block of code that performs a specific task. Functions make code modular and easier to debug.\n\n## Syntax\n```c\n// Function declaration (prototype)\nreturnType functionName(parameters);\n\n// Function definition\nint add(int a, int b) {\n  return a + b;\n}\n\n// Function call\nint result = add(5, 3);\n```\n\n## Explanation\n- **Declaration** — tells the compiler about the function before it is used.\n- **Definition** — contains the actual code of the function.\n- **Call by Value** — a copy of the variable is passed. Changes inside the function don\'t affect the original.\n- **Call by Reference** — the address is passed using pointers. Changes affect the original variable.\n- **Recursion** — a function calling itself. Must have a base case to stop.\n\n## Example\n```c\n#include <stdio.h>\n\n// Recursive factorial\nint factorial(int n) {\n  if (n <= 1) return 1;   // Base case\n  return n * factorial(n - 1);\n}\n\nint main() {\n  printf("5! = %d\\n", factorial(5)); // Output: 120\n  return 0;\n}\n```', type: 'Full Notes' },
      { id: 'cn6', title: 'Arrays & Strings', content: '## Definition\nAn array is a collection of elements of the same data type stored in contiguous memory. A string in C is a character array ending with \'\\0\'.\n\n## Syntax\n```c\nint arr[5] = {1, 2, 3, 4, 5};   // Integer array\nchar str[] = "Hello";             // String (auto adds \\0)\nint matrix[2][3] = {{1,2,3},{4,5,6}}; // 2D array\n```\n\n## Explanation\n- Arrays are **zero-indexed** — first element is at index 0.\n- Array size is fixed at declaration in C (no dynamic resizing).\n- Strings are char arrays terminated by `\\0` (null character).\n- Common string functions: `strlen()`, `strcpy()`, `strcmp()`, `strcat()` from `<string.h>`.\n- 2D arrays are like tables with rows and columns.\n\n## Example\n```c\n#include <stdio.h>\n#include <string.h>\n\nint main() {\n  int marks[] = {90, 85, 78, 92, 88};\n  int sum = 0;\n  for (int i = 0; i < 5; i++) sum += marks[i];\n  printf("Average: %.1f\\n", sum / 5.0);\n\n  char name[] = "Rahul";\n  printf("Name: %s, Length: %lu\\n", name, strlen(name));\n  return 0;\n}\n```', type: 'Full Notes' },
      { id: 'cn7', title: 'Pointers', content: '## Definition\nA pointer is a variable that stores the memory address of another variable. Pointers are fundamental to C and enable dynamic memory, efficient array handling, and more.\n\n## Syntax\n```c\nint x = 10;\nint *ptr = &x;   // ptr stores address of x\nprintf("%d", *ptr); // Dereference: prints 10\n```\n\n## Explanation\n- `&` (Address-of operator) — gives the memory address of a variable.\n- `*` (Dereference operator) — accesses the value at a pointer\'s address.\n- **Pointer arithmetic** — `ptr + 1` moves to the next element (based on data type size).\n- **NULL pointer** — a pointer that points to nothing: `int *p = NULL;`\n- **Dangling pointer** — a pointer to freed/invalid memory. Always set to NULL after freeing.\n- Pointers and arrays are closely related: `arr[i]` is the same as `*(arr + i)`.\n\n## Example\n```c\n#include <stdio.h>\n\nvoid swap(int *a, int *b) {\n  int temp = *a;\n  *a = *b;\n  *b = temp;\n}\n\nint main() {\n  int x = 5, y = 10;\n  swap(&x, &y);\n  printf("x=%d, y=%d\\n", x, y); // x=10, y=5\n  return 0;\n}\n```', type: 'Full Notes' },
      { id: 'cn8', title: 'Structures & Unions', content: '## Definition\nA structure groups different data types under one name. A union is similar but all members share the same memory location.\n\n## Syntax\n```c\nstruct Student {\n  char name[50];\n  int age;\n  float gpa;\n};\n\nunion Data {\n  int i;\n  float f;\n  char c;\n};\n```\n\n## Explanation\n- **struct** — each member has its own memory. Total size = sum of all members (+ padding).\n- **union** — all members share memory. Size = size of largest member. Only one member holds a value at a time.\n- Use `typedef` to create shorter names: `typedef struct Student Student;`\n- Access members with `.` (dot) for variables and `->` (arrow) for pointers.\n\n## Example\n```c\n#include <stdio.h>\n#include <string.h>\n\ntypedef struct {\n  char name[50];\n  int roll;\n  float cgpa;\n} Student;\n\nint main() {\n  Student s1;\n  strcpy(s1.name, "Rahul");\n  s1.roll = 101;\n  s1.cgpa = 8.5;\n  printf("%s (Roll: %d) - CGPA: %.1f\\n", s1.name, s1.roll, s1.cgpa);\n  return 0;\n}\n```', type: 'Full Notes' },
      { id: 'cn9', title: 'File Handling', content: '## Definition\nFile handling allows programs to read from and write to files on disk, enabling data persistence.\n\n## Syntax\n```c\nFILE *fp = fopen("data.txt", "r");  // Open for reading\nfprintf(fp, "Hello");                // Write to file\nfscanf(fp, "%s", buffer);            // Read from file\nfclose(fp);                          // Close file\n```\n\n## Explanation\n- **Modes**: "r" (read), "w" (write/create), "a" (append), "rb"/"wb" (binary).\n- Always check if `fopen()` returns NULL (file not found).\n- `fprintf/fscanf` — formatted file I/O (like printf/scanf but for files).\n- `fgets/fputs` — read/write strings line by line.\n- `fread/fwrite` — binary file I/O for raw data.\n- **Always close files** with `fclose()` to flush buffers and free resources.\n\n## Example\n```c\n#include <stdio.h>\n\nint main() {\n  // Writing to a file\n  FILE *fp = fopen("students.txt", "w");\n  if (fp == NULL) { printf("Error!\\n"); return 1; }\n  fprintf(fp, "Rahul 95\\n");\n  fprintf(fp, "Priya 88\\n");\n  fclose(fp);\n\n  // Reading from the file\n  char name[50]; int marks;\n  fp = fopen("students.txt", "r");\n  while (fscanf(fp, "%s %d", name, &marks) != EOF) {\n    printf("%s scored %d\\n", name, marks);\n  }\n  fclose(fp);\n  return 0;\n}\n```', type: 'Full Notes' },
      { id: 'cn10', title: 'Dynamic Memory Allocation', content: '## Definition\nDynamic memory allocation lets you request memory at runtime from the heap, giving flexibility when array sizes are unknown at compile time.\n\n## Syntax\n```c\nint *p = (int *)malloc(n * sizeof(int));  // Uninitialized\nint *q = (int *)calloc(n, sizeof(int));   // Zero-initialized\np = (int *)realloc(p, new_size);           // Resize\nfree(p);                                   // Deallocate\n```\n\n## Explanation\n- **malloc(size)** — allocates `size` bytes. Memory contains garbage values.\n- **calloc(n, size)** — allocates `n * size` bytes. All bytes set to 0.\n- **realloc(ptr, size)** — resizes previously allocated memory. May move data to new location.\n- **free(ptr)** — releases memory back to the system. Set pointer to NULL after freeing.\n- Forgetting to `free()` causes **memory leaks**.\n- Accessing freed memory causes **undefined behavior** (dangling pointer).\n\n## Example\n```c\n#include <stdio.h>\n#include <stdlib.h>\n\nint main() {\n  int n;\n  printf("How many numbers? ");\n  scanf("%d", &n);\n  int *arr = (int *)malloc(n * sizeof(int));\n  if (arr == NULL) { printf("Memory error!\\n"); return 1; }\n  for (int i = 0; i < n; i++) {\n    arr[i] = i * 10;\n    printf("%d ", arr[i]);\n  }\n  free(arr);\n  arr = NULL;\n  return 0;\n}\n```', type: 'Full Notes' },
    ],
    questions: [
      { id: 'cq1', question: 'What is the size of int in C (32-bit system)?', options: ['2 bytes', '4 bytes', '8 bytes', '1 byte'], correctAnswer: 1, explanation: 'On a 32-bit system, int is typically 4 bytes.', difficulty: 'Easy' },
      { id: 'cq2', question: 'Which operator accesses the value at a pointer address?', options: ['&', '*', '->', '.'], correctAnswer: 1, explanation: 'The * (dereference) operator accesses the value at the pointer address.', difficulty: 'Easy' },
      { id: 'cq3', question: 'What does malloc() return on failure?', options: ['0', '-1', 'NULL', 'undefined'], correctAnswer: 2, explanation: 'malloc() returns NULL if memory allocation fails.', difficulty: 'Medium' },
      { id: 'cq4', question: 'What is the output of: printf("%d", 5 + 3 * 2)?', options: ['16', '11', '13', '10'], correctAnswer: 1, explanation: '3*2=6 first, then 5+6=11.', difficulty: 'Easy' },
      { id: 'cq5', question: 'Which is NOT a valid storage class in C?', options: ['auto', 'register', 'static', 'dynamic'], correctAnswer: 3, explanation: '"dynamic" is not a storage class. Valid: auto, register, static, extern.', difficulty: 'Medium' },
      { id: 'cq6', question: 'What is the output of sizeof(char)?', options: ['1', '2', '4', 'Depends on compiler'], correctAnswer: 0, explanation: 'sizeof(char) is always 1 byte by definition in C.', difficulty: 'Easy' },
      { id: 'cq7', question: 'Which function is used to allocate memory for an array in C?', options: ['malloc', 'calloc', 'Both malloc and calloc', 'alloc'], correctAnswer: 2, explanation: 'Both malloc and calloc can allocate array memory; calloc initializes to zero.', difficulty: 'Medium' },
      { id: 'cq8', question: 'What happens when you free() a pointer twice?', options: ['Nothing', 'Undefined behavior', 'Compilation error', 'Returns -1'], correctAnswer: 1, explanation: 'Double free causes undefined behavior and potential security vulnerabilities.', difficulty: 'Hard' },
      { id: 'cq9', question: 'What is a dangling pointer?', options: ['Pointer to NULL', 'Pointer to freed memory', 'Uninitialized pointer', 'Pointer to stack'], correctAnswer: 1, explanation: 'A dangling pointer points to memory that has been freed/deallocated.', difficulty: 'Medium' },
      { id: 'cq10', question: 'Which header file is needed for printf?', options: ['stdlib.h', 'stdio.h', 'string.h', 'conio.h'], correctAnswer: 1, explanation: 'printf is declared in stdio.h (standard input/output).', difficulty: 'Easy' },
      { id: 'cq11', question: 'What does the continue statement do?', options: ['Exits the loop', 'Skips to next iteration', 'Exits the function', 'Pauses execution'], correctAnswer: 1, explanation: 'continue skips the rest of the current iteration and moves to the next.', difficulty: 'Easy' },
      { id: 'cq12', question: 'What is the correct way to declare a constant in C?', options: ['constant int x = 5;', 'const int x = 5;', 'int const x = 5;', 'Both B and C'], correctAnswer: 3, explanation: 'Both "const int x" and "int const x" are valid constant declarations.', difficulty: 'Medium' },
    ],
    codingProblems: [
      { id: 'cc1', title: 'Reverse an Array', difficulty: 'Easy', category: 'Arrays', problemStatement: 'Given an array of n integers, reverse the array in place.', inputFormat: 'First line: n (size). Second line: n space-separated integers.', outputFormat: 'Print the reversed array.', constraints: '1 ≤ n ≤ 10^5', testCases: [{ input: '5\n1 2 3 4 5', output: '5 4 3 2 1' }, { input: '3\n10 20 30', output: '30 20 10' }], approach: 'Use two pointers — one at start, one at end. Swap and move inward.', solution: '#include <stdio.h>\nint main() {\n  int n, arr[100000];\n  scanf("%d", &n);\n  for(int i=0;i<n;i++) scanf("%d",&arr[i]);\n  for(int i=0;i<n/2;i++) {\n    int t=arr[i]; arr[i]=arr[n-1-i]; arr[n-1-i]=t;\n  }\n  for(int i=0;i<n;i++) printf("%d ",arr[i]);\n  return 0;\n}' },
      { id: 'cc2', title: 'Check Palindrome String', difficulty: 'Easy', category: 'Strings', problemStatement: 'Check if a given string is a palindrome (reads same forwards and backwards).', inputFormat: 'A single string s.', outputFormat: 'Print "YES" or "NO".', constraints: '1 ≤ |s| ≤ 1000', testCases: [{ input: 'madam', output: 'YES' }, { input: 'hello', output: 'NO' }], approach: 'Compare chars from both ends moving inward.', solution: '#include <stdio.h>\n#include <string.h>\nint main() {\n  char s[1001];\n  scanf("%s",s);\n  int n=strlen(s),ok=1;\n  for(int i=0;i<n/2;i++)\n    if(s[i]!=s[n-1-i]) {ok=0;break;}\n  printf(ok?"YES":"NO");\n  return 0;\n}' },
      { id: 'cc3', title: 'Find Second Largest Element', difficulty: 'Easy', category: 'Arrays', problemStatement: 'Find the second largest element in an array of integers.', inputFormat: 'First line: n. Second line: n integers.', outputFormat: 'Print the second largest element.', constraints: '2 ≤ n ≤ 10^5', testCases: [{ input: '5\n10 5 20 8 15', output: '15' }], approach: 'Track max and second max in single pass.', solution: '#include <stdio.h>\n#include <limits.h>\nint main() {\n  int n,x,max1=INT_MIN,max2=INT_MIN;\n  scanf("%d",&n);\n  for(int i=0;i<n;i++) {\n    scanf("%d",&x);\n    if(x>max1){max2=max1;max1=x;}\n    else if(x>max2&&x!=max1) max2=x;\n  }\n  printf("%d",max2);\n  return 0;\n}' },
      { id: 'cc4', title: 'Star Pattern - Right Triangle', difficulty: 'Easy', category: 'Patterns', problemStatement: 'Print a right-angled triangle star pattern of height n.', inputFormat: 'A single integer n.', outputFormat: 'Print the pattern.', constraints: '1 ≤ n ≤ 20', testCases: [{ input: '4', output: '*\n**\n***\n****' }], approach: 'Nested loops: outer for rows, inner for printing stars.', solution: '#include <stdio.h>\nint main() {\n  int n;\n  scanf("%d",&n);\n  for(int i=1;i<=n;i++) {\n    for(int j=0;j<i;j++) printf("*");\n    printf("\\n");\n  }\n  return 0;\n}' },
      { id: 'cc5', title: 'Fibonacci Series', difficulty: 'Easy', category: 'Logic', problemStatement: 'Print first n Fibonacci numbers.', inputFormat: 'A single integer n.', outputFormat: 'Print n Fibonacci numbers space-separated.', constraints: '1 ≤ n ≤ 50', testCases: [{ input: '7', output: '0 1 1 2 3 5 8' }], approach: 'Iterative: maintain two variables for previous two numbers.', solution: '#include <stdio.h>\nint main() {\n  int n;\n  scanf("%d",&n);\n  long a=0,b=1;\n  for(int i=0;i<n;i++) {\n    printf("%ld ",a);\n    long t=a+b; a=b; b=t;\n  }\n  return 0;\n}' },
      { id: 'cc6', title: 'Sort Array (Bubble Sort)', difficulty: 'Medium', category: 'Sorting', problemStatement: 'Implement bubble sort to sort an array in ascending order.', inputFormat: 'First line: n. Second line: n integers.', outputFormat: 'Sorted array.', constraints: '1 ≤ n ≤ 1000', testCases: [{ input: '5\n5 3 8 1 2', output: '1 2 3 5 8' }], approach: 'Repeatedly swap adjacent elements if they are in wrong order.', solution: '#include <stdio.h>\nint main() {\n  int n,a[1000];\n  scanf("%d",&n);\n  for(int i=0;i<n;i++) scanf("%d",&a[i]);\n  for(int i=0;i<n-1;i++)\n    for(int j=0;j<n-i-1;j++)\n      if(a[j]>a[j+1]){int t=a[j];a[j]=a[j+1];a[j+1]=t;}\n  for(int i=0;i<n;i++) printf("%d ",a[i]);\n  return 0;\n}' },
      { id: 'cc7', title: 'Matrix Multiplication', difficulty: 'Medium', category: 'Arrays', problemStatement: 'Multiply two matrices A (m×n) and B (n×p).', inputFormat: 'Dimensions m n p, then matrix A and matrix B.', outputFormat: 'Result matrix C (m×p).', constraints: '1 ≤ m,n,p ≤ 100', testCases: [{ input: '2 2 2\n1 2\n3 4\n5 6\n7 8', output: '19 22\n43 50' }], approach: 'Triple nested loop: C[i][j] = sum(A[i][k] * B[k][j]).', solution: '#include <stdio.h>\nint main() {\n  int m,n,p;\n  scanf("%d%d%d",&m,&n,&p);\n  int A[100][100],B[100][100],C[100][100];\n  for(int i=0;i<m;i++)for(int j=0;j<n;j++)scanf("%d",&A[i][j]);\n  for(int i=0;i<n;i++)for(int j=0;j<p;j++)scanf("%d",&B[i][j]);\n  for(int i=0;i<m;i++)for(int j=0;j<p;j++) {\n    C[i][j]=0;\n    for(int k=0;k<n;k++)C[i][j]+=A[i][k]*B[k][j];\n  }\n  for(int i=0;i<m;i++){for(int j=0;j<p;j++)printf("%d ",C[i][j]);printf("\\n");}\n  return 0;\n}' },
      { id: 'cc8', title: 'Linked List Implementation', difficulty: 'Medium', category: 'Data Structures', problemStatement: 'Implement a singly linked list with insert, delete, and display operations.', inputFormat: 'Commands: INSERT x, DELETE x, DISPLAY.', outputFormat: 'Output for each DISPLAY command.', constraints: 'Up to 1000 operations.', testCases: [{ input: 'INSERT 10\nINSERT 20\nINSERT 30\nDISPLAY', output: '10 -> 20 -> 30 -> NULL' }], approach: 'Use struct with data and next pointer. Manage head pointer for insertions/deletions.', solution: '#include <stdio.h>\n#include <stdlib.h>\ntypedef struct Node {int data; struct Node*next;} Node;\nNode*head=NULL;\nvoid insert(int x){Node*n=malloc(sizeof(Node));n->data=x;n->next=NULL;\n  if(!head){head=n;return;}\n  Node*t=head;while(t->next)t=t->next;t->next=n;}\nvoid display(){Node*t=head;while(t){printf("%d -> ",t->data);t=t->next;}printf("NULL\\n");}' },
      { id: 'cc9', title: 'Binary Search', difficulty: 'Medium', category: 'Algorithms', problemStatement: 'Implement binary search to find element in sorted array. Return index or -1.', inputFormat: 'n, sorted array, target.', outputFormat: 'Index of target or -1.', constraints: '1 ≤ n ≤ 10^5', testCases: [{ input: '5\n1 3 5 7 9\n5', output: '2' }, { input: '5\n1 3 5 7 9\n4', output: '-1' }], approach: 'Compare target with mid element. Narrow search space by half each time. O(log n).', solution: '#include <stdio.h>\nint main() {\n  int n,arr[100000],target;\n  scanf("%d",&n);\n  for(int i=0;i<n;i++)scanf("%d",&arr[i]);\n  scanf("%d",&target);\n  int lo=0,hi=n-1,ans=-1;\n  while(lo<=hi){int mid=(lo+hi)/2;\n    if(arr[mid]==target){ans=mid;break;}\n    else if(arr[mid]<target)lo=mid+1;\n    else hi=mid-1;}\n  printf("%d",ans);\n  return 0;\n}' },
      { id: 'cc10', title: 'Tower of Hanoi', difficulty: 'Hard', category: 'Recursion', problemStatement: 'Solve Tower of Hanoi for n disks. Print each move.', inputFormat: 'A single integer n.', outputFormat: 'Print moves: "Move disk X from A to C".', constraints: '1 ≤ n ≤ 15', testCases: [{ input: '2', output: 'Move disk 1 from A to B\nMove disk 2 from A to C\nMove disk 1 from B to C' }], approach: 'Recursive: move n-1 to auxiliary, move nth to target, move n-1 from auxiliary to target.', solution: '#include <stdio.h>\nvoid hanoi(int n,char from,char to,char aux) {\n  if(n==1){printf("Move disk 1 from %c to %c\\n",from,to);return;}\n  hanoi(n-1,from,aux,to);\n  printf("Move disk %d from %c to %c\\n",n,from,to);\n  hanoi(n-1,aux,to,from);\n}\nint main(){int n;scanf("%d",&n);hanoi(n,\'A\',\'C\',\'B\');return 0;}' },
    ],
    projects: [
      { id: 'cp1', title: 'Student Management System', description: 'CRUD operations for student records using file handling', difficulty: 'Beginner', techStack: ['C', 'File I/O'], features: ['Add/Edit/Delete students', 'Search by roll number', 'Display all records', 'Save to file'], learningOutcome: 'Master file I/O, structs, and basic CRUD logic' },
      { id: 'cp2', title: 'Library Management System', description: 'Complete library system with book tracking and member management', difficulty: 'Intermediate', techStack: ['C', 'Structures', 'File Handling'], features: ['Book issue/return', 'Fine calculation', 'Member registration', 'Search functionality'], learningOutcome: 'Apply structures, file handling, and modular programming' },
      { id: 'cp3', title: 'Mini Shell (Command Line Interpreter)', description: 'Build a basic Unix shell that executes commands', difficulty: 'Advanced', techStack: ['C', 'System Calls', 'Processes'], features: ['Command parsing', 'Process creation with fork()', 'Pipe support', 'I/O redirection'], learningOutcome: 'Understand OS process management and system calls' },
      { id: 'cp4', title: 'Memory Allocator', description: 'Custom memory allocator implementing malloc/free', difficulty: 'Capstone', techStack: ['C', 'OS Concepts', 'Memory Management'], features: ['First-fit/best-fit allocation', 'Memory coalescing', 'Free list management', 'Fragmentation handling'], learningOutcome: 'Deep understanding of memory management at OS level' },
    ],
  },
  Python: {
    name: 'Python',
    icon: '🐍',
    description: 'Versatile language for web, AI/ML, automation, and data science.',
    prerequisites: ['Basic Computer Skills'],
    topics: [
      { id: 'py1', title: 'Python Basics', subtopics: ['Installation', 'REPL', 'Variables', 'Print & Input', 'Comments'], difficulty: 'Easy', estimatedTime: '3 hrs' },
      { id: 'py2', title: 'Data Types', subtopics: ['Numbers', 'Strings', 'Lists', 'Tuples', 'Dictionaries', 'Sets'], difficulty: 'Easy', estimatedTime: '5 hrs' },
      { id: 'py3', title: 'Control Flow', subtopics: ['if-elif-else', 'for loops', 'while loops', 'List Comprehensions'], difficulty: 'Easy', estimatedTime: '4 hrs' },
      { id: 'py4', title: 'Functions & Modules', subtopics: ['def keyword', 'Lambda', 'args/kwargs', 'Decorators', 'Modules & Packages'], difficulty: 'Medium', estimatedTime: '6 hrs' },
      { id: 'py5', title: 'OOP in Python', subtopics: ['Classes', 'Inheritance', 'Polymorphism', 'Encapsulation', 'Magic Methods'], difficulty: 'Medium', estimatedTime: '8 hrs' },
      { id: 'py6', title: 'File Handling', subtopics: ['Reading Files', 'Writing Files', 'CSV', 'JSON', 'Exception Handling'], difficulty: 'Medium', estimatedTime: '4 hrs' },
      { id: 'py7', title: 'Libraries & Frameworks', subtopics: ['NumPy', 'Pandas', 'Matplotlib', 'Flask', 'Django basics'], difficulty: 'Hard', estimatedTime: '10 hrs' },
      { id: 'py8', title: 'Advanced Python', subtopics: ['Generators', 'Iterators', 'Context Managers', 'Multithreading', 'Async/Await'], difficulty: 'Hard', estimatedTime: '8 hrs' },
      { id: 'py9', title: 'Web Scraping', subtopics: ['BeautifulSoup', 'Requests', 'Selenium', 'Scrapy basics'], difficulty: 'Medium', estimatedTime: '5 hrs' },
      { id: 'py10', title: 'Testing in Python', subtopics: ['unittest', 'pytest', 'Mocking', 'TDD basics'], difficulty: 'Medium', estimatedTime: '4 hrs' },
    ],
    videos: [
      { id: 'pv1', title: 'Python Full Course for Beginners', channel: 'Programming with Mosh', url: 'https://www.youtube.com/watch?v=_uQrJ0TkZlc', duration: '6h 14m', language: 'English', difficulty: 'Beginner' },
      { id: 'pv2', title: 'Python Tutorial - freeCodeCamp', channel: 'freeCodeCamp', url: 'https://www.youtube.com/watch?v=rfscVS0vtbw', duration: '4h 27m', language: 'English', difficulty: 'Beginner' },
      { id: 'pv3', title: 'Python for Beginners in Hindi', channel: 'Code with Harry', url: 'https://www.youtube.com/watch?v=gfDE2a7MKjA', duration: '12h', language: 'Hindi', difficulty: 'Beginner' },
      { id: 'pv4', title: 'Python OOP Tutorial', channel: 'Corey Schafer', url: 'https://www.youtube.com/watch?v=ZDa-Z5JzLYM', duration: '1h 30m', language: 'English', difficulty: 'Intermediate' },
      { id: 'pv5', title: 'Advanced Python - Decorators & Generators', channel: 'Corey Schafer', url: 'https://www.youtube.com/watch?v=bD05uGo_sVI', duration: '45m', language: 'English', difficulty: 'Advanced' },
    ],
    notes: [
      { id: 'pn1', title: 'Python Basics', content: '## Definition\nPython is a high-level, interpreted language known for its simple syntax and readability. Created by Guido van Rossum in 1991.\n\n## Syntax\n```python\n# Variables (no type declaration needed)\nname = "Rahul"\nage = 20\npi = 3.14\nis_student = True\n\n# Print and Input\nprint(f"Hello {name}, age {age}")\nuser_input = input("Enter your name: ")\n```\n\n## Explanation\n- Python uses **indentation** (spaces/tabs) instead of braces {} to define code blocks.\n- Variables are **dynamically typed** — no need to declare types.\n- `print()` outputs to console. Use f-strings for formatting: `f"Hello {name}"`.\n- `input()` reads user input as a string. Convert with `int()`, `float()` etc.\n- Comments start with `#`. Multi-line strings use triple quotes `"""..."""`.\n\n## Example\n```python\nname = input("Enter your name: ")\nage = int(input("Enter your age: "))\nprint(f"Hi {name}! You will be {age + 1} next year.")\n```', type: 'Full Notes' },
      { id: 'pn2', title: 'Data Types in Python', content: '## Definition\nPython has several built-in data types for storing different kinds of information.\n\n## Syntax\n```python\n# Numbers\nx = 10          # int\ny = 3.14        # float\nz = 2 + 3j      # complex\n\n# Sequences\nfruits = ["apple", "banana"]     # list (mutable)\ncoords = (10, 20)                # tuple (immutable)\nname = "Hello"                   # string (immutable)\n\n# Collections\nstudent = {"name": "Rahul", "age": 20}  # dict\nunique = {1, 2, 3}                       # set\n```\n\n## Explanation\n- **List** — ordered, mutable. Use for collections that change. `append()`, `pop()`, `sort()`.\n- **Tuple** — ordered, immutable. Use for fixed data like coordinates.\n- **Dictionary** — key-value pairs. Fast lookups. Keys must be unique.\n- **Set** — unordered, no duplicates. Great for removing duplicates or membership testing.\n- Use `type(variable)` to check the type of any variable.\n\n## Example\n```python\nmarks = [90, 85, 78, 92]  # List\nprint(f"Average: {sum(marks)/len(marks)}")\n\nstudent = {"name": "Priya", "branch": "CSE", "year": 2}\nfor key, value in student.items():\n    print(f"{key}: {value}")\n```', type: 'Full Notes' },
      { id: 'pn3', title: 'Control Flow', content: '## Definition\nControl flow statements let your program make decisions and repeat actions.\n\n## Syntax\n```python\n# if-elif-else\nif score >= 90:\n    grade = "A"\nelif score >= 70:\n    grade = "B"\nelse:\n    grade = "C"\n\n# for loop\nfor i in range(5):\n    print(i)\n\n# while loop\nwhile count > 0:\n    count -= 1\n```\n\n## Explanation\n- **if-elif-else** — checks conditions in order. First true block runs.\n- **for loop** — iterates over a sequence (list, range, string, etc.).\n- `range(start, stop, step)` — generates numbers. `range(5)` = 0,1,2,3,4.\n- **while loop** — repeats while condition is true. Watch out for infinite loops!\n- **List comprehension** — compact loop: `[x**2 for x in range(10)]`.\n- `break` exits loop, `continue` skips to next iteration.\n\n## Example\n```python\n# Find all prime numbers up to 50\nfor num in range(2, 51):\n    is_prime = True\n    for i in range(2, int(num**0.5) + 1):\n        if num % i == 0:\n            is_prime = False\n            break\n    if is_prime:\n        print(num, end=" ")\n# Output: 2 3 5 7 11 13 17 19 23 29 31 37 41 43 47\n```', type: 'Full Notes' },
      { id: 'pn4', title: 'Functions & Modules', content: '## Definition\nFunctions are reusable blocks of code defined with `def`. Modules are Python files that can be imported.\n\n## Syntax\n```python\ndef greet(name, greeting="Hello"):\n    """Greets a person."""\n    return f"{greeting}, {name}!"\n\n# Lambda (anonymous function)\nsquare = lambda x: x ** 2\n\n# *args and **kwargs\ndef func(*args, **kwargs):\n    print(args)    # tuple of positional args\n    print(kwargs)  # dict of keyword args\n```\n\n## Explanation\n- `def` defines a function. Use **docstrings** (`"""..."""`) to document it.\n- **Default parameters** — give parameters default values: `def f(x=10)`.\n- **Return** — sends a value back. Functions without return give `None`.\n- **Lambda** — one-line anonymous functions. Used with `map()`, `filter()`, `sorted()`.\n- **`*args`** — accepts any number of positional arguments as a tuple.\n- **`**kwargs`** — accepts any number of keyword arguments as a dictionary.\n- **Decorators** — functions that modify other functions: `@decorator`.\n\n## Example\n```python\ndef calculate_stats(*numbers):\n    return {\n        "count": len(numbers),\n        "sum": sum(numbers),\n        "average": sum(numbers) / len(numbers),\n        "max": max(numbers),\n        "min": min(numbers)\n    }\n\nresult = calculate_stats(10, 20, 30, 40, 50)\nfor key, value in result.items():\n    print(f"{key}: {value}")\n```', type: 'Full Notes' },
      { id: 'pn5', title: 'OOP in Python', content: '## Definition\nObject-Oriented Programming (OOP) organizes code into classes and objects. A class is a blueprint; an object is an instance of that class.\n\n## Syntax\n```python\nclass Student:\n    def __init__(self, name, age):\n        self.name = name    # instance variable\n        self.age = age\n\n    def introduce(self):\n        return f"I am {self.name}, age {self.age}"\n\n# Inheritance\nclass GradStudent(Student):\n    def __init__(self, name, age, thesis):\n        super().__init__(name, age)\n        self.thesis = thesis\n```\n\n## Explanation\n- **`__init__`** — constructor method, called when an object is created.\n- **`self`** — refers to the current object instance. Always the first parameter.\n- **Inheritance** — child class gets all attributes/methods of parent class.\n- **Encapsulation** — use `_private` (convention) or `__name_mangling` for data hiding.\n- **Polymorphism** — same method name, different behavior in different classes.\n- **Magic methods** — `__str__`, `__repr__`, `__len__`, `__eq__` etc.\n\n## Example\n```python\nclass BankAccount:\n    def __init__(self, owner, balance=0):\n        self.owner = owner\n        self._balance = balance\n\n    def deposit(self, amount):\n        self._balance += amount\n        return f"Deposited ₹{amount}. Balance: ₹{self._balance}"\n\n    def withdraw(self, amount):\n        if amount > self._balance:\n            return "Insufficient funds!"\n        self._balance -= amount\n        return f"Withdrew ₹{amount}. Balance: ₹{self._balance}"\n\nacc = BankAccount("Rahul", 1000)\nprint(acc.deposit(500))   # Balance: ₹1500\nprint(acc.withdraw(200))  # Balance: ₹1300\n```', type: 'Full Notes' },
      { id: 'pn6', title: 'File Handling', content: '## Definition\nPython can read from and write to files using built-in `open()` function.\n\n## Syntax\n```python\n# Writing\nwith open("data.txt", "w") as f:\n    f.write("Hello World\\n")\n\n# Reading\nwith open("data.txt", "r") as f:\n    content = f.read()\n\n# Reading CSV\nimport csv\nwith open("data.csv") as f:\n    reader = csv.reader(f)\n    for row in reader:\n        print(row)\n```\n\n## Explanation\n- Always use `with` statement — it automatically closes the file.\n- Modes: `"r"` (read), `"w"` (write/overwrite), `"a"` (append), `"rb"` (binary read).\n- `f.read()` — reads entire file. `f.readline()` — reads one line. `f.readlines()` — list of lines.\n- Use `json` module for JSON files: `json.load()` / `json.dump()`.\n- Use `csv` module for CSV files.\n- **Exception handling** — wrap file operations in try/except for safety.\n\n## Example\n```python\nimport json\n\nstudents = [\n    {"name": "Rahul", "marks": 95},\n    {"name": "Priya", "marks": 88}\n]\n\n# Save to JSON\nwith open("students.json", "w") as f:\n    json.dump(students, f, indent=2)\n\n# Read from JSON\nwith open("students.json", "r") as f:\n    data = json.load(f)\n    for s in data:\n        print(f\'{s["name"]}: {s["marks"]}\')\n```', type: 'Full Notes' },
    ],
    questions: [
      { id: 'pq1', question: 'What is the output of: print(type([]))?', options: ["<class 'list'>", "<class 'tuple'>", "<class 'dict'>", "<class 'set'>"], correctAnswer: 0, explanation: '[] creates an empty list.', difficulty: 'Easy' },
      { id: 'pq2', question: 'Which keyword defines a function in Python?', options: ['function', 'func', 'def', 'define'], correctAnswer: 2, explanation: 'Python uses "def" to define functions.', difficulty: 'Easy' },
      { id: 'pq3', question: 'What does "self" refer to in a class?', options: ['The class itself', 'The current instance', 'A global variable', 'Nothing'], correctAnswer: 1, explanation: '"self" refers to the current instance of the class.', difficulty: 'Medium' },
      { id: 'pq4', question: 'What is the output of: print(2 ** 3 ** 2)?', options: ['64', '512', '8', '36'], correctAnswer: 1, explanation: '** is right-associative: 3**2=9, then 2**9=512.', difficulty: 'Hard' },
      { id: 'pq5', question: 'Which data type is immutable?', options: ['List', 'Dictionary', 'Set', 'Tuple'], correctAnswer: 3, explanation: 'Tuples are immutable in Python.', difficulty: 'Easy' },
      { id: 'pq6', question: 'What does len([1, [2, 3], 4]) return?', options: ['4', '3', '5', 'Error'], correctAnswer: 1, explanation: 'The list has 3 elements: 1, [2,3], and 4.', difficulty: 'Medium' },
      { id: 'pq7', question: 'What is a decorator in Python?', options: ['A design pattern', 'A function that modifies another function', 'A class method', 'A type of loop'], correctAnswer: 1, explanation: 'Decorators are functions that modify the behavior of other functions.', difficulty: 'Medium' },
      { id: 'pq8', question: 'What does "pass" do in Python?', options: ['Exits the program', 'Skips the block', 'Does nothing (placeholder)', 'Passes a value'], correctAnswer: 2, explanation: '"pass" is a null operation used as a placeholder.', difficulty: 'Easy' },
      { id: 'pq9', question: 'What is the output of: print("hello"[::-1])?', options: ['hello', 'olleh', 'h', 'Error'], correctAnswer: 1, explanation: '[::-1] reverses the string.', difficulty: 'Medium' },
      { id: 'pq10', question: 'Which method adds an element to the end of a list?', options: ['add()', 'insert()', 'append()', 'push()'], correctAnswer: 2, explanation: 'append() adds an element to the end of a list.', difficulty: 'Easy' },
      { id: 'pq11', question: 'What is a generator in Python?', options: ['A class that generates code', 'A function that uses yield', 'A module for random numbers', 'A loop type'], correctAnswer: 1, explanation: 'Generators use yield to lazily produce values one at a time.', difficulty: 'Hard' },
      { id: 'pq12', question: 'What does *args do in a function?', options: ['Unpacks a dictionary', 'Accepts variable positional arguments', 'Creates a pointer', 'Multiplies arguments'], correctAnswer: 1, explanation: '*args allows a function to accept any number of positional arguments.', difficulty: 'Medium' },
    ],
    codingProblems: [
      { id: 'pc1', title: 'Sum of Digits', difficulty: 'Easy', category: 'Logic', problemStatement: 'Given an integer n, find the sum of its digits.', inputFormat: 'A single integer n.', outputFormat: 'Sum of digits.', constraints: '0 ≤ n ≤ 10^9', testCases: [{ input: '12345', output: '15' }, { input: '0', output: '0' }], approach: 'Repeatedly get last digit using %10 and remove it using //10.', solution: 'n = int(input())\ns = sum(int(d) for d in str(n))\nprint(s)' },
      { id: 'pc2', title: 'Count Vowels in String', difficulty: 'Easy', category: 'Strings', problemStatement: 'Count the number of vowels in a given string.', inputFormat: 'A single string.', outputFormat: 'Count of vowels.', constraints: '1 ≤ |s| ≤ 1000', testCases: [{ input: 'hello world', output: '3' }], approach: 'Iterate through string, check each char against vowels set.', solution: 's = input()\nprint(sum(1 for c in s.lower() if c in "aeiou"))' },
      { id: 'pc3', title: 'Remove Duplicates from List', difficulty: 'Easy', category: 'Lists', problemStatement: 'Remove duplicate elements from a list while preserving order.', inputFormat: 'Space-separated integers.', outputFormat: 'List without duplicates.', constraints: '1 ≤ n ≤ 10^4', testCases: [{ input: '1 2 3 2 4 1 5', output: '1 2 3 4 5' }], approach: 'Use a set to track seen elements, maintain order with list.', solution: 'nums = list(map(int, input().split()))\nseen = set()\nresult = []\nfor x in nums:\n    if x not in seen:\n        seen.add(x)\n        result.append(x)\nprint(*result)' },
      { id: 'pc4', title: 'Two Sum', difficulty: 'Medium', category: 'Arrays', problemStatement: 'Given an array and target, find two indices whose elements sum to target.', inputFormat: 'First line: n and target. Second line: n integers.', outputFormat: 'Two indices (0-based).', constraints: '2 ≤ n ≤ 10^4', testCases: [{ input: '4 9\n2 7 11 15', output: '0 1' }], approach: 'Use a dictionary to store complement. O(n) time.', solution: 'n, target = map(int, input().split())\nnums = list(map(int, input().split()))\nmp = {}\nfor i, x in enumerate(nums):\n    if target - x in mp:\n        print(mp[target-x], i)\n        break\n    mp[x] = i' },
      { id: 'pc5', title: 'Matrix Transpose', difficulty: 'Easy', category: 'Arrays', problemStatement: 'Find the transpose of a given matrix.', inputFormat: 'First line: rows cols. Then the matrix.', outputFormat: 'Transposed matrix.', constraints: '1 ≤ r,c ≤ 100', testCases: [{ input: '2 3\n1 2 3\n4 5 6', output: '1 4\n2 5\n3 6' }], approach: 'Swap rows and columns: T[j][i] = M[i][j].', solution: 'r, c = map(int, input().split())\nm = [list(map(int, input().split())) for _ in range(r)]\nfor j in range(c):\n    print(*[m[i][j] for i in range(r)])' },
      { id: 'pc6', title: 'Longest Common Substring', difficulty: 'Medium', category: 'Strings', problemStatement: 'Find the longest common substring between two strings.', inputFormat: 'Two strings on separate lines.', outputFormat: 'Length of longest common substring.', constraints: '1 ≤ |s1|, |s2| ≤ 1000', testCases: [{ input: 'abcde\nbcdf', output: '3' }], approach: 'Use dynamic programming with 2D table. dp[i][j] = length of common substring ending at s1[i-1] and s2[j-1].', solution: 's1 = input()\ns2 = input()\nn, m = len(s1), len(s2)\ndp = [[0]*(m+1) for _ in range(n+1)]\nres = 0\nfor i in range(1, n+1):\n    for j in range(1, m+1):\n        if s1[i-1] == s2[j-1]:\n            dp[i][j] = dp[i-1][j-1] + 1\n            res = max(res, dp[i][j])\nprint(res)' },
      { id: 'pc7', title: 'Flatten Nested List', difficulty: 'Medium', category: 'Recursion', problemStatement: 'Flatten a nested list of integers into a single list.', inputFormat: 'A nested list (e.g., [1,[2,[3,4],5],6]).', outputFormat: 'Flattened list.', constraints: 'Depth ≤ 100', testCases: [{ input: '[1,[2,[3,4],5],6]', output: '[1, 2, 3, 4, 5, 6]' }], approach: 'Recursive approach: if element is list, recurse; else append.', solution: 'import ast\ndef flatten(lst):\n    result = []\n    for item in lst:\n        if isinstance(item, list):\n            result.extend(flatten(item))\n        else:\n            result.append(item)\n    return result\nprint(flatten(ast.literal_eval(input())))' },
      { id: 'pc8', title: 'Merge Sort Implementation', difficulty: 'Hard', category: 'Algorithms', problemStatement: 'Implement merge sort algorithm.', inputFormat: 'First line: n. Second line: n integers.', outputFormat: 'Sorted array.', constraints: '1 ≤ n ≤ 10^5', testCases: [{ input: '6\n38 27 43 3 9 82', output: '3 9 27 38 43 82' }], approach: 'Divide array in half, recursively sort both halves, merge sorted halves. O(n log n).', solution: 'def merge_sort(arr):\n    if len(arr) <= 1: return arr\n    mid = len(arr)//2\n    left = merge_sort(arr[:mid])\n    right = merge_sort(arr[mid:])\n    return merge(left, right)\ndef merge(l, r):\n    res, i, j = [], 0, 0\n    while i<len(l) and j<len(r):\n        if l[i]<=r[j]: res.append(l[i]); i+=1\n        else: res.append(r[j]); j+=1\n    return res + l[i:] + r[j:]\nn = int(input())\narr = list(map(int, input().split()))\nprint(*merge_sort(arr))' },
      { id: 'pc9', title: 'LRU Cache', difficulty: 'Hard', category: 'Data Structures', problemStatement: 'Implement an LRU (Least Recently Used) cache with get and put operations.', inputFormat: 'Capacity, then operations.', outputFormat: 'Results of get operations.', constraints: '1 ≤ capacity ≤ 1000', testCases: [{ input: '2\nPUT 1 1\nPUT 2 2\nGET 1\nPUT 3 3\nGET 2', output: '1\n-1' }], approach: 'Use OrderedDict or doubly linked list + hash map for O(1) operations.', solution: 'from collections import OrderedDict\nclass LRUCache:\n    def __init__(self, cap):\n        self.cache = OrderedDict()\n        self.cap = cap\n    def get(self, key):\n        if key not in self.cache: return -1\n        self.cache.move_to_end(key)\n        return self.cache[key]\n    def put(self, key, val):\n        if key in self.cache: self.cache.move_to_end(key)\n        self.cache[key] = val\n        if len(self.cache) > self.cap:\n            self.cache.popitem(last=False)' },
      { id: 'pc10', title: 'Graph BFS Traversal', difficulty: 'Hard', category: 'Graphs', problemStatement: 'Perform BFS traversal on an undirected graph from a given source node.', inputFormat: 'n nodes, m edges, source, then m edges.', outputFormat: 'BFS order.', constraints: '1 ≤ n ≤ 10^4', testCases: [{ input: '5 4 0\n0 1\n0 2\n1 3\n2 4', output: '0 1 2 3 4' }], approach: 'Use queue. Start from source, visit all unvisited neighbors, add to queue.', solution: 'from collections import deque\nn, m, src = map(int, input().split())\nadj = [[] for _ in range(n)]\nfor _ in range(m):\n    u, v = map(int, input().split())\n    adj[u].append(v)\n    adj[v].append(u)\nvisited = [False]*n\nq = deque([src])\nvisited[src] = True\nresult = []\nwhile q:\n    node = q.popleft()\n    result.append(node)\n    for nb in sorted(adj[node]):\n        if not visited[nb]:\n            visited[nb] = True\n            q.append(nb)\nprint(*result)' },
    ],
    projects: [
      { id: 'pp1', title: 'To-Do List CLI App', description: 'Command-line task manager with file persistence', difficulty: 'Beginner', techStack: ['Python', 'File I/O'], features: ['Add/remove tasks', 'Mark complete', 'Save/load from file', 'Priority levels'], learningOutcome: 'File handling, list operations, and CLI interaction' },
      { id: 'pp2', title: 'Web Scraper', description: 'Scrape data from websites and export to CSV', difficulty: 'Intermediate', techStack: ['Python', 'BeautifulSoup', 'Requests'], features: ['URL parsing', 'Data extraction', 'CSV export', 'Error handling'], learningOutcome: 'HTTP requests, HTML parsing, and data processing' },
      { id: 'pp3', title: 'Flask REST API', description: 'Build a RESTful API with authentication', difficulty: 'Advanced', techStack: ['Python', 'Flask', 'SQLAlchemy', 'JWT'], features: ['CRUD endpoints', 'JWT auth', 'Database integration', 'Input validation'], learningOutcome: 'Backend development, API design, and authentication' },
      { id: 'pp4', title: 'ML Prediction Dashboard', description: 'Machine learning model with web interface', difficulty: 'Capstone', techStack: ['Python', 'scikit-learn', 'Flask', 'Pandas'], features: ['Data preprocessing', 'Model training', 'Prediction API', 'Visualization dashboard'], learningOutcome: 'End-to-end ML pipeline from data to deployment' },
    ],
  },
  Java: {
    name: 'Java',
    icon: '☕',
    description: 'Enterprise-grade OOP language for Android, web, and backend.',
    prerequisites: ['C or Python basics', 'OOP Concepts'],
    topics: [
      { id: 'j1', title: 'Java Fundamentals', subtopics: ['JDK Setup', 'First Program', 'Data Types', 'Variables', 'Operators'], difficulty: 'Easy', estimatedTime: '4 hrs' },
      { id: 'j2', title: 'Control Flow', subtopics: ['if-else', 'switch', 'for loop', 'while', 'do-while', 'Enhanced for'], difficulty: 'Easy', estimatedTime: '4 hrs' },
      { id: 'j3', title: 'Arrays & Strings', subtopics: ['1D & 2D Arrays', 'String class', 'StringBuilder', 'String methods'], difficulty: 'Medium', estimatedTime: '5 hrs' },
      { id: 'j4', title: 'OOP Concepts', subtopics: ['Classes & Objects', 'Inheritance', 'Polymorphism', 'Abstraction', 'Encapsulation', 'Interfaces'], difficulty: 'Medium', estimatedTime: '10 hrs' },
      { id: 'j5', title: 'Exception Handling', subtopics: ['try-catch', 'finally', 'throw & throws', 'Custom Exceptions'], difficulty: 'Medium', estimatedTime: '4 hrs' },
      { id: 'j6', title: 'Collections Framework', subtopics: ['ArrayList', 'LinkedList', 'HashMap', 'HashSet', 'TreeMap', 'Iterator'], difficulty: 'Hard', estimatedTime: '8 hrs' },
      { id: 'j7', title: 'Multithreading', subtopics: ['Thread class', 'Runnable', 'Synchronization', 'Executor Framework'], difficulty: 'Hard', estimatedTime: '6 hrs' },
      { id: 'j8', title: 'Java 8+ Features', subtopics: ['Lambda', 'Stream API', 'Optional', 'Functional Interfaces', 'Method References'], difficulty: 'Hard', estimatedTime: '7 hrs' },
      { id: 'j9', title: 'JDBC & Database', subtopics: ['JDBC Basics', 'PreparedStatement', 'ResultSet', 'Connection Pooling'], difficulty: 'Medium', estimatedTime: '5 hrs' },
      { id: 'j10', title: 'Design Patterns', subtopics: ['Singleton', 'Factory', 'Observer', 'Strategy', 'Builder'], difficulty: 'Hard', estimatedTime: '8 hrs' },
    ],
    videos: [
      { id: 'jv1', title: 'Java Full Course for Beginners', channel: 'Programming with Mosh', url: 'https://www.youtube.com/watch?v=eIrMbAQSU34', duration: '2h 30m', language: 'English', difficulty: 'Beginner' },
      { id: 'jv2', title: 'Java Tutorial for Beginners', channel: 'freeCodeCamp', url: 'https://www.youtube.com/watch?v=grEKMHGYyns', duration: '9h 30m', language: 'English', difficulty: 'Beginner' },
      { id: 'jv3', title: 'Java Placement Course', channel: 'Apna College', url: 'https://www.youtube.com/watch?v=UmnCZ7-9yDY', duration: '12h', language: 'Hindi', difficulty: 'Beginner' },
      { id: 'jv4', title: 'Java Collections Framework', channel: 'Telusko', url: 'https://www.youtube.com/watch?v=viTainYWwbI', duration: '2h', language: 'English', difficulty: 'Intermediate' },
      { id: 'jv5', title: 'Java OOP Concepts', channel: 'Abdul Bari', url: 'https://www.youtube.com/watch?v=BGTx91t8q50', duration: '3h', language: 'English', difficulty: 'Intermediate' },
    ],
    notes: [
      { id: 'jn1', title: 'Java Fundamentals', content: '## Definition\nJava is a class-based, object-oriented programming language designed for portability. Code compiles to bytecode that runs on the Java Virtual Machine (JVM).\n\n## Syntax\n```java\npublic class Main {\n  public static void main(String[] args) {\n    int age = 20;\n    String name = "Rahul";\n    System.out.println("Hello " + name + ", age: " + age);\n  }\n}\n```\n\n## Explanation\n- Every Java program needs a `class` and a `main` method as entry point.\n- `public static void main(String[] args)` — the exact signature Java looks for.\n- Java is **strongly typed** — you must declare variable types.\n- **Primitive types**: int, float, double, char, boolean, byte, short, long.\n- **Reference types**: String, Arrays, Objects, etc.\n- `;` is required at the end of every statement.\n\n## Example\n```java\nimport java.util.Scanner;\n\npublic class Main {\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    System.out.print("Enter your name: ");\n    String name = sc.nextLine();\n    System.out.print("Enter your age: ");\n    int age = sc.nextInt();\n    System.out.println("Hi " + name + "! Next year you will be " + (age + 1));\n  }\n}\n```', type: 'Full Notes' },
      { id: 'jn2', title: 'OOP in Java', content: '## Definition\nJava is fundamentally object-oriented. Everything (except primitives) is an object. OOP concepts include Encapsulation, Inheritance, Polymorphism, and Abstraction.\n\n## Syntax\n```java\npublic class Student {\n  private String name;\n  private int age;\n\n  public Student(String name, int age) {\n    this.name = name;\n    this.age = age;\n  }\n\n  public String getName() { return name; }\n  public void setName(String name) { this.name = name; }\n}\n\npublic class GradStudent extends Student {\n  private String thesis;\n  public GradStudent(String name, int age, String thesis) {\n    super(name, age);\n    this.thesis = thesis;\n  }\n}\n```\n\n## Explanation\n- **Encapsulation** — make fields `private`, access via getters/setters.\n- **Inheritance** — `extends` keyword. Child class inherits parent methods.\n- **Polymorphism** — method overriding (runtime) and overloading (compile-time).\n- **Abstraction** — `abstract` classes and `interface` hide implementation details.\n- `this` refers to current object, `super` refers to parent class.\n- Java supports single inheritance only (but multiple interfaces).\n\n## Example\n```java\nabstract class Shape {\n  abstract double area();\n}\n\nclass Circle extends Shape {\n  double radius;\n  Circle(double r) { radius = r; }\n  double area() { return Math.PI * radius * radius; }\n}\n\nclass Rectangle extends Shape {\n  double w, h;\n  Rectangle(double w, double h) { this.w = w; this.h = h; }\n  double area() { return w * h; }\n}\n\n// Usage:\nShape s = new Circle(5);\nSystem.out.println("Area: " + s.area()); // 78.54\n```', type: 'Full Notes' },
      { id: 'jn3', title: 'Collections Framework', content: '## Definition\nThe Java Collections Framework provides data structures (List, Set, Map, Queue) and algorithms for storing and manipulating groups of objects.\n\n## Syntax\n```java\nimport java.util.*;\n\nArrayList<String> list = new ArrayList<>();\nlist.add("Java"); list.add("Python");\n\nHashMap<String, Integer> map = new HashMap<>();\nmap.put("Rahul", 95);\n\nHashSet<Integer> set = new HashSet<>();\nset.add(1); set.add(2); set.add(1); // {1, 2}\n```\n\n## Explanation\n- **ArrayList** — dynamic array. Fast random access O(1). Slow insert/delete in middle O(n).\n- **LinkedList** — doubly linked list. Fast insert/delete O(1). Slow random access O(n).\n- **HashMap** — key-value pairs. O(1) average lookup. Keys must be unique.\n- **HashSet** — unique elements only. O(1) add/contains/remove.\n- **TreeMap/TreeSet** — sorted versions. O(log n) operations.\n- Use **generics** (`<Type>`) for type safety.\n- **Iterator** — traverse collections: `for (String s : list)` or `list.forEach(System.out::println)`.\n\n## Example\n```java\nimport java.util.*;\n\npublic class Main {\n  public static void main(String[] args) {\n    Map<String, List<Integer>> studentMarks = new HashMap<>();\n    studentMarks.put("Rahul", Arrays.asList(90, 85, 92));\n    studentMarks.put("Priya", Arrays.asList(88, 95, 78));\n\n    for (var entry : studentMarks.entrySet()) {\n      double avg = entry.getValue().stream()\n        .mapToInt(Integer::intValue).average().orElse(0);\n      System.out.printf("%s: avg = %.1f%n", entry.getKey(), avg);\n    }\n  }\n}\n```', type: 'Full Notes' },
      { id: 'jn4', title: 'Exception Handling', content: '## Definition\nExceptions are runtime errors that disrupt normal program flow. Java uses try-catch-finally blocks to handle them gracefully.\n\n## Syntax\n```java\ntry {\n  int result = 10 / 0;  // ArithmeticException\n} catch (ArithmeticException e) {\n  System.out.println("Cannot divide by zero: " + e.getMessage());\n} catch (Exception e) {\n  System.out.println("General error: " + e);\n} finally {\n  System.out.println("Always executes");\n}\n```\n\n## Explanation\n- **Checked exceptions** — must be handled at compile time (IOException, SQLException).\n- **Unchecked exceptions** — occur at runtime (NullPointerException, ArrayIndexOutOfBoundsException).\n- `try` — wrap risky code. `catch` — handle specific exceptions. `finally` — always runs.\n- `throw` — manually throw an exception: `throw new IllegalArgumentException("Bad input");`\n- `throws` — declare that a method might throw an exception.\n- Create custom exceptions by extending `Exception` or `RuntimeException`.\n\n## Example\n```java\nimport java.util.Scanner;\n\npublic class Main {\n  public static int divide(int a, int b) {\n    if (b == 0) throw new ArithmeticException("Divisor cannot be zero");\n    return a / b;\n  }\n\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    try {\n      System.out.print("Enter two numbers: ");\n      int a = sc.nextInt(), b = sc.nextInt();\n      System.out.println("Result: " + divide(a, b));\n    } catch (ArithmeticException e) {\n      System.out.println("Error: " + e.getMessage());\n    } catch (Exception e) {\n      System.out.println("Invalid input!");\n    }\n  }\n}\n```', type: 'Full Notes' },
      { id: 'jn5', title: 'Java 8+ Features', content: '## Definition\nJava 8 introduced functional programming features: Lambda expressions, Stream API, Optional, and Functional Interfaces.\n\n## Syntax\n```java\n// Lambda expression\nList<String> names = Arrays.asList("Rahul", "Priya", "Amit");\nnames.forEach(name -> System.out.println(name));\n\n// Stream API\nList<Integer> evens = numbers.stream()\n  .filter(n -> n % 2 == 0)\n  .collect(Collectors.toList());\n\n// Optional\nOptional<String> opt = Optional.ofNullable(getName());\nString name = opt.orElse("Unknown");\n```\n\n## Explanation\n- **Lambda** — anonymous function: `(params) -> expression`. Replaces verbose anonymous classes.\n- **Stream API** — process collections declaratively: filter, map, reduce, collect.\n- **Optional** — wrapper to avoid NullPointerException. Use `orElse()`, `ifPresent()`, `map()`.\n- **Functional Interface** — interface with single abstract method. E.g., `Predicate<T>`, `Function<T,R>`.\n- **Method reference** — shorthand for lambdas: `System.out::println` instead of `s -> System.out.println(s)`.\n\n## Example\n```java\nimport java.util.*;\nimport java.util.stream.*;\n\npublic class Main {\n  public static void main(String[] args) {\n    List<Integer> marks = Arrays.asList(90, 45, 78, 35, 88, 62, 95);\n\n    // Students who passed (>= 50), sorted\n    List<Integer> passed = marks.stream()\n      .filter(m -> m >= 50)\n      .sorted()\n      .collect(Collectors.toList());\n    System.out.println("Passed: " + passed);\n\n    // Average marks\n    double avg = marks.stream()\n      .mapToInt(Integer::intValue)\n      .average().orElse(0);\n    System.out.printf("Average: %.1f%n", avg);\n  }\n}\n```', type: 'Full Notes' },
    ],
    questions: [
      { id: 'jq1', question: 'Default value of int in Java?', options: ['null', '0', '1', 'undefined'], correctAnswer: 1, explanation: 'Default value of int is 0.', difficulty: 'Easy' },
      { id: 'jq2', question: 'Which keyword prevents inheritance?', options: ['static', 'abstract', 'final', 'private'], correctAnswer: 2, explanation: '"final" prevents a class from being subclassed.', difficulty: 'Medium' },
      { id: 'jq3', question: 'Parent class of all Java classes?', options: ['Main', 'Object', 'Base', 'Class'], correctAnswer: 1, explanation: 'Object is the root class of all Java classes.', difficulty: 'Easy' },
      { id: 'jq4', question: 'Which collection disallows duplicates?', options: ['ArrayList', 'LinkedList', 'HashSet', 'Vector'], correctAnswer: 2, explanation: 'HashSet does not allow duplicate elements.', difficulty: 'Medium' },
      { id: 'jq5', question: 'What is JVM?', options: ['Java Virtual Machine', 'Java Variable Manager', 'Java Version Manager', 'Java Verification Module'], correctAnswer: 0, explanation: 'JVM = Java Virtual Machine, executes Java bytecode.', difficulty: 'Easy' },
      { id: 'jq6', question: 'What is autoboxing in Java?', options: ['Manual type conversion', 'Auto conversion of primitive to wrapper', 'Creating objects automatically', 'Boxing arrays'], correctAnswer: 1, explanation: 'Autoboxing converts primitives to their wrapper classes automatically.', difficulty: 'Medium' },
      { id: 'jq7', question: 'Which interface must be implemented for sorting?', options: ['Sortable', 'Comparable', 'Serializable', 'Iterable'], correctAnswer: 1, explanation: 'Comparable interface provides compareTo() for natural ordering.', difficulty: 'Medium' },
      { id: 'jq8', question: 'What does "static" mean for a method?', options: ['Cannot be overridden', 'Belongs to the class, not instances', 'Is thread-safe', 'Runs at compile time'], correctAnswer: 1, explanation: 'Static methods belong to the class and can be called without creating an instance.', difficulty: 'Easy' },
      { id: 'jq9', question: 'What is a checked exception?', options: ['Runtime exception', 'Exception checked at compile time', 'Exception that cannot be caught', 'System error'], correctAnswer: 1, explanation: 'Checked exceptions must be handled at compile time with try-catch or throws.', difficulty: 'Medium' },
      { id: 'jq10', question: 'What is the difference between == and .equals()?', options: ['No difference', '== compares references, .equals() compares content', '== is faster', '.equals() only works with primitives'], correctAnswer: 1, explanation: '== compares object references while .equals() compares actual content.', difficulty: 'Medium' },
      { id: 'jq11', question: 'What is method overloading?', options: ['Same name, different parameters', 'Same name, same parameters', 'Overriding parent method', 'Multiple return types'], correctAnswer: 0, explanation: 'Method overloading = same method name with different parameter lists.', difficulty: 'Easy' },
      { id: 'jq12', question: 'What is the purpose of the "super" keyword?', options: ['Call static methods', 'Refer to parent class', 'Create new objects', 'Define constants'], correctAnswer: 1, explanation: '"super" is used to refer to the parent class constructor or methods.', difficulty: 'Easy' },
    ],
    codingProblems: [
      { id: 'jc1', title: 'Reverse a String', difficulty: 'Easy', category: 'Strings', problemStatement: 'Reverse a given string without using built-in reverse methods.', inputFormat: 'A single string.', outputFormat: 'Reversed string.', constraints: '1 ≤ |s| ≤ 10000', testCases: [{ input: 'hello', output: 'olleh' }], approach: 'Use two pointers or StringBuilder.', solution: 'import java.util.Scanner;\npublic class Main {\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    String s = sc.nextLine();\n    char[] arr = s.toCharArray();\n    int l=0, r=arr.length-1;\n    while(l<r){char t=arr[l];arr[l]=arr[r];arr[r]=t;l++;r--;}\n    System.out.println(new String(arr));\n  }\n}' },
      { id: 'jc2', title: 'Check Armstrong Number', difficulty: 'Easy', category: 'Logic', problemStatement: 'Check if a number is an Armstrong number (sum of digits^n equals the number).', inputFormat: 'A single integer.', outputFormat: '"YES" or "NO".', constraints: '1 ≤ n ≤ 10^9', testCases: [{ input: '153', output: 'YES' }, { input: '123', output: 'NO' }], approach: 'Count digits, sum each digit raised to that power, compare.', solution: 'import java.util.Scanner;\npublic class Main {\n  public static void main(String[] args) {\n    int n = new Scanner(System.in).nextInt();\n    String s = String.valueOf(n);\n    int len = s.length(), sum = 0;\n    for(char c : s.toCharArray()) sum += Math.pow(c-\'0\', len);\n    System.out.println(sum == n ? "YES" : "NO");\n  }\n}' },
      { id: 'jc3', title: 'Find Missing Number', difficulty: 'Easy', category: 'Arrays', problemStatement: 'Given array of n-1 integers in range 1 to n, find the missing number.', inputFormat: 'First line: n. Second line: n-1 integers.', outputFormat: 'Missing number.', constraints: '2 ≤ n ≤ 10^5', testCases: [{ input: '5\n1 2 4 5', output: '3' }], approach: 'Use formula n*(n+1)/2 minus sum of array.', solution: 'import java.util.Scanner;\npublic class Main {\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int n = sc.nextInt();\n    int total = n*(n+1)/2, sum = 0;\n    for(int i=0;i<n-1;i++) sum += sc.nextInt();\n    System.out.println(total - sum);\n  }\n}' },
      { id: 'jc4', title: 'Implement Stack using Array', difficulty: 'Medium', category: 'Data Structures', problemStatement: 'Implement a stack with push, pop, peek, and isEmpty operations using an array.', inputFormat: 'Operations: PUSH x, POP, PEEK, ISEMPTY.', outputFormat: 'Output for each query operation.', constraints: 'Up to 10000 operations.', testCases: [{ input: 'PUSH 5\nPUSH 10\nPEEK\nPOP\nPEEK', output: '10\n5' }], approach: 'Use array with top pointer. Push increments top, pop decrements.', solution: 'class Stack {\n  int[] arr; int top;\n  Stack(int size){arr=new int[size];top=-1;}\n  void push(int x){arr[++top]=x;}\n  int pop(){return arr[top--];}\n  int peek(){return arr[top];}\n  boolean isEmpty(){return top==-1;}\n}' },
      { id: 'jc5', title: 'HashMap Frequency Count', difficulty: 'Medium', category: 'Collections', problemStatement: 'Count frequency of each element in an array using HashMap.', inputFormat: 'First line: n. Second line: n integers.', outputFormat: 'Each element with its frequency.', constraints: '1 ≤ n ≤ 10^5', testCases: [{ input: '7\n1 2 2 3 3 3 4', output: '1: 1\n2: 2\n3: 3\n4: 1' }], approach: 'Use HashMap to store element-count pairs.', solution: 'import java.util.*;\npublic class Main {\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int n = sc.nextInt();\n    Map<Integer,Integer> map = new TreeMap<>();\n    for(int i=0;i<n;i++) {\n      int x = sc.nextInt();\n      map.put(x, map.getOrDefault(x,0)+1);\n    }\n    for(var e : map.entrySet())\n      System.out.println(e.getKey()+": "+e.getValue());\n  }\n}' },
      { id: 'jc6', title: 'Binary Tree Inorder Traversal', difficulty: 'Medium', category: 'Trees', problemStatement: 'Implement inorder traversal of a binary tree (iterative).', inputFormat: 'Tree nodes in level order.', outputFormat: 'Inorder traversal output.', constraints: '1 ≤ nodes ≤ 10^4', testCases: [{ input: '1 2 3 4 5', output: '4 2 5 1 3' }], approach: 'Use a stack. Go left as far as possible, pop and visit, then go right.', solution: 'import java.util.*;\nclass TreeNode{int val;TreeNode left,right;TreeNode(int v){val=v;}}\npublic class Main {\n  static List<Integer> inorder(TreeNode root) {\n    List<Integer> res = new ArrayList<>();\n    Stack<TreeNode> stack = new Stack<>();\n    TreeNode cur = root;\n    while(cur!=null||!stack.isEmpty()) {\n      while(cur!=null){stack.push(cur);cur=cur.left;}\n      cur=stack.pop(); res.add(cur.val); cur=cur.right;\n    }\n    return res;\n  }\n}' },
      { id: 'jc7', title: 'Longest Palindromic Substring', difficulty: 'Hard', category: 'Strings', problemStatement: 'Find the longest palindromic substring in a given string.', inputFormat: 'A single string.', outputFormat: 'Longest palindromic substring.', constraints: '1 ≤ |s| ≤ 1000', testCases: [{ input: 'babad', output: 'bab' }, { input: 'cbbd', output: 'bb' }], approach: 'Expand around each center (both odd and even length palindromes). O(n²).', solution: 'import java.util.Scanner;\npublic class Main {\n  static String expand(String s, int l, int r) {\n    while(l>=0&&r<s.length()&&s.charAt(l)==s.charAt(r)){l--;r++;}\n    return s.substring(l+1,r);\n  }\n  public static void main(String[] args) {\n    String s = new Scanner(System.in).nextLine();\n    String longest = "";\n    for(int i=0;i<s.length();i++) {\n      String odd = expand(s,i,i);\n      String even = expand(s,i,i+1);\n      if(odd.length()>longest.length()) longest=odd;\n      if(even.length()>longest.length()) longest=even;\n    }\n    System.out.println(longest);\n  }\n}' },
      { id: 'jc8', title: 'Dijkstra Shortest Path', difficulty: 'Hard', category: 'Graphs', problemStatement: 'Find shortest path from source to all vertices in a weighted graph using Dijkstra\'s algorithm.', inputFormat: 'n vertices, m edges, source, then m weighted edges.', outputFormat: 'Shortest distances from source.', constraints: '1 ≤ n ≤ 10^4, weights ≥ 0', testCases: [{ input: '4 5 0\n0 1 4\n0 2 1\n2 1 2\n1 3 1\n2 3 5', output: '0 3 1 4' }], approach: 'Use priority queue (min-heap). Greedily pick nearest unvisited vertex. O((V+E)logV).', solution: 'import java.util.*;\npublic class Main {\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int n=sc.nextInt(),m=sc.nextInt(),src=sc.nextInt();\n    List<int[]>[] adj = new ArrayList[n];\n    for(int i=0;i<n;i++) adj[i]=new ArrayList<>();\n    for(int i=0;i<m;i++){int u=sc.nextInt(),v=sc.nextInt(),w=sc.nextInt();adj[u].add(new int[]{v,w});adj[v].add(new int[]{u,w});}\n    int[] dist = new int[n]; Arrays.fill(dist, Integer.MAX_VALUE); dist[src]=0;\n    PriorityQueue<int[]> pq = new PriorityQueue<>((a,b)->a[1]-b[1]);\n    pq.add(new int[]{src,0});\n    while(!pq.isEmpty()){int[] cur=pq.poll();if(cur[1]>dist[cur[0]])continue;for(int[] e:adj[cur[0]]){if(dist[cur[0]]+e[1]<dist[e[0]]){dist[e[0]]=dist[cur[0]]+e[1];pq.add(new int[]{e[0],dist[e[0]]});}}}\n    for(int d:dist) System.out.print(d+" ");\n  }\n}' },
    ],
    projects: [
      { id: 'jp1', title: 'Bank Account System', description: 'OOP-based banking system with account operations', difficulty: 'Beginner', techStack: ['Java', 'OOP'], features: ['Deposit/Withdraw', 'Balance check', 'Transaction history', 'Account types'], learningOutcome: 'Master OOP principles: inheritance, encapsulation, polymorphism' },
      { id: 'jp2', title: 'Chat Application', description: 'Multi-client chat using sockets', difficulty: 'Intermediate', techStack: ['Java', 'Sockets', 'Multithreading'], features: ['Multiple clients', 'Private messaging', 'Group chat', 'Online status'], learningOutcome: 'Network programming, threading, and concurrent systems' },
      { id: 'jp3', title: 'E-Commerce Backend', description: 'REST API with Spring Boot', difficulty: 'Advanced', techStack: ['Java', 'Spring Boot', 'MySQL', 'JPA'], features: ['Product CRUD', 'Cart management', 'Order processing', 'JWT authentication'], learningOutcome: 'Enterprise Java development with Spring ecosystem' },
      { id: 'jp4', title: 'Distributed Task Scheduler', description: 'Scalable task scheduling system', difficulty: 'Capstone', techStack: ['Java', 'Spring Boot', 'Redis', 'RabbitMQ'], features: ['Task queue', 'Worker nodes', 'Retry mechanism', 'Dashboard'], learningOutcome: 'Distributed systems design and message queue patterns' },
    ],
  },
  DBMS: {
    name: 'Database Management Systems',
    icon: '🗄️',
    description: 'Design, implementation, and management of database systems.',
    prerequisites: ['Basic SQL', 'Data concepts'],
    topics: [
      { id: 'db1', title: 'Introduction to DBMS', subtopics: ['What is DBMS', 'File System vs DBMS', 'Types of DBMS', 'DBMS Architecture'], difficulty: 'Easy', estimatedTime: '3 hrs' },
      { id: 'db2', title: 'ER Model', subtopics: ['Entities', 'Attributes', 'Relationships', 'ER Diagrams', 'Cardinality'], difficulty: 'Easy', estimatedTime: '5 hrs' },
      { id: 'db3', title: 'Relational Model', subtopics: ['Relations', 'Keys', 'Constraints', 'Relational Algebra'], difficulty: 'Medium', estimatedTime: '6 hrs' },
      { id: 'db4', title: 'SQL', subtopics: ['DDL', 'DML', 'DCL', 'Joins', 'Subqueries', 'Views', 'Indexes'], difficulty: 'Medium', estimatedTime: '8 hrs' },
      { id: 'db5', title: 'Normalization', subtopics: ['1NF', '2NF', '3NF', 'BCNF', '4NF', 'Denormalization'], difficulty: 'Hard', estimatedTime: '6 hrs' },
      { id: 'db6', title: 'Transactions & Concurrency', subtopics: ['ACID Properties', 'Serializability', 'Locking', 'Deadlocks', 'Two-Phase Locking'], difficulty: 'Hard', estimatedTime: '7 hrs' },
      { id: 'db7', title: 'Indexing & Hashing', subtopics: ['B-Tree', 'B+ Tree', 'Hash Index', 'Clustered vs Non-clustered'], difficulty: 'Hard', estimatedTime: '5 hrs' },
      { id: 'db8', title: 'Recovery & Security', subtopics: ['Log-based Recovery', 'Checkpoints', 'Authorization', 'Encryption'], difficulty: 'Hard', estimatedTime: '4 hrs' },
      { id: 'db9', title: 'NoSQL Databases', subtopics: ['Document DB', 'Key-Value', 'Column Family', 'Graph DB', 'MongoDB basics'], difficulty: 'Medium', estimatedTime: '5 hrs' },
    ],
    videos: [
      { id: 'dbv1', title: 'DBMS Full Course', channel: 'Gate Smashers', url: 'https://www.youtube.com/watch?v=kBdlM6hNDAE', duration: '12h', language: 'Hindi', difficulty: 'Beginner' },
      { id: 'dbv2', title: 'Database Systems Concepts', channel: 'freeCodeCamp', url: 'https://www.youtube.com/watch?v=4cWkVbC2bNE', duration: '8h', language: 'English', difficulty: 'Beginner' },
      { id: 'dbv3', title: 'DBMS Complete Playlist', channel: "Jenny's Lectures", url: 'https://www.youtube.com/watch?v=T7AxM7Vqvaw', duration: '15h', language: 'English', difficulty: 'Intermediate' },
      { id: 'dbv4', title: 'Normalization in DBMS', channel: 'Abdul Bari', url: 'https://www.youtube.com/watch?v=ues_JBFsKqo', duration: '2h', language: 'English', difficulty: 'Intermediate' },
      { id: 'dbv5', title: 'SQL Tutorial Full Course', channel: 'Programming with Mosh', url: 'https://www.youtube.com/watch?v=7S_tz1z_5bA', duration: '3h', language: 'English', difficulty: 'Beginner' },
    ],
    notes: [
      { id: 'dbn1', title: 'SQL Quick Reference', content: '```sql\nCREATE TABLE students (id INT PRIMARY KEY, name VARCHAR(50));\nINSERT INTO students VALUES (1, \'John\');\nSELECT s.name FROM students s JOIN enrollments e ON s.id = e.student_id;\n```', type: 'Cheat Sheet' },
      { id: 'dbn2', title: 'Normalization Rules', content: '## Normal Forms\n\n- **1NF**: Atomic values only\n- **2NF**: No partial dependency\n- **3NF**: No transitive dependency\n- **BCNF**: Every determinant is a candidate key\n\n> "The key, the whole key, nothing but the key"', type: 'Notes' },
    ],
    questions: [
      { id: 'dbq1', question: 'What does ACID stand for?', options: ['Atomicity, Consistency, Isolation, Durability', 'Availability, Consistency, Integrity, Durability', 'Atomicity, Concurrency, Isolation, Data', 'None'], correctAnswer: 0, explanation: 'ACID = Atomicity, Consistency, Isolation, Durability.', difficulty: 'Easy' },
      { id: 'dbq2', question: 'Which normal form removes transitive dependency?', options: ['1NF', '2NF', '3NF', 'BCNF'], correctAnswer: 2, explanation: '3NF eliminates transitive dependencies.', difficulty: 'Medium' },
      { id: 'dbq3', question: 'A foreign key references which key?', options: ['Candidate Key', 'Primary Key', 'Super Key', 'Alternate Key'], correctAnswer: 1, explanation: 'Foreign key references the primary key of another table.', difficulty: 'Easy' },
      { id: 'dbq4', question: 'Which join returns all rows from both tables?', options: ['INNER JOIN', 'LEFT JOIN', 'RIGHT JOIN', 'FULL OUTER JOIN'], correctAnswer: 3, explanation: 'FULL OUTER JOIN returns all rows from both tables.', difficulty: 'Medium' },
      { id: 'dbq5', question: 'What is a candidate key?', options: ['Any column', 'Minimal super key', 'Foreign key', 'Index'], correctAnswer: 1, explanation: 'A candidate key is a minimal set of attributes that uniquely identifies a row.', difficulty: 'Medium' },
      { id: 'dbq6', question: 'What is a view in SQL?', options: ['A physical table', 'A virtual table', 'An index', 'A stored procedure'], correctAnswer: 1, explanation: 'A view is a virtual table based on the result of a SELECT query.', difficulty: 'Easy' },
      { id: 'dbq7', question: 'Which normal form deals with multi-valued dependencies?', options: ['1NF', '2NF', '3NF', '4NF'], correctAnswer: 3, explanation: '4NF removes multi-valued dependencies.', difficulty: 'Hard' },
      { id: 'dbq8', question: 'What is a deadlock?', options: ['A crashed query', 'Two transactions waiting for each other', 'A slow query', 'A locking mechanism'], correctAnswer: 1, explanation: 'Deadlock occurs when two or more transactions wait for each other indefinitely.', difficulty: 'Medium' },
      { id: 'dbq9', question: 'What does GROUP BY do?', options: ['Sorts results', 'Groups rows with same values', 'Filters rows', 'Joins tables'], correctAnswer: 1, explanation: 'GROUP BY groups rows that have the same values in specified columns.', difficulty: 'Easy' },
      { id: 'dbq10', question: 'Which is faster for exact match lookups?', options: ['B-Tree Index', 'Hash Index', 'Full table scan', 'Bitmap Index'], correctAnswer: 1, explanation: 'Hash indexes provide O(1) lookup for exact match queries.', difficulty: 'Hard' },
    ],
    projects: [
      { id: 'dbp1', title: 'Student Database System', description: 'Design and implement a normalized student database', difficulty: 'Beginner', techStack: ['MySQL', 'SQL'], features: ['ER diagram design', 'Table creation', 'CRUD queries', 'Join operations'] },
      { id: 'dbp2', title: 'Hospital Management DB', description: 'Complex relational database for hospital operations', difficulty: 'Intermediate', techStack: ['MySQL', 'Stored Procedures'], features: ['Patient records', 'Doctor scheduling', 'Billing system', 'Reports with joins'] },
      { id: 'dbp3', title: 'E-Commerce Database Design', description: 'Scalable database architecture for an e-commerce platform', difficulty: 'Advanced', techStack: ['PostgreSQL', 'Redis', 'Indexing'], features: ['Product catalog', 'Order management', 'Inventory tracking', 'Performance optimization'] },
    ],
  },
  OS: {
    name: 'Operating Systems',
    icon: '🖥️',
    description: 'Study of process management, memory, file systems, and scheduling.',
    prerequisites: ['C Programming', 'Computer Architecture basics'],
    topics: [
      { id: 'os1', title: 'Introduction to OS', subtopics: ['What is OS', 'Types of OS', 'System Calls', 'OS Structure'], difficulty: 'Easy', estimatedTime: '3 hrs' },
      { id: 'os2', title: 'Process Management', subtopics: ['Process States', 'PCB', 'Context Switching', 'Process Creation'], difficulty: 'Medium', estimatedTime: '5 hrs' },
      { id: 'os3', title: 'CPU Scheduling', subtopics: ['FCFS', 'SJF', 'Round Robin', 'Priority', 'Multilevel Queue'], difficulty: 'Medium', estimatedTime: '6 hrs' },
      { id: 'os4', title: 'Process Synchronization', subtopics: ['Critical Section', 'Mutex', 'Semaphores', 'Monitors', 'Deadlock'], difficulty: 'Hard', estimatedTime: '8 hrs' },
      { id: 'os5', title: 'Deadlocks', subtopics: ['Conditions', 'Prevention', 'Avoidance', "Banker's Algorithm", 'Detection & Recovery'], difficulty: 'Hard', estimatedTime: '5 hrs' },
      { id: 'os6', title: 'Memory Management', subtopics: ['Paging', 'Segmentation', 'Virtual Memory', 'Page Replacement', 'Thrashing'], difficulty: 'Hard', estimatedTime: '8 hrs' },
      { id: 'os7', title: 'File Systems', subtopics: ['File Organization', 'Directory Structure', 'Allocation Methods', 'Free Space Management'], difficulty: 'Medium', estimatedTime: '4 hrs' },
      { id: 'os8', title: 'Disk Scheduling', subtopics: ['FCFS', 'SSTF', 'SCAN', 'C-SCAN', 'LOOK'], difficulty: 'Medium', estimatedTime: '3 hrs' },
    ],
    videos: [
      { id: 'osv1', title: 'Operating Systems Full Course', channel: 'Gate Smashers', url: 'https://www.youtube.com/watch?v=bkSWJJZNgf8', duration: '14h', language: 'Hindi', difficulty: 'Beginner' },
      { id: 'osv2', title: 'OS Concepts - Complete', channel: "Jenny's Lectures", url: 'https://www.youtube.com/watch?v=RozoeWzT7IM', duration: '10h', language: 'English', difficulty: 'Beginner' },
      { id: 'osv3', title: 'Operating System Tutorials', channel: 'Abdul Bari', url: 'https://www.youtube.com/watch?v=bkSWJJZNgf8', duration: '8h', language: 'English', difficulty: 'Intermediate' },
      { id: 'osv4', title: "Banker's Algorithm Explained", channel: 'Gate Smashers', url: 'https://www.youtube.com/watch?v=T0FXvTHcYi4', duration: '30m', language: 'Hindi', difficulty: 'Advanced' },
    ],
    notes: [
      { id: 'osn1', title: 'CPU Scheduling Cheat Sheet', content: '## Scheduling Algorithms\n\n| Algorithm | Preemptive | Starvation |\n|-----------|-----------|------------|\n| FCFS | No | No |\n| SJF | No | Yes |\n| Round Robin | Yes | No |\n| Priority | Both | Yes |', type: 'Cheat Sheet' },
      { id: 'osn2', title: 'Page Replacement Guide', content: '## Page Replacement\n\n- **FIFO**: Replace oldest page\n- **LRU**: Replace least recently used\n- **Optimal**: Replace page not used longest\n\nBelady\'s Anomaly: Only in FIFO', type: 'Notes' },
    ],
    questions: [
      { id: 'osq1', question: 'Which scheduling may cause starvation?', options: ['FCFS', 'Round Robin', 'SJF', 'None'], correctAnswer: 2, explanation: 'SJF can starve longer processes.', difficulty: 'Medium' },
      { id: 'osq2', question: 'Necessary conditions for deadlock?', options: ['Mutual Exclusion only', 'Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait', 'Starvation & Blocking', 'None'], correctAnswer: 1, explanation: 'All four conditions must hold simultaneously.', difficulty: 'Medium' },
      { id: 'osq3', question: 'Which algorithm has Belady\'s Anomaly?', options: ['LRU', 'FIFO', 'Optimal', 'LFU'], correctAnswer: 1, explanation: 'FIFO suffers from Belady\'s Anomaly.', difficulty: 'Hard' },
      { id: 'osq4', question: 'What is thrashing?', options: ['CPU overheating', 'Excessive paging activity', 'Disk failure', 'Memory overflow'], correctAnswer: 1, explanation: 'Thrashing occurs when the system spends more time paging than executing.', difficulty: 'Medium' },
      { id: 'osq5', question: 'What is a semaphore?', options: ['A type of CPU', 'A synchronization tool', 'A scheduling algorithm', 'A memory unit'], correctAnswer: 1, explanation: 'Semaphores are integer-based synchronization tools for process coordination.', difficulty: 'Easy' },
      { id: 'osq6', question: 'What is virtual memory?', options: ['RAM only', 'Disk used as extended memory', 'Cache memory', 'ROM'], correctAnswer: 1, explanation: 'Virtual memory uses disk space to extend available memory beyond physical RAM.', difficulty: 'Easy' },
      { id: 'osq7', question: 'What is context switching?', options: ['Switching between apps', 'Saving/restoring process state', 'Changing OS', 'Memory allocation'], correctAnswer: 1, explanation: 'Context switching saves the state of one process and loads another.', difficulty: 'Easy' },
      { id: 'osq8', question: 'Which is NOT a page replacement algorithm?', options: ['FIFO', 'LRU', 'SJF', 'Optimal'], correctAnswer: 2, explanation: 'SJF is a CPU scheduling algorithm, not page replacement.', difficulty: 'Medium' },
      { id: 'osq9', question: 'What is a zombie process?', options: ['A killed process', 'A process that finished but parent hasn\'t read its status', 'A virus', 'An idle process'], correctAnswer: 1, explanation: 'A zombie process has completed but its exit status hasn\'t been read by the parent.', difficulty: 'Hard' },
      { id: 'osq10', question: 'What does fork() return to the child process?', options: ['-1', '0', 'Parent PID', 'Child PID'], correctAnswer: 1, explanation: 'fork() returns 0 to the child process and the child\'s PID to the parent.', difficulty: 'Medium' },
    ],
    projects: [
      { id: 'osp1', title: 'CPU Scheduling Simulator', description: 'Simulate FCFS, SJF, Round Robin algorithms', difficulty: 'Beginner', techStack: ['C/Python'], features: ['Multiple algorithms', 'Gantt chart', 'Waiting time calculation', 'Comparison'] },
      { id: 'osp2', title: 'Memory Management Simulator', description: 'Visualize paging and page replacement', difficulty: 'Intermediate', techStack: ['Python', 'Tkinter'], features: ['Page replacement visualization', 'Hit/miss tracking', 'Algorithm comparison', 'Memory map'] },
    ],
  },
  HTML: {
    name: 'HTML', icon: '🌐', description: 'The standard markup language for web pages.',
    prerequisites: ['Basic Computer Skills'],
    topics: [
      { id: 'h1', title: 'HTML Basics', subtopics: ['Tags & Elements', 'Attributes', 'Document Structure', 'Headings & Paragraphs'], difficulty: 'Easy', estimatedTime: '3 hrs' },
      { id: 'h2', title: 'Forms & Input', subtopics: ['Form Elements', 'Input Types', 'Validation', 'Labels'], difficulty: 'Easy', estimatedTime: '3 hrs' },
      { id: 'h3', title: 'Semantic HTML', subtopics: ['header, nav, main', 'section, article', 'Accessibility', 'SEO'], difficulty: 'Medium', estimatedTime: '3 hrs' },
      { id: 'h4', title: 'Multimedia & Tables', subtopics: ['Images', 'Audio/Video', 'Tables', 'iframes'], difficulty: 'Easy', estimatedTime: '3 hrs' },
    ],
    videos: [
      { id: 'hv1', title: 'HTML Full Course', channel: 'freeCodeCamp', url: 'https://www.youtube.com/watch?v=pQN-pnXPaVg', duration: '2h', language: 'English', difficulty: 'Beginner' },
      { id: 'hv2', title: 'HTML Tutorial in Hindi', channel: 'Code with Harry', url: 'https://www.youtube.com/watch?v=BsDoLVMnmZs', duration: '3h', language: 'Hindi', difficulty: 'Beginner' },
    ],
    notes: [{ id: 'hn1', title: 'HTML Tags Reference', content: '```html\n<html><head><body>\n<h1>-<h6>, <p>, <span>, <strong>\n<a href="">, <img src="" alt="">\n<ul><ol><li>\n<form><input><textarea><select><button>\n```', type: 'Cheat Sheet' }],
    questions: [
      { id: 'hq1', question: 'Which tag is the largest heading?', options: ['<h6>', '<h1>', '<head>', '<header>'], correctAnswer: 1, explanation: '<h1> is the largest heading.', difficulty: 'Easy' },
      { id: 'hq2', question: 'Which tag creates a hyperlink?', options: ['<link>', '<a>', '<href>', '<url>'], correctAnswer: 1, explanation: '<a> (anchor) tag creates hyperlinks.', difficulty: 'Easy' },
      { id: 'hq3', question: 'Which attribute specifies alt text for images?', options: ['title', 'alt', 'src', 'name'], correctAnswer: 1, explanation: 'The alt attribute provides alternative text for images.', difficulty: 'Easy' },
      { id: 'hq4', question: 'Which is a semantic HTML5 element?', options: ['<div>', '<span>', '<article>', '<b>'], correctAnswer: 2, explanation: '<article> is a semantic element that defines independent content.', difficulty: 'Medium' },
    ],
    projects: [
      { id: 'hp1', title: 'Personal Portfolio Page', description: 'Static HTML portfolio with sections', difficulty: 'Beginner', techStack: ['HTML'], features: ['About section', 'Projects list', 'Contact form', 'Navigation'] },
    ],
  },
  CSS: {
    name: 'CSS', icon: '🎨', description: 'Style sheet language for designing web page layouts.',
    prerequisites: ['HTML'],
    topics: [
      { id: 'css1', title: 'CSS Basics', subtopics: ['Selectors', 'Properties', 'Box Model', 'Colors & Units'], difficulty: 'Easy', estimatedTime: '4 hrs' },
      { id: 'css2', title: 'Flexbox & Grid', subtopics: ['Flex Container', 'Flex Items', 'Grid Template', 'Responsive Layouts'], difficulty: 'Medium', estimatedTime: '6 hrs' },
      { id: 'css3', title: 'Animations & Transitions', subtopics: ['Transitions', 'Keyframes', 'Transform', 'Hover Effects'], difficulty: 'Medium', estimatedTime: '4 hrs' },
      { id: 'css4', title: 'Responsive Design', subtopics: ['Media Queries', 'Mobile First', 'Viewport Units', 'Responsive Images'], difficulty: 'Medium', estimatedTime: '4 hrs' },
    ],
    videos: [
      { id: 'cssv1', title: 'CSS Full Course', channel: 'freeCodeCamp', url: 'https://www.youtube.com/watch?v=1Rs2ND1ryYc', duration: '6h', language: 'English', difficulty: 'Beginner' },
      { id: 'cssv2', title: 'CSS Flexbox & Grid', channel: 'Traversy Media', url: 'https://www.youtube.com/watch?v=3YW65K6LcIA', duration: '1h', language: 'English', difficulty: 'Intermediate' },
    ],
    notes: [{ id: 'cssn1', title: 'Flexbox Cheat Sheet', content: '```css\n.container {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  gap: 1rem;\n  flex-wrap: wrap;\n}\n```', type: 'Cheat Sheet' }],
    questions: [
      { id: 'cssq1', question: 'Which property changes text color?', options: ['font-color', 'text-color', 'color', 'foreground'], correctAnswer: 2, explanation: '"color" sets text color.', difficulty: 'Easy' },
      { id: 'cssq2', question: 'Which display value creates a flex container?', options: ['block', 'inline', 'flex', 'grid'], correctAnswer: 2, explanation: 'display: flex creates a flex container.', difficulty: 'Easy' },
      { id: 'cssq3', question: 'What is the default position value?', options: ['relative', 'absolute', 'static', 'fixed'], correctAnswer: 2, explanation: 'Elements are positioned static by default.', difficulty: 'Medium' },
      { id: 'cssq4', question: 'Which unit is relative to the viewport width?', options: ['em', 'rem', 'vw', 'px'], correctAnswer: 2, explanation: 'vw (viewport width) is relative to the browser viewport width.', difficulty: 'Medium' },
    ],
    projects: [
      { id: 'cssp1', title: 'Responsive Landing Page', description: 'Modern landing page with Flexbox and Grid', difficulty: 'Beginner', techStack: ['HTML', 'CSS'], features: ['Responsive layout', 'Animations', 'Navigation bar', 'Hero section'] },
    ],
  },
  SQL: {
    name: 'SQL', icon: '📊', description: 'Query language for managing relational databases.',
    prerequisites: ['Basic data concepts'],
    topics: [
      { id: 'sq1', title: 'SQL Basics', subtopics: ['SELECT', 'WHERE', 'ORDER BY', 'INSERT', 'UPDATE', 'DELETE'], difficulty: 'Easy', estimatedTime: '5 hrs' },
      { id: 'sq2', title: 'Joins & Subqueries', subtopics: ['INNER JOIN', 'LEFT/RIGHT JOIN', 'Self Join', 'Subqueries'], difficulty: 'Medium', estimatedTime: '6 hrs' },
      { id: 'sq3', title: 'Advanced SQL', subtopics: ['Window Functions', 'CTEs', 'Stored Procedures', 'Triggers', 'Indexing'], difficulty: 'Hard', estimatedTime: '8 hrs' },
    ],
    videos: [
      { id: 'sqv1', title: 'SQL Full Course', channel: 'Programming with Mosh', url: 'https://www.youtube.com/watch?v=7S_tz1z_5bA', duration: '3h', language: 'English', difficulty: 'Beginner' },
      { id: 'sqv2', title: 'SQL for Beginners', channel: 'freeCodeCamp', url: 'https://www.youtube.com/watch?v=HXV3zeQKqGY', duration: '4h', language: 'English', difficulty: 'Beginner' },
    ],
    notes: [{ id: 'sqn1', title: 'SQL Commands', content: '```sql\n-- DDL: CREATE, ALTER, DROP, TRUNCATE\n-- DML: SELECT, INSERT, UPDATE, DELETE\n-- DCL: GRANT, REVOKE\n-- TCL: COMMIT, ROLLBACK, SAVEPOINT\n```', type: 'Cheat Sheet' }],
    questions: [
      { id: 'sqq1', question: 'Which clause filters rows?', options: ['ORDER BY', 'GROUP BY', 'WHERE', 'HAVING'], correctAnswer: 2, explanation: 'WHERE filters rows before grouping.', difficulty: 'Easy' },
      { id: 'sqq2', question: 'What does HAVING do?', options: ['Filters rows', 'Filters groups', 'Sorts results', 'Joins tables'], correctAnswer: 1, explanation: 'HAVING filters groups after GROUP BY.', difficulty: 'Medium' },
      { id: 'sqq3', question: 'Which JOIN returns only matching rows?', options: ['LEFT JOIN', 'RIGHT JOIN', 'INNER JOIN', 'CROSS JOIN'], correctAnswer: 2, explanation: 'INNER JOIN returns only rows with matches in both tables.', difficulty: 'Easy' },
      { id: 'sqq4', question: 'What is a CTE?', options: ['A table type', 'Common Table Expression', 'A constraint', 'A data type'], correctAnswer: 1, explanation: 'CTE (Common Table Expression) is a temporary named result set.', difficulty: 'Medium' },
    ],
    projects: [
      { id: 'sqp1', title: 'Employee Database Queries', description: 'Practice complex SQL queries on employee data', difficulty: 'Beginner', techStack: ['MySQL', 'SQL'], features: ['Complex joins', 'Aggregate functions', 'Subqueries', 'Window functions'] },
    ],
  },
  JavaScript: {
    name: 'JavaScript', icon: '⚡', description: 'The language of the web for dynamic, interactive websites.',
    prerequisites: ['HTML', 'CSS'],
    topics: [
      { id: 'js1', title: 'JS Basics', subtopics: ['Variables (let, const, var)', 'Data Types', 'Operators', 'Type Coercion'], difficulty: 'Easy', estimatedTime: '4 hrs' },
      { id: 'js2', title: 'Functions & Scope', subtopics: ['Function Declarations', 'Arrow Functions', 'Closures', 'Hoisting'], difficulty: 'Medium', estimatedTime: '5 hrs' },
      { id: 'js3', title: 'DOM Manipulation', subtopics: ['Selecting Elements', 'Event Listeners', 'Creating Elements', 'Event Delegation'], difficulty: 'Medium', estimatedTime: '6 hrs' },
      { id: 'js4', title: 'Async JavaScript', subtopics: ['Callbacks', 'Promises', 'async/await', 'Fetch API', 'Error Handling'], difficulty: 'Hard', estimatedTime: '7 hrs' },
      { id: 'js5', title: 'ES6+ Features', subtopics: ['Destructuring', 'Spread/Rest', 'Template Literals', 'Modules', 'Classes'], difficulty: 'Medium', estimatedTime: '5 hrs' },
      { id: 'js6', title: 'Error Handling & Debugging', subtopics: ['try/catch', 'Custom errors', 'Console methods', 'DevTools debugging'], difficulty: 'Medium', estimatedTime: '3 hrs' },
    ],
    videos: [
      { id: 'jsv1', title: 'JavaScript Full Course', channel: 'freeCodeCamp', url: 'https://www.youtube.com/watch?v=PkZNo7MFNFg', duration: '3h 26m', language: 'English', difficulty: 'Beginner' },
      { id: 'jsv2', title: 'JavaScript Tutorial', channel: 'Programming with Mosh', url: 'https://www.youtube.com/watch?v=W6NZfCO5SIk', duration: '1h', language: 'English', difficulty: 'Beginner' },
      { id: 'jsv3', title: 'JavaScript in Hindi', channel: 'Code with Harry', url: 'https://www.youtube.com/watch?v=ER9SspLe4Hg', duration: '8h', language: 'Hindi', difficulty: 'Beginner' },
    ],
    notes: [{ id: 'jsn1', title: 'JS Modern Syntax', content: '```javascript\nconst add = (a, b) => a + b;\nconst { name, age } = person;\nconst [first, ...rest] = array;\nawait fetch(url).then(r => r.json());\n```', type: 'Cheat Sheet' }],
    questions: [
      { id: 'jsq1', question: 'What is typeof null?', options: ['"null"', '"undefined"', '"object"', '"boolean"'], correctAnswer: 2, explanation: 'typeof null returns "object" — a known JS quirk.', difficulty: 'Medium' },
      { id: 'jsq2', question: 'What is a closure?', options: ['A function inside a loop', 'A function with access to outer scope', 'A class method', 'An IIFE'], correctAnswer: 1, explanation: 'A closure is a function that retains access to its outer scope variables.', difficulty: 'Medium' },
      { id: 'jsq3', question: 'What does === do?', options: ['Assignment', 'Loose equality', 'Strict equality', 'Not equal'], correctAnswer: 2, explanation: '=== checks both value and type (strict equality).', difficulty: 'Easy' },
      { id: 'jsq4', question: 'What is hoisting?', options: ['Moving code to bottom', 'Declarations moved to top of scope', 'A design pattern', 'Error handling'], correctAnswer: 1, explanation: 'Hoisting moves variable and function declarations to the top of their scope.', difficulty: 'Medium' },
      { id: 'jsq5', question: 'What does Array.map() return?', options: ['undefined', 'The original array', 'A new array', 'A boolean'], correctAnswer: 2, explanation: 'map() creates a new array with results of calling a function on every element.', difficulty: 'Easy' },
      { id: 'jsq6', question: 'What is the event loop?', options: ['A for loop', 'Mechanism handling async callbacks', 'A DOM event', 'A timer'], correctAnswer: 1, explanation: 'The event loop handles async operations by processing the callback queue.', difficulty: 'Hard' },
    ],
    projects: [
      { id: 'jsp1', title: 'Interactive Quiz App', description: 'Dynamic quiz with score tracking', difficulty: 'Beginner', techStack: ['HTML', 'CSS', 'JavaScript'], features: ['Multiple choice', 'Timer', 'Score tracking', 'Result display'] },
      { id: 'jsp2', title: 'Weather Dashboard', description: 'Fetch and display weather data from API', difficulty: 'Intermediate', techStack: ['JavaScript', 'Fetch API', 'CSS'], features: ['API integration', 'Location search', 'Forecast display', 'Responsive design'] },
    ],
  },
  DSA: {
    name: 'Data Structures & Algorithms', icon: '🧮', description: 'Core CS concepts for problem solving and interviews.',
    prerequisites: ['Any programming language', 'Basic Math'],
    topics: [
      { id: 'dsa1', title: 'Arrays & Linked Lists', subtopics: ['Array operations', 'Singly LL', 'Doubly LL', 'Circular LL'], difficulty: 'Easy', estimatedTime: '6 hrs' },
      { id: 'dsa2', title: 'Stacks & Queues', subtopics: ['Stack operations', 'Queue types', 'Deque', 'Applications'], difficulty: 'Easy', estimatedTime: '5 hrs' },
      { id: 'dsa3', title: 'Trees', subtopics: ['Binary Tree', 'BST', 'AVL', 'Traversals', 'Heap'], difficulty: 'Medium', estimatedTime: '10 hrs' },
      { id: 'dsa4', title: 'Graphs', subtopics: ['BFS', 'DFS', 'Dijkstra', 'MST', 'Topological Sort'], difficulty: 'Hard', estimatedTime: '12 hrs' },
      { id: 'dsa5', title: 'Sorting & Searching', subtopics: ['Bubble', 'Merge', 'Quick', 'Binary Search', 'Counting Sort'], difficulty: 'Medium', estimatedTime: '8 hrs' },
      { id: 'dsa6', title: 'Dynamic Programming', subtopics: ['Memoization', 'Tabulation', 'Knapsack', 'LCS', 'LIS'], difficulty: 'Hard', estimatedTime: '15 hrs' },
      { id: 'dsa7', title: 'Greedy Algorithms', subtopics: ['Activity Selection', 'Huffman Coding', 'Fractional Knapsack', 'Job Sequencing'], difficulty: 'Medium', estimatedTime: '6 hrs' },
      { id: 'dsa8', title: 'Hashing', subtopics: ['Hash Tables', 'Collision Handling', 'Open Addressing', 'Chaining'], difficulty: 'Medium', estimatedTime: '4 hrs' },
    ],
    videos: [
      { id: 'dsav1', title: 'DSA Full Course', channel: 'freeCodeCamp', url: 'https://www.youtube.com/watch?v=8hly31xKli0', duration: '5h', language: 'English', difficulty: 'Beginner' },
      { id: 'dsav2', title: 'DSA in Java', channel: 'Apna College', url: 'https://www.youtube.com/watch?v=z9bZufPHFLU', duration: '20h', language: 'Hindi', difficulty: 'Beginner' },
      { id: 'dsav3', title: 'Striver DSA Sheet', channel: 'take U forward', url: 'https://www.youtube.com/watch?v=0bHoB32fuj0', duration: '12h', language: 'English', difficulty: 'Intermediate' },
    ],
    notes: [{ id: 'dsan1', title: 'Time Complexity Reference', content: '## Big O\n\n| Structure | Access | Search | Insert | Delete |\n|-----------|--------|--------|--------|--------|\n| Array | O(1) | O(n) | O(n) | O(n) |\n| Linked List | O(n) | O(n) | O(1) | O(1) |\n| BST | O(log n) | O(log n) | O(log n) | O(log n) |\n| Hash Table | O(1) | O(1) | O(1) | O(1) |', type: 'Cheat Sheet' }],
    questions: [
      { id: 'dsaq1', question: 'Time complexity of binary search?', options: ['O(n)', 'O(log n)', 'O(n²)', 'O(1)'], correctAnswer: 1, explanation: 'Binary search halves the space each step = O(log n).', difficulty: 'Easy' },
      { id: 'dsaq2', question: 'Which sorting is O(n log n) average case?', options: ['Bubble Sort', 'Selection Sort', 'Merge Sort', 'Insertion Sort'], correctAnswer: 2, explanation: 'Merge Sort always runs in O(n log n).', difficulty: 'Easy' },
      { id: 'dsaq3', question: 'What is the worst case of Quick Sort?', options: ['O(n)', 'O(n log n)', 'O(n²)', 'O(log n)'], correctAnswer: 2, explanation: 'Quick Sort worst case is O(n²) when pivot is always min/max.', difficulty: 'Medium' },
      { id: 'dsaq4', question: 'Which data structure uses LIFO?', options: ['Queue', 'Stack', 'Array', 'Linked List'], correctAnswer: 1, explanation: 'Stack follows Last In First Out (LIFO).', difficulty: 'Easy' },
      { id: 'dsaq5', question: 'What is a balanced BST?', options: ['All leaves at same level', 'Height difference of subtrees ≤ 1', 'Complete binary tree', 'Full binary tree'], correctAnswer: 1, explanation: 'A balanced BST has height difference of at most 1 between subtrees.', difficulty: 'Medium' },
      { id: 'dsaq6', question: 'BFS uses which data structure?', options: ['Stack', 'Queue', 'Heap', 'Array'], correctAnswer: 1, explanation: 'BFS uses a Queue for level-order traversal.', difficulty: 'Easy' },
      { id: 'dsaq7', question: 'What is memoization?', options: ['Sorting technique', 'Caching computed results', 'Graph traversal', 'Memory allocation'], correctAnswer: 1, explanation: 'Memoization stores results of expensive function calls to avoid recomputation.', difficulty: 'Medium' },
      { id: 'dsaq8', question: 'Space complexity of merge sort?', options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'], correctAnswer: 2, explanation: 'Merge sort needs O(n) extra space for merging.', difficulty: 'Medium' },
    ],
    projects: [
      { id: 'dsap1', title: 'Sorting Visualizer', description: 'Visualize different sorting algorithms', difficulty: 'Intermediate', techStack: ['JavaScript', 'HTML', 'CSS'], features: ['Multiple algorithms', 'Speed control', 'Array size control', 'Step-by-step mode'] },
      { id: 'dsap2', title: 'Pathfinding Visualizer', description: 'Visualize Dijkstra, A*, BFS on a grid', difficulty: 'Advanced', techStack: ['React', 'TypeScript'], features: ['Multiple algorithms', 'Wall drawing', 'Weighted nodes', 'Animation control'] },
    ],
  },
  OOP: {
    name: 'Object-Oriented Programming', icon: '🧱', description: 'Programming paradigm based on objects and classes.',
    prerequisites: ['C or Python or Java'],
    topics: [
      { id: 'oop1', title: 'Classes & Objects', subtopics: ['Class definition', 'Object creation', 'Constructors', 'this keyword'], difficulty: 'Easy', estimatedTime: '4 hrs' },
      { id: 'oop2', title: 'Four Pillars', subtopics: ['Encapsulation', 'Inheritance', 'Polymorphism', 'Abstraction'], difficulty: 'Medium', estimatedTime: '8 hrs' },
      { id: 'oop3', title: 'Advanced OOP', subtopics: ['Interfaces', 'Abstract Classes', 'Design Patterns', 'SOLID Principles'], difficulty: 'Hard', estimatedTime: '10 hrs' },
    ],
    videos: [{ id: 'oopv1', title: 'OOP in Java', channel: 'Apna College', url: 'https://www.youtube.com/watch?v=UmnCZ7-9yDY', duration: '5h', language: 'Hindi', difficulty: 'Beginner' }],
    notes: [{ id: 'oopn1', title: 'SOLID Principles', content: '## SOLID\n\n- **S**ingle Responsibility\n- **O**pen/Closed\n- **L**iskov Substitution\n- **I**nterface Segregation\n- **D**ependency Inversion', type: 'Notes' }],
    questions: [
      { id: 'oopq1', question: 'Which OOP concept hides implementation?', options: ['Inheritance', 'Polymorphism', 'Encapsulation', 'Abstraction'], correctAnswer: 3, explanation: 'Abstraction hides implementation details.', difficulty: 'Easy' },
      { id: 'oopq2', question: 'What is polymorphism?', options: ['One class, one method', 'Same interface, different implementations', 'Hiding data', 'Creating objects'], correctAnswer: 1, explanation: 'Polymorphism allows the same interface to be used for different data types.', difficulty: 'Easy' },
      { id: 'oopq3', question: 'What is method overriding?', options: ['Same name, different params in same class', 'Subclass redefines parent method', 'Calling parent method', 'Creating new method'], correctAnswer: 1, explanation: 'Overriding is when a subclass provides its own implementation of a parent method.', difficulty: 'Medium' },
      { id: 'oopq4', question: 'What does the "S" in SOLID stand for?', options: ['Secure', 'Single Responsibility', 'Static', 'Scalable'], correctAnswer: 1, explanation: 'S = Single Responsibility Principle — a class should have one reason to change.', difficulty: 'Medium' },
    ],
  },
  React: {
    name: 'React', icon: '⚛️', description: 'A JavaScript library for building user interfaces.',
    prerequisites: ['JavaScript', 'HTML', 'CSS'],
    topics: [
      { id: 'r1', title: 'React Basics', subtopics: ['JSX', 'Components', 'Props', 'State', 'Events'], difficulty: 'Easy', estimatedTime: '5 hrs' },
      { id: 'r2', title: 'Hooks', subtopics: ['useState', 'useEffect', 'useContext', 'useRef', 'useMemo', 'useCallback'], difficulty: 'Medium', estimatedTime: '8 hrs' },
      { id: 'r3', title: 'State Management', subtopics: ['Context API', 'Redux', 'Zustand', 'React Query'], difficulty: 'Hard', estimatedTime: '8 hrs' },
      { id: 'r4', title: 'Routing', subtopics: ['React Router', 'Nested Routes', 'Protected Routes', 'URL Parameters'], difficulty: 'Medium', estimatedTime: '4 hrs' },
      { id: 'r5', title: 'Advanced React', subtopics: ['Performance Optimization', 'Code Splitting', 'Error Boundaries', 'Custom Hooks', 'Portals'], difficulty: 'Hard', estimatedTime: '10 hrs' },
    ],
    videos: [
      { id: 'rv1', title: 'React Full Course', channel: 'freeCodeCamp', url: 'https://www.youtube.com/watch?v=bMknfKXIFA8', duration: '12h', language: 'English', difficulty: 'Beginner' },
      { id: 'rv2', title: 'React Tutorial for Beginners', channel: 'Programming with Mosh', url: 'https://www.youtube.com/watch?v=SqcY0GlETPk', duration: '1h', language: 'English', difficulty: 'Beginner' },
      { id: 'rv3', title: 'React in Hindi', channel: 'Code with Harry', url: 'https://www.youtube.com/watch?v=RGKi6LSPDLU', duration: '6h', language: 'Hindi', difficulty: 'Beginner' },
    ],
    notes: [{ id: 'rn1', title: 'React Hooks Cheat Sheet', content: '```jsx\nconst [state, setState] = useState(initial);\nuseEffect(() => { /* side effect */ return () => { /* cleanup */ }; }, [deps]);\nconst value = useContext(MyContext);\nconst ref = useRef(null);\nconst memoized = useMemo(() => compute(a, b), [a, b]);\n```', type: 'Cheat Sheet' }],
    questions: [
      { id: 'rq1', question: 'What is JSX?', options: ['JavaScript XML', 'Java Syntax Extension', 'JSON XML', 'JavaScript Extra'], correctAnswer: 0, explanation: 'JSX stands for JavaScript XML — it lets you write HTML in React.', difficulty: 'Easy' },
      { id: 'rq2', question: 'What does useEffect do?', options: ['Manages state', 'Handles side effects', 'Creates components', 'Handles routing'], correctAnswer: 1, explanation: 'useEffect handles side effects like API calls, subscriptions, etc.', difficulty: 'Easy' },
      { id: 'rq3', question: 'What is the virtual DOM?', options: ['A browser API', 'Lightweight copy of real DOM', 'A database', 'Server-side rendering'], correctAnswer: 1, explanation: 'Virtual DOM is a lightweight JavaScript representation of the real DOM.', difficulty: 'Medium' },
      { id: 'rq4', question: 'What are keys in React lists?', options: ['CSS properties', 'Unique identifiers for list items', 'Event handlers', 'State variables'], correctAnswer: 1, explanation: 'Keys help React identify which items changed, are added, or removed.', difficulty: 'Medium' },
    ],
    projects: [
      { id: 'rp1', title: 'Task Manager App', description: 'Full CRUD task management with React', difficulty: 'Beginner', techStack: ['React', 'CSS'], features: ['Add/edit/delete tasks', 'Filter by status', 'Local storage', 'Responsive'] },
      { id: 'rp2', title: 'E-Commerce Frontend', description: 'Shopping cart with product listing', difficulty: 'Intermediate', techStack: ['React', 'Context API', 'React Router'], features: ['Product catalog', 'Cart management', 'Checkout flow', 'Search & filter'] },
      { id: 'rp3', title: 'Social Media Dashboard', description: 'Full-stack social app with posts and comments', difficulty: 'Advanced', techStack: ['React', 'Node.js', 'MongoDB'], features: ['User auth', 'Post CRUD', 'Comments', 'Like system'] },
    ],
  },
  'Node.js': {
    name: 'Node.js', icon: '🟢', description: 'JavaScript runtime for server-side development.',
    prerequisites: ['JavaScript', 'HTML/CSS basics'],
    topics: [
      { id: 'nd1', title: 'Node.js Basics', subtopics: ['Installation', 'Modules', 'npm', 'File System', 'Path Module'], difficulty: 'Easy', estimatedTime: '4 hrs' },
      { id: 'nd2', title: 'Express.js', subtopics: ['Routing', 'Middleware', 'Request/Response', 'Error Handling'], difficulty: 'Medium', estimatedTime: '6 hrs' },
      { id: 'nd3', title: 'REST APIs', subtopics: ['CRUD operations', 'Authentication', 'Validation', 'Error Handling'], difficulty: 'Medium', estimatedTime: '8 hrs' },
      { id: 'nd4', title: 'Database Integration', subtopics: ['MongoDB with Mongoose', 'PostgreSQL', 'ORM/ODM', 'Migrations'], difficulty: 'Hard', estimatedTime: '8 hrs' },
      { id: 'nd5', title: 'Advanced Topics', subtopics: ['WebSockets', 'Streams', 'Clustering', 'Security best practices'], difficulty: 'Hard', estimatedTime: '6 hrs' },
    ],
    videos: [
      { id: 'ndv1', title: 'Node.js Full Course', channel: 'freeCodeCamp', url: 'https://www.youtube.com/watch?v=Oe421EPjeBE', duration: '8h', language: 'English', difficulty: 'Beginner' },
      { id: 'ndv2', title: 'Node.js Tutorial', channel: 'Programming with Mosh', url: 'https://www.youtube.com/watch?v=TlB_eWDSMt4', duration: '1h', language: 'English', difficulty: 'Beginner' },
    ],
    notes: [{ id: 'ndn1', title: 'Express.js Quick Start', content: '```javascript\nconst express = require("express");\nconst app = express();\napp.use(express.json());\napp.get("/api/items", (req, res) => res.json({ items: [] }));\napp.listen(3000, () => console.log("Server running"));\n```', type: 'Code Snippet' }],
    questions: [
      { id: 'ndq1', question: 'What is Node.js?', options: ['A browser', 'A JavaScript runtime', 'A database', 'A framework'], correctAnswer: 1, explanation: 'Node.js is a JavaScript runtime built on Chrome\'s V8 engine.', difficulty: 'Easy' },
      { id: 'ndq2', question: 'What is middleware in Express?', options: ['Database layer', 'Functions with access to req, res, next', 'Frontend code', 'A template engine'], correctAnswer: 1, explanation: 'Middleware functions have access to request, response, and next function.', difficulty: 'Medium' },
      { id: 'ndq3', question: 'What is npm?', options: ['Node Package Manager', 'New Programming Method', 'Network Protocol Module', 'Node Process Monitor'], correctAnswer: 0, explanation: 'npm = Node Package Manager, used to manage dependencies.', difficulty: 'Easy' },
      { id: 'ndq4', question: 'Which module handles file operations?', options: ['http', 'fs', 'path', 'url'], correctAnswer: 1, explanation: 'The fs (File System) module handles file operations in Node.js.', difficulty: 'Easy' },
    ],
    projects: [
      { id: 'ndp1', title: 'REST API with Express', description: 'Build a complete REST API', difficulty: 'Beginner', techStack: ['Node.js', 'Express', 'MongoDB'], features: ['CRUD endpoints', 'Validation', 'Error handling', 'Pagination'] },
      { id: 'ndp2', title: 'Real-time Chat Server', description: 'WebSocket-based chat application', difficulty: 'Intermediate', techStack: ['Node.js', 'Socket.io', 'Express'], features: ['Real-time messaging', 'Rooms', 'User presence', 'Message history'] },
    ],
  },
  MongoDB: {
    name: 'MongoDB', icon: '🍃', description: 'NoSQL document database for modern applications.',
    prerequisites: ['JavaScript', 'Basic database concepts'],
    topics: [
      { id: 'mg1', title: 'MongoDB Basics', subtopics: ['Installation', 'Documents', 'Collections', 'CRUD Operations'], difficulty: 'Easy', estimatedTime: '4 hrs' },
      { id: 'mg2', title: 'Querying', subtopics: ['Find', 'Filters', 'Projections', 'Sorting', 'Aggregation'], difficulty: 'Medium', estimatedTime: '6 hrs' },
      { id: 'mg3', title: 'Data Modeling', subtopics: ['Embedding', 'Referencing', 'Schema Design', 'Indexing'], difficulty: 'Hard', estimatedTime: '6 hrs' },
      { id: 'mg4', title: 'Mongoose ODM', subtopics: ['Schemas', 'Models', 'Validation', 'Middleware', 'Population'], difficulty: 'Medium', estimatedTime: '5 hrs' },
    ],
    videos: [
      { id: 'mgv1', title: 'MongoDB Full Course', channel: 'freeCodeCamp', url: 'https://www.youtube.com/watch?v=ExcRbA7fy_A', duration: '4h', language: 'English', difficulty: 'Beginner' },
      { id: 'mgv2', title: 'MongoDB in Hindi', channel: 'Apna College', url: 'https://www.youtube.com/watch?v=oSIv-E60NiU', duration: '3h', language: 'Hindi', difficulty: 'Beginner' },
    ],
    notes: [{ id: 'mgn1', title: 'MongoDB CRUD', content: '```javascript\n// Insert\ndb.users.insertOne({ name: "John", age: 25 });\n\n// Find\ndb.users.find({ age: { $gt: 20 } });\n\n// Update\ndb.users.updateOne({ name: "John" }, { $set: { age: 26 } });\n\n// Delete\ndb.users.deleteOne({ name: "John" });\n```', type: 'Cheat Sheet' }],
    questions: [
      { id: 'mgq1', question: 'MongoDB stores data in what format?', options: ['Tables', 'BSON/JSON documents', 'XML', 'CSV'], correctAnswer: 1, explanation: 'MongoDB stores data as BSON (Binary JSON) documents.', difficulty: 'Easy' },
      { id: 'mgq2', question: 'What is a collection in MongoDB?', options: ['A row', 'A group of documents', 'A column', 'An index'], correctAnswer: 1, explanation: 'A collection is a group of documents, similar to a table in SQL.', difficulty: 'Easy' },
      { id: 'mgq3', question: 'Which operator finds documents with value > 10?', options: ['$eq', '$gt', '$lt', '$in'], correctAnswer: 1, explanation: '$gt (greater than) finds documents where the field value is > 10.', difficulty: 'Easy' },
    ],
  },
  TypeScript: {
    name: 'TypeScript', icon: '🔷', description: 'Typed superset of JavaScript for large-scale applications.',
    prerequisites: ['JavaScript'],
    topics: [
      { id: 'ts1', title: 'TypeScript Basics', subtopics: ['Types', 'Interfaces', 'Type Aliases', 'Enums', 'Type Assertions'], difficulty: 'Easy', estimatedTime: '4 hrs' },
      { id: 'ts2', title: 'Advanced Types', subtopics: ['Generics', 'Union & Intersection', 'Utility Types', 'Mapped Types', 'Conditional Types'], difficulty: 'Hard', estimatedTime: '8 hrs' },
      { id: 'ts3', title: 'TypeScript with React', subtopics: ['Typing Props', 'Typing Hooks', 'Event Types', 'Generic Components'], difficulty: 'Medium', estimatedTime: '5 hrs' },
    ],
    videos: [
      { id: 'tsv1', title: 'TypeScript Full Course', channel: 'freeCodeCamp', url: 'https://www.youtube.com/watch?v=30LWjhZzg50', duration: '5h', language: 'English', difficulty: 'Beginner' },
      { id: 'tsv2', title: 'TypeScript Tutorial', channel: 'The Net Ninja', url: 'https://www.youtube.com/watch?v=2pZmKW9-I_k', duration: '3h', language: 'English', difficulty: 'Beginner' },
    ],
    notes: [{ id: 'tsn1', title: 'TypeScript Basics', content: '```typescript\nlet name: string = "John";\nlet age: number = 25;\ninterface User { name: string; age: number; }\ntype ID = string | number;\nfunction greet<T>(item: T): T { return item; }\n```', type: 'Cheat Sheet' }],
    questions: [
      { id: 'tsq1', question: 'What does TypeScript add to JavaScript?', options: ['Speed', 'Static types', 'Database support', 'UI components'], correctAnswer: 1, explanation: 'TypeScript adds static type checking to JavaScript.', difficulty: 'Easy' },
      { id: 'tsq2', question: 'What is an interface in TypeScript?', options: ['A function', 'A contract defining object shape', 'A class', 'A module'], correctAnswer: 1, explanation: 'An interface defines the shape/structure an object must follow.', difficulty: 'Easy' },
      { id: 'tsq3', question: 'What are generics?', options: ['Default types', 'Reusable type parameters', 'Global variables', 'Error types'], correctAnswer: 1, explanation: 'Generics allow writing reusable code that works with multiple types.', difficulty: 'Medium' },
    ],
  },
  Git: {
    name: 'Git & GitHub', icon: '🔀', description: 'Version control system and collaboration platform.',
    prerequisites: ['Basic command line'],
    topics: [
      { id: 'g1', title: 'Git Basics', subtopics: ['init, add, commit', 'status, log, diff', '.gitignore', 'Branching'], difficulty: 'Easy', estimatedTime: '3 hrs' },
      { id: 'g2', title: 'Branching & Merging', subtopics: ['Create/switch branches', 'Merge', 'Rebase', 'Resolve conflicts'], difficulty: 'Medium', estimatedTime: '4 hrs' },
      { id: 'g3', title: 'GitHub Collaboration', subtopics: ['Push/Pull', 'Pull Requests', 'Code Review', 'Issues', 'Actions'], difficulty: 'Medium', estimatedTime: '4 hrs' },
      { id: 'g4', title: 'Advanced Git', subtopics: ['Cherry-pick', 'Stash', 'Reset vs Revert', 'Submodules', 'Hooks'], difficulty: 'Hard', estimatedTime: '4 hrs' },
    ],
    videos: [
      { id: 'gv1', title: 'Git & GitHub Full Course', channel: 'freeCodeCamp', url: 'https://www.youtube.com/watch?v=RGOj5yH7evk', duration: '1h', language: 'English', difficulty: 'Beginner' },
      { id: 'gv2', title: 'Git Tutorial in Hindi', channel: 'Code with Harry', url: 'https://www.youtube.com/watch?v=gwWKnnCMQ5c', duration: '1h 30m', language: 'Hindi', difficulty: 'Beginner' },
      { id: 'gv3', title: 'Advanced Git Tutorial', channel: 'Traversy Media', url: 'https://www.youtube.com/watch?v=Uszj_k0DGsg', duration: '45m', language: 'English', difficulty: 'Intermediate' },
    ],
    notes: [
      { id: 'gn1', title: 'Git Commands Cheat Sheet', content: '```bash\ngit init          # Initialize repo\ngit add .         # Stage all files\ngit commit -m ""  # Commit\ngit branch name   # Create branch\ngit checkout name # Switch branch\ngit merge name    # Merge branch\ngit push origin   # Push to remote\ngit pull          # Pull changes\n```', type: 'Cheat Sheet' },
      { id: 'gn2', title: 'GitHub Profile Tips', content: '## GitHub Profile Setup\n\n1. **Username**: Choose professional (e.g., firstname-lastname)\n2. **Profile README**: Create a repo with your username\n3. **Pin best repositories** to showcase work\n4. **Write good READMEs**: Include description, setup, screenshots\n5. **Commit daily**: Keep contribution graph green\n6. **Use meaningful commit messages**: "Add user auth" not "update"\n7. **Star repos** you find useful\n8. **Follow developers** in your field', type: 'Notes' },
      { id: 'gn3', title: 'README Template', content: '```markdown\n# Project Name\n\n## Description\nBrief description of your project.\n\n## Tech Stack\n- React, Node.js, MongoDB\n\n## Installation\n```bash\ngit clone <url>\nnpm install\nnpm start\n```\n\n## Screenshots\n![Screenshot](link)\n\n## Features\n- Feature 1\n- Feature 2\n\n## Contributing\nPull requests welcome!\n\n## License\nMIT\n```', type: 'Code Snippet' },
    ],
    questions: [
      { id: 'gq1', question: 'What does git init do?', options: ['Clones a repo', 'Initializes a new repo', 'Creates a branch', 'Pushes code'], correctAnswer: 1, explanation: 'git init initializes a new Git repository in the current directory.', difficulty: 'Easy' },
      { id: 'gq2', question: 'What is a pull request?', options: ['Downloading code', 'A request to merge code changes', 'Deleting a branch', 'Creating an issue'], correctAnswer: 1, explanation: 'A pull request is a proposal to merge changes from one branch to another.', difficulty: 'Easy' },
      { id: 'gq3', question: 'What does git stash do?', options: ['Deletes changes', 'Temporarily saves changes', 'Creates a commit', 'Pushes to remote'], correctAnswer: 1, explanation: 'git stash temporarily saves uncommitted changes for later use.', difficulty: 'Medium' },
      { id: 'gq4', question: 'Difference between git merge and git rebase?', options: ['No difference', 'Merge creates a merge commit, rebase rewrites history', 'Rebase is faster', 'Merge deletes branches'], correctAnswer: 1, explanation: 'Merge preserves history with a merge commit; rebase replays commits linearly.', difficulty: 'Hard' },
    ],
    projects: [
      { id: 'gp1', title: 'Open Source Contribution', description: 'Find and contribute to open source projects', difficulty: 'Beginner', techStack: ['Git', 'GitHub'], features: ['Fork a repo', 'Fix a bug/add feature', 'Submit pull request', 'Handle review feedback'] },
    ],
  },
  LinkedIn: {
    name: 'LinkedIn Career Setup', icon: '💼', description: 'Build a professional LinkedIn profile to boost your career.',
    prerequisites: [],
    topics: [
      { id: 'li1', title: 'Profile Setup', subtopics: ['Professional photo', 'Headline optimization', 'About section', 'Contact info'], difficulty: 'Easy', estimatedTime: '2 hrs' },
      { id: 'li2', title: 'Experience & Education', subtopics: ['Adding education', 'Adding projects as experience', 'Skills endorsement', 'Certifications'], difficulty: 'Easy', estimatedTime: '2 hrs' },
      { id: 'li3', title: 'Content & Networking', subtopics: ['Writing technical posts', 'Engaging with content', 'Connection strategies', 'Joining groups'], difficulty: 'Medium', estimatedTime: '3 hrs' },
      { id: 'li4', title: 'Job Search', subtopics: ['Job alerts', 'Easy Apply tips', 'Recruiter outreach', 'Interview preparation'], difficulty: 'Medium', estimatedTime: '3 hrs' },
      { id: 'li5', title: 'Personal Branding', subtopics: ['Showcase projects', 'Build thought leadership', 'Get recommendations', 'Featured section'], difficulty: 'Medium', estimatedTime: '2 hrs' },
    ],
    videos: [
      { id: 'liv1', title: 'LinkedIn Profile Tips for Students', channel: 'Apna College', url: 'https://www.youtube.com/watch?v=SvYMDhJkO-w', duration: '20m', language: 'Hindi', difficulty: 'Beginner' },
      { id: 'liv2', title: 'LinkedIn Optimization Guide', channel: 'freeCodeCamp', url: 'https://www.youtube.com/watch?v=cGTR3aS4FGk', duration: '30m', language: 'English', difficulty: 'Beginner' },
    ],
    notes: [
      { id: 'lin1', title: 'LinkedIn Profile Checklist', content: '## LinkedIn Profile Checklist\n\n✅ Professional headshot (clear face, good lighting)\n✅ Headline: "BTech CSE | Web Developer | React & Node.js"\n✅ About: 3-4 paragraphs about skills, goals, achievements\n✅ Education with relevant coursework\n✅ 5+ skills added and endorsed\n✅ 2-3 projects with descriptions\n✅ Certifications displayed\n✅ Custom URL (linkedin.com/in/yourname)\n✅ Open to Work badge (if applicable)\n✅ 500+ connections goal', type: 'Notes' },
      { id: 'lin2', title: 'Post Ideas for Students', content: '## Technical Post Ideas\n\n1. "5 things I learned building my first React project"\n2. Share a coding challenge solution with explanation\n3. Document your learning journey\n4. Share useful resources/tools\n5. Write about a technical concept simply\n6. Share internship/job search experience\n7. Celebrate milestones (certifications, projects)\n8. Review a tech book or course', type: 'Notes' },
    ],
    questions: [
      { id: 'liq1', question: 'What should your LinkedIn headline include?', options: ['Just your name', 'Role + Skills + Value proposition', 'Your address', 'Phone number'], correctAnswer: 1, explanation: 'A good headline includes your role, key skills, and what value you bring.', difficulty: 'Easy' },
      { id: 'liq2', question: 'How many connections should you aim for?', options: ['50', '100', '500+', '10'], correctAnswer: 2, explanation: '500+ connections shows you are well-networked and active.', difficulty: 'Easy' },
      { id: 'liq3', question: 'What is the Featured section for?', options: ['Hiding posts', 'Showcasing best work', 'Privacy settings', 'Job applications'], correctAnswer: 1, explanation: 'Featured section lets you showcase your best posts, articles, and projects.', difficulty: 'Easy' },
    ],
  },
  GitHub: {
    name: 'GitHub Profile & Career', icon: '🐙', description: 'Master GitHub for collaboration and career growth.',
    prerequisites: ['Git basics'],
    topics: [
      { id: 'gh1', title: 'Account Setup', subtopics: ['Username selection', 'Profile photo & bio', 'Profile README repo', 'Pinned repositories'], difficulty: 'Easy', estimatedTime: '1 hr' },
      { id: 'gh2', title: 'Repository Best Practices', subtopics: ['Naming conventions', 'README writing', 'License selection', '.gitignore setup'], difficulty: 'Easy', estimatedTime: '2 hrs' },
      { id: 'gh3', title: 'Uploading Projects', subtopics: ['git push workflow', 'Branch management', 'Tags & releases', 'GitHub Pages'], difficulty: 'Medium', estimatedTime: '3 hrs' },
      { id: 'gh4', title: 'Contribution Graph', subtopics: ['Daily commits', 'Streak maintenance', 'Open source contributions', 'Profile visibility'], difficulty: 'Medium', estimatedTime: '2 hrs' },
      { id: 'gh5', title: 'GitHub Actions & CI/CD', subtopics: ['Workflow files', 'Automated testing', 'Deployment pipelines', 'Badges'], difficulty: 'Hard', estimatedTime: '4 hrs' },
      { id: 'gh6', title: 'Common Mistakes to Avoid', subtopics: ['Committing secrets', 'Poor commit messages', 'Large file uploads', 'Ignoring issues/PRs'], difficulty: 'Easy', estimatedTime: '1 hr' },
    ],
    videos: [
      { id: 'ghv1', title: 'GitHub for Beginners', channel: 'freeCodeCamp', url: 'https://www.youtube.com/watch?v=RGOj5yH7evk', duration: '1h', language: 'English', difficulty: 'Beginner' },
      { id: 'ghv2', title: 'GitHub Profile README', channel: 'Traversy Media', url: 'https://www.youtube.com/watch?v=ECuqb5Tv9qI', duration: '30m', language: 'English', difficulty: 'Beginner' },
      { id: 'ghv3', title: 'GitHub Actions Tutorial', channel: 'The Net Ninja', url: 'https://www.youtube.com/watch?v=R8_veQiYBjI', duration: '45m', language: 'English', difficulty: 'Intermediate' },
    ],
    notes: [
      { id: 'ghn1', title: 'GitHub Profile Setup Guide', content: '## Step-by-Step GitHub Setup\n\n1. **Choose a professional username** (e.g., john-doe-dev)\n2. **Add profile photo** - clear, professional\n3. **Write bio** - "BTech CSE Student | Full Stack Developer"\n4. **Create profile README repo** (same name as username)\n5. **Pin 4-6 best repos** to your profile\n6. **Add topics/tags** to all repos\n7. **Enable GitHub Pages** for project demos\n8. **Set up SSH keys** for secure access', type: 'Notes' },
      { id: 'ghn2', title: 'Commit Message Best Practices', content: '## Commit Messages\n\n### Format\n```\ntype(scope): description\n\n[optional body]\n```\n\n### Types\n- **feat**: New feature\n- **fix**: Bug fix\n- **docs**: Documentation\n- **style**: Formatting\n- **refactor**: Code restructuring\n- **test**: Adding tests\n\n### Examples\n```\nfeat(auth): add Google OAuth login\nfix(cart): resolve quantity update bug\ndocs(readme): add installation steps\n```', type: 'Code Snippet' },
    ],
    questions: [
      { id: 'ghq1', question: 'What is a GitHub profile README?', options: ['A configuration file', 'A special repo that displays on your profile', 'A license file', 'A CI/CD config'], correctAnswer: 1, explanation: 'Creating a repo with your username shows a README on your profile page.', difficulty: 'Easy' },
      { id: 'ghq2', question: 'What should you never commit to GitHub?', options: ['Source code', 'README files', 'API keys and passwords', 'Images'], correctAnswer: 2, explanation: 'Never commit secrets, API keys, or passwords — use .env files and .gitignore.', difficulty: 'Easy' },
      { id: 'ghq3', question: 'What is GitHub Pages?', options: ['A wiki', 'Free static site hosting', 'A code editor', 'A database'], correctAnswer: 1, explanation: 'GitHub Pages hosts static websites directly from a GitHub repository for free.', difficulty: 'Easy' },
      { id: 'ghq4', question: 'What is a good commit message format?', options: ['Random text', 'type(scope): description', 'Just the date', 'File names only'], correctAnswer: 1, explanation: 'Conventional commits format: type(scope): description (e.g., feat(auth): add login).', difficulty: 'Medium' },
    ],
  },
};

// Fallback for any language not explicitly defined
export const getLanguageContent = (name: string): LanguageContent => {
  return languageData[name] || {
    name,
    icon: '📚',
    description: `Learn ${name} from beginner to advanced.`,
    prerequisites: [],
    topics: [
      { id: `${name}-1`, title: `Introduction to ${name}`, subtopics: ['Getting Started', 'Setup', 'Basics'], difficulty: 'Easy' as const, estimatedTime: '3 hrs' },
      { id: `${name}-2`, title: `${name} Core Concepts`, subtopics: ['Fundamentals', 'Key Features', 'Practice'], difficulty: 'Medium' as const, estimatedTime: '6 hrs' },
      { id: `${name}-3`, title: `Advanced ${name}`, subtopics: ['Projects', 'Best Practices', 'Industry Use'], difficulty: 'Hard' as const, estimatedTime: '8 hrs' },
    ],
    videos: [],
    notes: [],
    questions: [],
    codingProblems: [],
  };
};
