import { GameData } from '@/components/LearnByPlay';

const cGames: GameData[] = [
  {
    type: 'concept-match',
    title: 'C Concepts Match',
    items: [
      { concept: 'int', definition: 'Stores whole numbers' },
      { concept: 'float', definition: 'Stores decimal numbers' },
      { concept: 'char', definition: 'Stores a single character' },
      { concept: 'void', definition: 'Represents no value' },
      { concept: 'pointer', definition: 'Stores memory address' },
    ],
  },
  {
    type: 'order-logic',
    title: 'C Program Execution Order',
    items: [{ steps: ['Write source code (.c)', 'Preprocessor expands macros', 'Compiler creates object code', 'Linker links libraries', 'Executable runs'], hint: 'Think about the compilation pipeline.' }],
  },
  {
    type: 'spot-bug',
    title: 'Spot the Bug in C',
    items: [
      { code: '#include <stdio.h>\nint main() {\n  int x = 10;\n  printf("%d", x)\n  return 0;\n}', bugLine: 3, explanation: 'Missing semicolon after printf statement.', fixed: 'printf("%d", x);' },
      { code: '#include <stdio.h>\nint main() {\n  int arr[5] = {1,2,3,4,5};\n  printf("%d", arr[5]);\n  return 0;\n}', bugLine: 3, explanation: 'Array index out of bounds. arr[5] accesses the 6th element but array has only 5 elements (0-4).', fixed: 'printf("%d", arr[4]);' },
    ],
  },
  {
    type: 'true-false',
    title: 'C True/False Blitz',
    items: [
      { statement: 'In C, arrays start at index 1.', answer: false, explanation: 'Arrays in C are 0-indexed, starting at index 0.' },
      { statement: 'A pointer stores the memory address of a variable.', answer: true, explanation: 'Pointers hold memory addresses, allowing indirect access to values.' },
      { statement: 'The sizeof(char) is always 1 byte in C.', answer: true, explanation: 'The C standard guarantees sizeof(char) == 1.' },
      { statement: 'You can return multiple values from a C function directly.', answer: false, explanation: 'C functions can only return one value. Use pointers or structs for multiple values.' },
      { statement: 'malloc() initializes memory to zero.', answer: false, explanation: 'malloc() allocates uninitialized memory. Use calloc() for zero-initialized memory.' },
    ],
  },
  {
    type: 'interview-sim',
    title: 'C Interview Practice',
    items: [
      { question: 'What is the difference between malloc and calloc?', sampleAnswer: 'malloc allocates a single block of uninitialized memory. calloc allocates multiple blocks and initializes them to zero. calloc takes two arguments (count and size) while malloc takes one (total size).', tips: ['Mention initialization difference', 'Mention parameter differences', 'Mention when to use each'] },
      { question: 'What are dangling pointers?', sampleAnswer: 'A dangling pointer points to a memory location that has been freed or deallocated. Dereferencing it causes undefined behavior. To prevent this, set pointers to NULL after freeing.', tips: ['Define the concept clearly', 'Explain the danger', 'Provide prevention strategy'] },
    ],
  },
  {
    type: 'real-life',
    title: 'C Real-Life Scenarios',
    items: [
      { scenario: 'You\'re building an embedded system for a washing machine. Memory is extremely limited (2KB RAM).', question: 'Which data type would you use to store the current wash cycle step (0-7)?', options: ['int (4 bytes)', 'unsigned char (1 byte)', 'float (4 bytes)', 'long (8 bytes)'], correctIdx: 1, explanation: 'unsigned char uses only 1 byte and can store 0-255, perfect for limited memory and small range values.' },
    ],
  },
];

const pythonGames: GameData[] = [
  {
    type: 'concept-match',
    title: 'Python Concepts Match',
    items: [
      { concept: 'list', definition: 'Ordered, mutable collection' },
      { concept: 'tuple', definition: 'Ordered, immutable collection' },
      { concept: 'dict', definition: 'Key-value pair collection' },
      { concept: 'set', definition: 'Unordered collection of unique elements' },
      { concept: 'lambda', definition: 'Anonymous one-line function' },
    ],
  },
  {
    type: 'spot-bug',
    title: 'Spot the Bug in Python',
    items: [
      { code: 'def greet(name):\n  message = "Hello, " + name\n  return message\n\nresult = greet("World")\nprint(Result)', bugLine: 5, explanation: 'Python is case-sensitive. "Result" should be "result" (lowercase r).', fixed: 'print(result)' },
      { code: 'numbers = [1, 2, 3, 4, 5]\nfor i in range(len(numbers)):\n  if numbers[i] % 2 == 0:\n    numbers.remove(numbers[i])\nprint(numbers)', bugLine: 3, explanation: 'Modifying a list while iterating over it by index causes skipped elements. Use list comprehension instead.', fixed: 'numbers = [n for n in numbers if n % 2 != 0]' },
    ],
  },
  {
    type: 'true-false',
    title: 'Python True/False Blitz',
    items: [
      { statement: 'Python lists and tuples are the same thing.', answer: false, explanation: 'Lists are mutable (can be changed), tuples are immutable (cannot be changed after creation).' },
      { statement: 'Indentation is mandatory in Python.', answer: true, explanation: 'Python uses indentation to define code blocks, unlike braces in C/Java.' },
      { statement: 'Python supports multiple inheritance.', answer: true, explanation: 'Python allows a class to inherit from multiple parent classes.' },
      { statement: 'Strings in Python are mutable.', answer: false, explanation: 'Strings are immutable in Python. Any modification creates a new string object.' },
      { statement: 'The "is" operator checks value equality.', answer: false, explanation: '"is" checks identity (same object in memory). Use "==" for value equality.' },
    ],
  },
  {
    type: 'order-logic',
    title: 'Python Exception Handling Order',
    items: [{ steps: ['try block executes', 'Exception occurs', 'Matching except block runs', 'else block skipped', 'finally block always runs'], hint: 'Think about try-except-else-finally flow.' }],
  },
  {
    type: 'interview-sim',
    title: 'Python Interview Practice',
    items: [
      { question: 'What is the difference between a list and a tuple in Python?', sampleAnswer: 'Lists are mutable (can add/remove/modify elements), defined with []. Tuples are immutable (cannot be changed after creation), defined with (). Tuples are faster and can be used as dictionary keys.', tips: ['Mention mutability', 'Mention syntax difference', 'Mention performance'] },
      { question: 'What are Python decorators?', sampleAnswer: 'Decorators are functions that modify the behavior of another function without changing its code. They use the @decorator syntax and are commonly used for logging, authentication, and caching.', tips: ['Give a simple definition', 'Show practical use cases', 'Mention the @ syntax'] },
    ],
  },
  {
    type: 'real-life',
    title: 'Python Real-Life Scenarios',
    items: [
      { scenario: 'You need to store configuration settings that should never change during program execution (like API endpoints, version numbers).', question: 'Which data structure should you use?', options: ['List', 'Dictionary', 'Tuple', 'Set'], correctIdx: 2, explanation: 'Tuples are immutable, making them perfect for storing constant configuration that shouldn\'t be accidentally modified.' },
    ],
  },
];

const javaGames: GameData[] = [
  {
    type: 'concept-match',
    title: 'Java OOP Concepts',
    items: [
      { concept: 'Encapsulation', definition: 'Bundling data with methods that operate on it' },
      { concept: 'Inheritance', definition: 'Deriving new classes from existing ones' },
      { concept: 'Polymorphism', definition: 'Same method behaving differently in different classes' },
      { concept: 'Abstraction', definition: 'Hiding complex implementation details' },
      { concept: 'Interface', definition: 'A contract that classes must implement' },
    ],
  },
  {
    type: 'spot-bug',
    title: 'Spot the Bug in Java',
    items: [
      { code: 'public class Main {\n  public static void main(String[] args) {\n    String s1 = "Hello";\n    String s2 = "Hello";\n    if (s1 == s2)\n      System.out.println("Equal");\n  }\n}', bugLine: 4, explanation: 'While this may work due to string pooling, using == compares references, not values. Always use .equals() for string comparison.', fixed: 'if (s1.equals(s2))' },
      { code: 'public class Main {\n  public static void main(String[] args) {\n    int[] arr = new int[5];\n    for (int i = 0; i <= 5; i++) {\n      arr[i] = i * 2;\n    }\n  }\n}', bugLine: 3, explanation: 'ArrayIndexOutOfBoundsException: loop goes to i=5, but array indices are 0-4. Use i < 5 instead of i <= 5.', fixed: 'for (int i = 0; i < 5; i++) {' },
    ],
  },
  {
    type: 'true-false',
    title: 'Java True/False Blitz',
    items: [
      { statement: 'Java supports multiple class inheritance.', answer: false, explanation: 'Java only supports single class inheritance. Use interfaces for multiple inheritance behavior.' },
      { statement: 'All Java objects inherit from the Object class.', answer: true, explanation: 'Every class in Java implicitly extends java.lang.Object.' },
      { statement: 'Java is a purely object-oriented language.', answer: false, explanation: 'Java has primitive types (int, char, etc.) which are not objects, so it\'s not purely OOP.' },
      { statement: 'The finally block always executes in try-catch-finally.', answer: true, explanation: 'The finally block runs regardless of whether an exception was thrown or caught (except System.exit()).' },
      { statement: 'String objects in Java are mutable.', answer: false, explanation: 'String objects are immutable. Use StringBuilder or StringBuffer for mutable strings.' },
    ],
  },
  {
    type: 'interview-sim',
    title: 'Java Interview Practice',
    items: [
      { question: 'What is the difference between Abstract Class and Interface?', sampleAnswer: 'Abstract classes can have both abstract and concrete methods, constructors, and state. Interfaces (pre-Java 8) only have abstract methods. Since Java 8, interfaces can have default methods. A class can implement multiple interfaces but extend only one abstract class.', tips: ['Mention Java 8+ default methods', 'Compare inheritance rules', 'Give use case examples'] },
      { question: 'Explain the concept of Garbage Collection in Java.', sampleAnswer: 'Garbage Collection automatically manages memory by reclaiming objects that are no longer referenced. The JVM\'s GC runs periodically and frees heap memory. Developers can suggest GC via System.gc() but cannot force it.', tips: ['Explain automatic memory management', 'Mention the heap', 'Note that GC timing is non-deterministic'] },
    ],
  },
  {
    type: 'real-life',
    title: 'Java Real-Life Scenarios',
    items: [
      { scenario: 'You\'re building a banking application. Multiple threads might try to withdraw from the same account simultaneously.', question: 'What Java concept should you use to prevent race conditions?', options: ['Abstract class', 'synchronized keyword', 'static method', 'final variable'], correctIdx: 1, explanation: 'The synchronized keyword ensures only one thread can access a method/block at a time, preventing race conditions in concurrent banking operations.' },
    ],
  },
  {
    type: 'order-logic',
    title: 'Java Object Lifecycle',
    items: [{ steps: ['Class is loaded by ClassLoader', 'Memory allocated on heap', 'Constructor initializes object', 'Object is used in program', 'Object becomes unreachable', 'Garbage Collector reclaims memory'], hint: 'Think about an object from birth to death.' }],
  },
];

const defaultGames: GameData[] = [
  {
    type: 'true-false',
    title: 'Quick Knowledge Check',
    items: [
      { statement: 'An algorithm is a step-by-step procedure to solve a problem.', answer: true, explanation: 'An algorithm is a finite set of well-defined instructions for solving a problem.' },
      { statement: 'A variable can only store numbers.', answer: false, explanation: 'Variables can store many types of data including text, boolean values, and complex objects.' },
      { statement: 'Debugging means finding and fixing errors in code.', answer: true, explanation: 'Debugging is the process of identifying and removing bugs (errors) from software.' },
    ],
  },
  {
    type: 'concept-match',
    title: 'Programming Basics Match',
    items: [
      { concept: 'Variable', definition: 'Named storage for data' },
      { concept: 'Loop', definition: 'Repeats code multiple times' },
      { concept: 'Function', definition: 'Reusable block of code' },
      { concept: 'Array', definition: 'Collection of similar items' },
    ],
  },
];

const gameRegistry: Record<string, GameData[]> = {
  C: cGames,
  Python: pythonGames,
  Java: javaGames,
};

export function getGamesForLanguage(name: string): GameData[] {
  return gameRegistry[name] || defaultGames;
}
