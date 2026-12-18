import type { SubjectData } from '../types/exam';

export const dsaData: SubjectData = {
  "id": "dsa",
  "mcqs": [
    {
      "id": "dsa-mcq-1",
      "number": 1,
      "topic": "DSA All Units",
      "question": "Which of the following is a primitive data type?",
      "options": [
        {
          "label": "A",
          "text": "Array"
        },
        {
          "label": "B",
          "text": "int"
        },
        {
          "label": "C",
          "text": "Linked list"
        },
        {
          "label": "D",
          "text": "Tree"
        }
      ],
      "correctIndex": 1,
      "explanation": "int is a built-in primitive type storing whole numbers; Array, Structure, and Class are non-primitive/derived types."
    },
    {
      "id": "dsa-mcq-2",
      "number": 2,
      "topic": "DSA All Units",
      "question": "Which of the following is a non-linear data structure?",
      "options": [
        {
          "label": "A",
          "text": "Stack"
        },
        {
          "label": "B",
          "text": "Queue"
        },
        {
          "label": "C",
          "text": "Tree"
        },
        {
          "label": "D",
          "text": "Array"
        }
      ],
      "correctIndex": 2,
      "explanation": "A Tree arranges data hierarchically (parent-child), unlike linear structures such as Array, Stack, or Queue."
    },
    {
      "id": "dsa-mcq-3",
      "number": 3,
      "topic": "DSA All Units",
      "question": "Binary search works only on a \\_\\_\\_\\_\\_\\_\\_\\_ list.",
      "options": [
        {
          "label": "A",
          "text": "sorted"
        },
        {
          "label": "B",
          "text": "unsorted"
        },
        {
          "label": "C",
          "text": "empty"
        },
        {
          "label": "D",
          "text": "linked"
        }
      ],
      "correctIndex": 0,
      "explanation": "Binary search repeatedly splits the search range in half by comparing with the middle element, which only works on sorted data."
    },
    {
      "id": "dsa-mcq-4",
      "number": 4,
      "topic": "DSA All Units",
      "question": "A function that calls itself is called:",
      "options": [
        {
          "label": "A",
          "text": "Looping"
        },
        {
          "label": "B",
          "text": "Recursion"
        },
        {
          "label": "C",
          "text": "Hashing"
        },
        {
          "label": "D",
          "text": "Sorting"
        }
      ],
      "correctIndex": 1,
      "explanation": "Recursion occurs when a function calls itself directly or indirectly until a base condition is met."
    },
    {
      "id": "dsa-mcq-5",
      "number": 5,
      "topic": "DSA All Units",
      "question": "Which of the following is a linear data structure?",
      "options": [
        {
          "label": "A",
          "text": "Array"
        },
        {
          "label": "B",
          "text": "Tree"
        },
        {
          "label": "C",
          "text": "Graph"
        },
        {
          "label": "D",
          "text": "Binary Search Tree"
        }
      ],
      "correctIndex": 0,
      "explanation": "An Array stores elements sequentially in a single linear order, whereas Tree and Graph are non-linear."
    },
    {
      "id": "dsa-mcq-6",
      "number": 6,
      "topic": "DSA All Units",
      "question": "The index of the first element of an array in C++ is:",
      "options": [
        {
          "label": "A",
          "text": "1"
        },
        {
          "label": "B",
          "text": "2"
        },
        {
          "label": "C",
          "text": "−1"
        },
        {
          "label": "D",
          "text": "0"
        }
      ],
      "correctIndex": 3,
      "explanation": "In C++ (zero-based indexing), the first element of an array is at index 0."
    },
    {
      "id": "dsa-mcq-7",
      "number": 7,
      "topic": "DSA All Units",
      "question": "A variable that stores the address of another variable is called:",
      "options": [
        {
          "label": "A",
          "text": "Pointer"
        },
        {
          "label": "B",
          "text": "Array"
        },
        {
          "label": "C",
          "text": "Structure"
        },
        {
          "label": "D",
          "text": "String"
        }
      ],
      "correctIndex": 0,
      "explanation": "A Pointer variable stores the memory address of another variable (using & and *)."
    },
    {
      "id": "dsa-mcq-8",
      "number": 8,
      "topic": "DSA All Units",
      "question": "Total number of moves in Tower of Hanoi for 3 disks is:",
      "options": [
        {
          "label": "A",
          "text": "3"
        },
        {
          "label": "B",
          "text": "5"
        },
        {
          "label": "C",
          "text": "9"
        },
        {
          "label": "D",
          "text": "7"
        }
      ],
      "correctIndex": 3,
      "explanation": "Minimum moves for n disks = 2ⁿ − 1. For 3 disks: 2³ − 1 = 7 moves."
    },
    {
      "id": "dsa-mcq-9",
      "number": 9,
      "topic": "DSA All Units",
      "question": "Joining two strings into one is called:",
      "options": [
        {
          "label": "A",
          "text": "Comparison"
        },
        {
          "label": "B",
          "text": "Concatenation"
        },
        {
          "label": "C",
          "text": "Substring"
        },
        {
          "label": "D",
          "text": "Length"
        }
      ],
      "correctIndex": 1,
      "explanation": "Concatenation joins two strings end-to-end into one string (e.g., 'Hi ' + 'All' = 'Hi All')."
    },
    {
      "id": "dsa-mcq-10",
      "number": 10,
      "topic": "DSA All Units",
      "question": "Time complexity of binary search is:",
      "options": [
        {
          "label": "A",
          "text": "O(n)"
        },
        {
          "label": "B",
          "text": "O(n²)"
        },
        {
          "label": "C",
          "text": "O(log n)"
        },
        {
          "label": "D",
          "text": "O(1)"
        }
      ],
      "correctIndex": 2,
      "explanation": "Each step halves the remaining search space, giving O(log n) worst-case time complexity."
    },
    {
      "id": "dsa-mcq-11",
      "number": 11,
      "topic": "DSA All Units",
      "question": "A structure (record) can store:",
      "options": [
        {
          "label": "A",
          "text": "Only integers"
        },
        {
          "label": "B",
          "text": "Only characters"
        },
        {
          "label": "C",
          "text": "Only same type data"
        },
        {
          "label": "D",
          "text": "Data of different types"
        }
      ],
      "correctIndex": 3,
      "explanation": "A struct (record) groups variables of different data types (e.g., int roll, string name, float marks) together."
    },
    {
      "id": "dsa-mcq-12",
      "number": 12,
      "topic": "DSA All Units",
      "question": "Which of the following is a non-primitive data type?",
      "options": [
        {
          "label": "A",
          "text": "char"
        },
        {
          "label": "B",
          "text": "float"
        },
        {
          "label": "C",
          "text": "int"
        },
        {
          "label": "D",
          "text": "Array"
        }
      ],
      "correctIndex": 3,
      "explanation": "Array is a derived/non-primitive data structure; int, float, and char are primitive."
    },
    {
      "id": "dsa-mcq-13",
      "number": 13,
      "topic": "DSA All Units",
      "question": "Stack follows which principle?",
      "options": [
        {
          "label": "A",
          "text": "FIFO"
        },
        {
          "label": "B",
          "text": "LIFO"
        },
        {
          "label": "C",
          "text": "Random"
        },
        {
          "label": "D",
          "text": "Sorted"
        }
      ],
      "correctIndex": 1,
      "explanation": "Stack follows LIFO (Last In, First Out) — the last item pushed is popped first."
    },
    {
      "id": "dsa-mcq-14",
      "number": 14,
      "topic": "DSA All Units",
      "question": "Queue follows which principle?",
      "options": [
        {
          "label": "A",
          "text": "LIFO"
        },
        {
          "label": "B",
          "text": "FILO"
        },
        {
          "label": "C",
          "text": "FIFO"
        },
        {
          "label": "D",
          "text": "Random"
        }
      ],
      "correctIndex": 2,
      "explanation": "Queue follows FIFO (First In, First Out) — items leave in the exact order they arrive."
    },
    {
      "id": "dsa-mcq-15",
      "number": 15,
      "topic": "DSA All Units",
      "question": "Inserting an element into a stack is called:",
      "options": [
        {
          "label": "A",
          "text": "POP"
        },
        {
          "label": "B",
          "text": "PUSH"
        },
        {
          "label": "C",
          "text": "Delete"
        },
        {
          "label": "D",
          "text": "Traverse"
        }
      ],
      "correctIndex": 1,
      "explanation": "PUSH inserts a new element onto the top of a stack."
    },
    {
      "id": "dsa-mcq-16",
      "number": 16,
      "topic": "DSA All Units",
      "question": "In a singly linked list, each node has:",
      "options": [
        {
          "label": "A",
          "text": "Only data"
        },
        {
          "label": "B",
          "text": "Data and next address"
        },
        {
          "label": "C",
          "text": "Only address"
        },
        {
          "label": "D",
          "text": "Data and previous address"
        }
      ],
      "correctIndex": 1,
      "explanation": "Each node in a singly linked list holds its data value plus a next pointer to the following node."
    },
    {
      "id": "dsa-mcq-17",
      "number": 17,
      "topic": "DSA All Units",
      "question": "In a doubly linked list, each node has:",
      "options": [
        {
          "label": "A",
          "text": "Data only"
        },
        {
          "label": "B",
          "text": "Data and next"
        },
        {
          "label": "C",
          "text": "Prev, data and next"
        },
        {
          "label": "D",
          "text": "Prev only"
        }
      ],
      "correctIndex": 2,
      "explanation": "Each node in a doubly linked list stores prev pointer, data, and next pointer for two-way traversal."
    },
    {
      "id": "dsa-mcq-18",
      "number": 18,
      "topic": "DSA All Units",
      "question": "Removing an element from a stack is called:",
      "options": [
        {
          "label": "A",
          "text": "POP"
        },
        {
          "label": "B",
          "text": "PUSH"
        },
        {
          "label": "C",
          "text": "Insert"
        },
        {
          "label": "D",
          "text": "Enqueue"
        }
      ],
      "correctIndex": 0,
      "explanation": "POP removes and returns the top element of a stack."
    },
    {
      "id": "dsa-mcq-19",
      "number": 19,
      "topic": "DSA All Units",
      "question": "Stack Overflow happens when:",
      "options": [
        {
          "label": "A",
          "text": "Stack is empty"
        },
        {
          "label": "B",
          "text": "We POP an element"
        },
        {
          "label": "C",
          "text": "Stack is full and we PUSH"
        },
        {
          "label": "D",
          "text": "top = −1"
        }
      ],
      "correctIndex": 2,
      "explanation": "Stack Overflow happens when trying to PUSH onto a stack that has already reached maximum capacity."
    },
    {
      "id": "dsa-mcq-20",
      "number": 20,
      "topic": "DSA All Units",
      "question": "Which data structure is used to convert infix to postfix?",
      "options": [
        {
          "label": "A",
          "text": "Queue"
        },
        {
          "label": "B",
          "text": "Tree"
        },
        {
          "label": "C",
          "text": "Graph"
        },
        {
          "label": "D",
          "text": "Stack"
        }
      ],
      "correctIndex": 3,
      "explanation": "A Stack holds operators by precedence while converting infix expressions to postfix."
    },
    {
      "id": "dsa-mcq-21",
      "number": 21,
      "topic": "DSA All Units",
      "question": "Postfix form of A + B is:",
      "options": [
        {
          "label": "A",
          "text": "+ A B"
        },
        {
          "label": "B",
          "text": "A + B"
        },
        {
          "label": "C",
          "text": "A B +"
        },
        {
          "label": "D",
          "text": "B A +"
        }
      ],
      "correctIndex": 2,
      "explanation": "In postfix, the operator comes after its two operands: A + B becomes A B +."
    },
    {
      "id": "dsa-mcq-22",
      "number": 22,
      "topic": "DSA All Units",
      "question": "In a queue, deletion is done from:",
      "options": [
        {
          "label": "A",
          "text": "Front"
        },
        {
          "label": "B",
          "text": "Rear"
        },
        {
          "label": "C",
          "text": "Middle"
        },
        {
          "label": "D",
          "text": "Top"
        }
      ],
      "correctIndex": 0,
      "explanation": "In a Queue, insertion (enqueue) happens at the Rear and deletion (dequeue) happens at the Front."
    },
    {
      "id": "dsa-mcq-23",
      "number": 23,
      "topic": "DSA All Units",
      "question": "The last node of a singly linked list points to:",
      "options": [
        {
          "label": "A",
          "text": "head"
        },
        {
          "label": "B",
          "text": "First node"
        },
        {
          "label": "C",
          "text": "Itself"
        },
        {
          "label": "D",
          "text": "NULL"
        }
      ],
      "correctIndex": 3,
      "explanation": "The last node of a singly linked list has no next node, so its next pointer is NULL."
    },
    {
      "id": "dsa-mcq-24",
      "number": 24,
      "topic": "DSA All Units",
      "question": "Which data structure follows the FIFO principle?",
      "options": [
        {
          "label": "A",
          "text": "Stack"
        },
        {
          "label": "B",
          "text": "Queue"
        },
        {
          "label": "C",
          "text": "Tree"
        },
        {
          "label": "D",
          "text": "Graph"
        }
      ],
      "correctIndex": 1,
      "explanation": "Queue follows First In, First Out (FIFO), like a ticket counter line."
    },
    {
      "id": "dsa-mcq-25",
      "number": 25,
      "topic": "DSA All Units",
      "question": "In a BST, values smaller than the root go to the:",
      "options": [
        {
          "label": "A",
          "text": "Left subtree"
        },
        {
          "label": "B",
          "text": "Right subtree"
        },
        {
          "label": "C",
          "text": "Root"
        },
        {
          "label": "D",
          "text": "Leaf"
        }
      ],
      "correctIndex": 0,
      "explanation": "In a Binary Search Tree (BST), keys smaller than a node go to its left subtree and larger keys go to the right."
    },
    {
      "id": "dsa-mcq-26",
      "number": 26,
      "topic": "DSA All Units",
      "question": "Left – Root – Right is which traversal?",
      "options": [
        {
          "label": "A",
          "text": "Preorder"
        },
        {
          "label": "B",
          "text": "Postorder"
        },
        {
          "label": "C",
          "text": "Inorder"
        },
        {
          "label": "D",
          "text": "Level order"
        }
      ],
      "correctIndex": 2,
      "explanation": "Inorder traversal visits Left subtree → Root → Right subtree (L-N-R)."
    },
    {
      "id": "dsa-mcq-27",
      "number": 27,
      "topic": "DSA All Units",
      "question": "Root – Left – Right is which traversal?",
      "options": [
        {
          "label": "A",
          "text": "Inorder"
        },
        {
          "label": "B",
          "text": "Preorder"
        },
        {
          "label": "C",
          "text": "Postorder"
        },
        {
          "label": "D",
          "text": "Level order"
        }
      ],
      "correctIndex": 1,
      "explanation": "Preorder traversal visits Root → Left subtree → Right subtree (N-L-R)."
    },
    {
      "id": "dsa-mcq-28",
      "number": 28,
      "topic": "DSA All Units",
      "question": "Which data structure is used in BFS?",
      "options": [
        {
          "label": "A",
          "text": "Stack"
        },
        {
          "label": "B",
          "text": "Queue"
        },
        {
          "label": "C",
          "text": "Tree"
        },
        {
          "label": "D",
          "text": "Array"
        }
      ],
      "correctIndex": 1,
      "explanation": "Breadth-First Search (BFS) explores nodes level by level using a Queue."
    },
    {
      "id": "dsa-mcq-29",
      "number": 29,
      "topic": "DSA All Units",
      "question": "The first (top) node of a tree is called:",
      "options": [
        {
          "label": "A",
          "text": "Leaf"
        },
        {
          "label": "B",
          "text": "Root"
        },
        {
          "label": "C",
          "text": "Child"
        },
        {
          "label": "D",
          "text": "Edge"
        }
      ],
      "correctIndex": 1,
      "explanation": "The topmost starting node of a tree (with no parent) is the Root node."
    },
    {
      "id": "dsa-mcq-30",
      "number": 30,
      "topic": "DSA All Units",
      "question": "A node which has no child is called:",
      "options": [
        {
          "label": "A",
          "text": "Leaf node"
        },
        {
          "label": "B",
          "text": "Root node"
        },
        {
          "label": "C",
          "text": "Parent node"
        },
        {
          "label": "D",
          "text": "Middle node"
        }
      ],
      "correctIndex": 0,
      "explanation": "A Leaf node (external node) has zero children."
    },
    {
      "id": "dsa-mcq-31",
      "number": 31,
      "topic": "DSA All Units",
      "question": "In a binary tree, each node can have at most:",
      "options": [
        {
          "label": "A",
          "text": "1 child"
        },
        {
          "label": "B",
          "text": "3 children"
        },
        {
          "label": "C",
          "text": "2 children"
        },
        {
          "label": "D",
          "text": "Any number of children"
        }
      ],
      "correctIndex": 2,
      "explanation": "In a binary tree, every node can have at most 2 children (left and right)."
    },
    {
      "id": "dsa-mcq-32",
      "number": 32,
      "topic": "DSA All Units",
      "question": "Left – Right – Root is which traversal?",
      "options": [
        {
          "label": "A",
          "text": "Inorder"
        },
        {
          "label": "B",
          "text": "Preorder"
        },
        {
          "label": "C",
          "text": "Postorder"
        },
        {
          "label": "D",
          "text": "Level order"
        }
      ],
      "correctIndex": 2,
      "explanation": "Postorder traversal visits Left subtree → Right subtree → Root (L-R-N)."
    },
    {
      "id": "dsa-mcq-33",
      "number": 33,
      "topic": "DSA All Units",
      "question": "Inorder traversal of a BST gives values in:",
      "options": [
        {
          "label": "A",
          "text": "Random order"
        },
        {
          "label": "B",
          "text": "Reverse order"
        },
        {
          "label": "C",
          "text": "Level order"
        },
        {
          "label": "D",
          "text": "Sorted order"
        }
      ],
      "correctIndex": 3,
      "explanation": "Because Left < Root < Right in a BST, Inorder (Left-Root-Right) always outputs values in ascending sorted order."
    },
    {
      "id": "dsa-mcq-34",
      "number": 34,
      "topic": "DSA All Units",
      "question": "A line joining two vertices of a graph is called:",
      "options": [
        {
          "label": "A",
          "text": "Node"
        },
        {
          "label": "B",
          "text": "Edge"
        },
        {
          "label": "C",
          "text": "Path"
        },
        {
          "label": "D",
          "text": "Degree"
        }
      ],
      "correctIndex": 1,
      "explanation": "An Edge is the line/link connecting two vertices (nodes) in a graph."
    },
    {
      "id": "dsa-mcq-35",
      "number": 35,
      "topic": "DSA All Units",
      "question": "Number of edges connected to a vertex is called its:",
      "options": [
        {
          "label": "A",
          "text": "Degree"
        },
        {
          "label": "B",
          "text": "Path"
        },
        {
          "label": "C",
          "text": "Cycle"
        },
        {
          "label": "D",
          "text": "Level"
        }
      ],
      "correctIndex": 0,
      "explanation": "The Degree of a vertex is the count of edges connected to it."
    },
    {
      "id": "dsa-mcq-36",
      "number": 36,
      "topic": "DSA All Units",
      "question": "Which data structure is used in DFS?",
      "options": [
        {
          "label": "A",
          "text": "Queue"
        },
        {
          "label": "B",
          "text": "Stack"
        },
        {
          "label": "C",
          "text": "Array"
        },
        {
          "label": "D",
          "text": "Hash table"
        }
      ],
      "correctIndex": 1,
      "explanation": "Depth-First Search (DFS) explores deep along branches before backtracking using a Stack (or call stack)."
    },
    {
      "id": "dsa-mcq-37",
      "number": 37,
      "topic": "DSA All Units",
      "question": "Converting a key into a table index using a function is called:",
      "options": [
        {
          "label": "A",
          "text": "Sorting"
        },
        {
          "label": "B",
          "text": "Hashing"
        },
        {
          "label": "C",
          "text": "Searching"
        },
        {
          "label": "D",
          "text": "Merging"
        }
      ],
      "correctIndex": 1,
      "explanation": "Hashing maps a key to an array index using a mathematical hash function."
    },
    {
      "id": "dsa-mcq-38",
      "number": 38,
      "topic": "DSA All Units",
      "question": "When two keys get the same hash index, it is called:",
      "options": [
        {
          "label": "A",
          "text": "Overflow"
        },
        {
          "label": "B",
          "text": "Underflow"
        },
        {
          "label": "C",
          "text": "Collision"
        },
        {
          "label": "D",
          "text": "Traversal"
        }
      ],
      "correctIndex": 2,
      "explanation": "A Collision occurs when two distinct keys hash to the exact same slot index."
    },
    {
      "id": "dsa-mcq-39",
      "number": 39,
      "topic": "DSA All Units",
      "question": "Which is a collision resolution technique?",
      "options": [
        {
          "label": "A",
          "text": "Binary search"
        },
        {
          "label": "B",
          "text": "Linear probing"
        },
        {
          "label": "C",
          "text": "Inorder"
        },
        {
          "label": "D",
          "text": "Merge sort"
        }
      ],
      "correctIndex": 1,
      "explanation": "Linear probing resolves collisions by checking the next available slot sequentially: (index + i) % size."
    },
    {
      "id": "dsa-mcq-40",
      "number": 40,
      "topic": "DSA All Units",
      "question": "A collection of related fields is called a:",
      "options": [
        {
          "label": "A",
          "text": "File"
        },
        {
          "label": "B",
          "text": "Record"
        },
        {
          "label": "C",
          "text": "Index"
        },
        {
          "label": "D",
          "text": "Key"
        }
      ],
      "correctIndex": 1,
      "explanation": "A Record is a collection of related fields representing one entity (e.g., one student row)."
    },
    {
      "id": "dsa-mcq-41",
      "number": 41,
      "topic": "DSA All Units",
      "question": "Which is a common hash function?",
      "options": [
        {
          "label": "A",
          "text": "key × 2"
        },
        {
          "label": "B",
          "text": "key + 1"
        },
        {
          "label": "C",
          "text": "key % table size"
        },
        {
          "label": "D",
          "text": "key − 1"
        }
      ],
      "correctIndex": 2,
      "explanation": "The division method h(key) = key % table_size is the most common basic hash function."
    },
    {
      "id": "dsa-mcq-42",
      "number": 42,
      "topic": "DSA All Units",
      "question": "In chaining, keys with the same index are stored in a:",
      "options": [
        {
          "label": "A",
          "text": "Stack"
        },
        {
          "label": "B",
          "text": "Queue"
        },
        {
          "label": "C",
          "text": "Tree"
        },
        {
          "label": "D",
          "text": "Linked list"
        }
      ],
      "correctIndex": 3,
      "explanation": "Separate chaining stores all colliding keys at a bucket index inside a linked list."
    },
    {
      "id": "dsa-mcq-43",
      "number": 43,
      "topic": "DSA All Units",
      "question": "A single piece of data like Roll No is called a:",
      "options": [
        {
          "label": "A",
          "text": "File"
        },
        {
          "label": "B",
          "text": "Record"
        },
        {
          "label": "C",
          "text": "Field"
        },
        {
          "label": "D",
          "text": "Index"
        }
      ],
      "correctIndex": 2,
      "explanation": "A Field is a single atomic data attribute inside a record (like Roll No or Name)."
    },
    {
      "id": "dsa-mcq-44",
      "number": 44,
      "topic": "DSA All Units",
      "question": "In which file organization are records stored one after another?",
      "options": [
        {
          "label": "A",
          "text": "Sequential"
        },
        {
          "label": "B",
          "text": "Indexed"
        },
        {
          "label": "C",
          "text": "Relative"
        },
        {
          "label": "D",
          "text": "Random"
        }
      ],
      "correctIndex": 0,
      "explanation": "Sequential file organization stores records one after another in order."
    },
    {
      "id": "dsa-mcq-45",
      "number": 45,
      "topic": "DSA All Units",
      "question": "Which sorting uses the divide and conquer method?",
      "options": [
        {
          "label": "A",
          "text": "Insertion sort"
        },
        {
          "label": "B",
          "text": "Selection sort"
        },
        {
          "label": "C",
          "text": "Merge sort"
        },
        {
          "label": "D",
          "text": "Radix sort"
        }
      ],
      "correctIndex": 2,
      "explanation": "Merge sort divides the array into halves, recursively sorts them, and merges them (Divide & Conquer)."
    },
    {
      "id": "dsa-mcq-46",
      "number": 46,
      "topic": "DSA All Units",
      "question": "Which sorting sorts numbers digit by digit?",
      "options": [
        {
          "label": "A",
          "text": "Radix sort"
        },
        {
          "label": "B",
          "text": "Quick sort"
        },
        {
          "label": "C",
          "text": "Selection sort"
        },
        {
          "label": "D",
          "text": "Merge sort"
        }
      ],
      "correctIndex": 0,
      "explanation": "Radix sort sorts integers digit-by-digit from least significant to most significant digit."
    },
    {
      "id": "dsa-mcq-47",
      "number": 47,
      "topic": "DSA All Units",
      "question": "Linear search checks the elements:",
      "options": [
        {
          "label": "A",
          "text": "Only the middle"
        },
        {
          "label": "B",
          "text": "One by one from the start"
        },
        {
          "label": "C",
          "text": "Only the last"
        },
        {
          "label": "D",
          "text": "Randomly"
        }
      ],
      "correctIndex": 1,
      "explanation": "Linear search checks each element sequentially from index 0 until the target is found or the array ends."
    },
    {
      "id": "dsa-mcq-48",
      "number": 48,
      "topic": "DSA All Units",
      "question": "Which sorting finds the smallest element and swaps it to the front?",
      "options": [
        {
          "label": "A",
          "text": "Insertion sort"
        },
        {
          "label": "B",
          "text": "Selection sort"
        },
        {
          "label": "C",
          "text": "Merge sort"
        },
        {
          "label": "D",
          "text": "Radix sort"
        }
      ],
      "correctIndex": 1,
      "explanation": "Selection sort repeatedly finds the minimum element from the unsorted part and swaps it to the front."
    },
    {
      "id": "dsa-mcq-49",
      "number": 49,
      "topic": "DSA All Units",
      "question": "Which sorting works like arranging playing cards in hand?",
      "options": [
        {
          "label": "A",
          "text": "Merge sort"
        },
        {
          "label": "B",
          "text": "Radix sort"
        },
        {
          "label": "C",
          "text": "Quick sort"
        },
        {
          "label": "D",
          "text": "Insertion sort"
        }
      ],
      "correctIndex": 3,
      "explanation": "Insertion sort inserts each new element into its proper position in the already-sorted left portion, like sorting playing cards."
    },
    {
      "id": "dsa-mcq-50",
      "number": 50,
      "topic": "DSA All Units",
      "question": "In quick sort, the element used to divide the list is called:",
      "options": [
        {
          "label": "A",
          "text": "Key"
        },
        {
          "label": "B",
          "text": "Index"
        },
        {
          "label": "C",
          "text": "Pivot"
        },
        {
          "label": "D",
          "text": "Root"
        }
      ],
      "correctIndex": 2,
      "explanation": "Quick sort picks a Pivot element and partitions smaller elements to its left and larger elements to its right."
    }
  ],
  "threeMarks": [
    {
      "id": "dsa-3m-1",
      "number": 1,
      "marks": 3,
      "topic": "Unit 1: Introduction to Data Structures",
      "question": "Define data structure. Write the difference between linear and non-linear data structures with examples.",
      "answer": "**Data Structure:**\n\n- A data structure is a way to store and arrange data in memory so that we can use it easily and quickly.\n- Example: Array, Stack, Queue, Linked List, Tree, Graph.\n\n**Difference between Linear and Non-linear Data Structure:**\n\n| Linear Data Structure | Non-linear Data Structure |\n|---|---|\n| Data is stored one after another in a line. | Data is stored in a hierarchy or network form. |\n| Each element has one previous and one next element. | One element can be connected to many elements. |\n| Easy to use and implement. | Harder to use and implement. |\n| Relationship | Sequential (one level after another). | Hierarchical (parent-child) or network (graph). |\n| Example: Array, Stack, Queue, Linked List. | Example: Tree, Graph. |"
    },
    {
      "id": "dsa-3m-2",
      "number": 2,
      "marks": 3,
      "topic": "Unit 1: Introduction to Data Structures",
      "question": "What is a data type? Differentiate between primitive and non-primitive data types.",
      "answer": "**Data Type:**\n\n- A data type tells what kind of value a variable can store. Example: int stores whole numbers.\n\n**Difference:**\n\n| Primitive Data Type | Non-primitive Data Type |\n|---|---|\n| Basic data types given by the language. | Made by using primitive data types. |\n| Stores only one value. | Can store many values. |\n| Size is fixed. | Size can be fixed or can change. |\n| Example: int, float, char, double. | Example: Array, Structure, Stack, Linked List. |"
    },
    {
      "id": "dsa-3m-3",
      "number": 3,
      "marks": 3,
      "topic": "Unit 1: Introduction to Data Structures",
      "question": "What is a string? Explain any three string operations with examples.",
      "answer": "**String:**\n\n- A string is a group of characters. Example: \"Hello\".\n- In C++, a string ends with a special character '\\0' (null character).\n\n**String Operations:**\n\n1. Concatenation: Joining two strings into one. Example: \"Hello\" + \"World\" = \"HelloWorld\".\n2. Comparison: Checking whether two strings are same or not. Example: \"abc\" and \"abc\" are equal.\n3. Substring: Taking a small part of a string. Example: substring of \"Computer\" from position 0, length 4 = \"Comp\".\n4. Length: Counting the number of characters. Example: length of \"India\" = 5."
    },
    {
      "id": "dsa-3m-4",
      "number": 4,
      "marks": 3,
      "topic": "Unit 1: Introduction to Data Structures",
      "question": "What is a pointer? What is a record? Explain with examples.",
      "answer": "**Pointer:**\n\n- A pointer is a variable that stores the address of another variable.\n- Example: int a = 10;  int \\*p = &a;  Here p stores the address of a.\n\n![pointer](/images/dsa/pointer.png)\n\n**Record:**\n\n- A record is a group of related data items of different types. In C++, a record is made using a structure.\n\n```cpp\nstruct Student {\n    int roll;\n    char name[20];\n    float marks;\n};\n```\n\n- Here roll, name and marks together make one record of a student."
    },
    {
      "id": "dsa-3m-5",
      "number": 5,
      "marks": 3,
      "topic": "Unit 1: Introduction to Data Structures",
      "question": "What is performance analysis of an algorithm? Explain time complexity and space complexity.",
      "answer": "- Performance analysis means checking how good an algorithm is.\n- We check how much time and how much memory the algorithm needs.\n\n**Time Complexity:**\n\n- It is the amount of time an algorithm takes to run.\n- Example: Linear search takes O(n) time. Binary search takes O(log n) time.\n\n**Space Complexity:**\n\n- It is the amount of memory an algorithm needs to run.\n- Example: An array of n elements needs O(n) space."
    },
    {
      "id": "dsa-3m-6",
      "number": 6,
      "marks": 3,
      "topic": "Unit 2: Linked List, Stack and Queue",
      "question": "What is a stack? Explain PUSH and POP operations with algorithm.",
      "answer": "**Stack:**\n\n- A stack is a linear data structure that follows LIFO (Last In First Out).\n- Insertion and deletion are done from one end only, called TOP.\n- Example: A pile of plates. The last plate kept is taken first.\n\n![stack](/images/dsa/stack.png)\n\n**PUSH (Insert):**\n\n1. If top == MAX − 1, print \"Stack Overflow\" and stop.\n2. Else top = top + 1.\n3. stack[top] = item.\n\n**POP (Delete):**\n\n1. If top == −1, print \"Stack Underflow\" and stop.\n2. Else item = stack[top].\n3. top = top − 1."
    },
    {
      "id": "dsa-3m-7",
      "number": 7,
      "marks": 3,
      "topic": "Unit 2: Linked List, Stack and Queue",
      "question": "Differentiate between stack and queue.",
      "answer": "| Stack | Queue |\n|---|---|\n| Follows LIFO (Last In First Out). | Follows FIFO (First In First Out). |\n| Insertion and deletion at one end (TOP). | Insertion at REAR and deletion at FRONT. |\n| Insert is called PUSH, delete is called POP. | Insert is called Enqueue, delete is called Dequeue. |\n| Uses one pointer: top. | Uses two pointers: front and rear. |\n| Example: Pile of plates. | Example: Line at a ticket counter. |"
    },
    {
      "id": "dsa-3m-8",
      "number": 8,
      "marks": 3,
      "topic": "Unit 2: Linked List, Stack and Queue",
      "question": "Convert the infix expression A + B \\* C into postfix form using a stack.",
      "answer": "- Rule: \\* and / have higher priority than + and −.\n- Operands (A, B, C) go directly to output. Operators go into the stack.\n\n| Symbol | Stack | Postfix (Output) |\n|---|---|---|\n| A |   | A |\n| + | + | A |\n| B | + | A B |\n| \\* | + \\* | A B |\n| C | + \\* | A B C |\n| End |   | A B C \\* + |\n\n- Answer: Postfix = A B C \\* +\n- Example 2: (A + B) \\* C  →  Postfix = A B + C \\*"
    },
    {
      "id": "dsa-3m-9",
      "number": 9,
      "marks": 3,
      "topic": "Unit 2: Linked List, Stack and Queue",
      "question": "Evaluate the postfix expression 2 3 4 \\* + using a stack.",
      "answer": "- Rule: Push numbers. When an operator comes, pop two numbers, solve, and push the result.\n\n| Symbol | Action | Stack |\n|---|---|---|\n| 2 | Push 2 | 2 |\n| 3 | Push 3 | 2 3 |\n| 4 | Push 4 | 2 3 4 |\n| \\* | Pop 4 and 3, 3 \\* 4 = 12, push 12 | 2 12 |\n| + | Pop 12 and 2, 2 + 12 = 14, push 14 | 14 |\n\n- Answer = 14"
    },
    {
      "id": "dsa-3m-10",
      "number": 10,
      "marks": 3,
      "topic": "Unit 2: Linked List, Stack and Queue",
      "question": "What is a queue? Explain insert and delete operations on a simple queue.",
      "answer": "**Queue:**\n\n- A queue is a linear data structure that follows FIFO (First In First Out).\n- Insertion is done at REAR and deletion is done at FRONT.\n- Example: People standing in a line at a ticket counter.\n\n![queue](/images/dsa/queue.png)\n\n**Insert (Enqueue):**\n\n1. If rear == MAX − 1, print \"Queue Overflow\" and stop.\n2. If front == −1, set front = 0.\n3. rear = rear + 1.\n4. queue[rear] = item.\n\n**Delete (Dequeue):**\n\n1. If front == −1 or front > rear, print \"Queue Underflow\" and stop.\n2. item = queue[front].\n3. front = front + 1."
    },
    {
      "id": "dsa-3m-11",
      "number": 11,
      "marks": 3,
      "topic": "Unit 2: Linked List, Stack and Queue",
      "question": "Differentiate between array and linked list.",
      "answer": "| Array | Linked List |\n|---|---|\n| Elements are stored side by side in memory. | Nodes are stored anywhere in memory. |\n| Size is fixed. | Size can increase or decrease. |\n| Elements are accessed directly using index. | Nodes are accessed one by one from head. |\n| Insertion and deletion are slow. | Insertion and deletion are easy. |\n| No extra memory for pointers. | Extra memory is needed for pointers. |"
    },
    {
      "id": "dsa-3m-12",
      "number": 12,
      "marks": 3,
      "topic": "Unit 3: Trees and Graphs",
      "question": "Define: (i) Tree (ii) Binary tree (iii) Root node (iv) Leaf node",
      "answer": "![treeterms](/images/dsa/treeterms.png)\n\n1. Tree: A tree is a non-linear data structure in which data is stored in a parent–child (hierarchy) form.\n2. Binary tree: A tree in which each node has at most 2 children (left child and right child).\n3. Root node: The first (top) node of the tree. It has no parent. In the figure, A is the root.\n4. Leaf node: A node which has no child. In the figure, D, E and F are leaf nodes."
    },
    {
      "id": "dsa-3m-13",
      "number": 13,
      "marks": 3,
      "topic": "Unit 3: Trees and Graphs",
      "question": "What is a Binary Search Tree (BST)? Construct a BST by inserting 50, 30, 70, 20, 40, 60.",
      "answer": "**Binary Search Tree:**\n\n- A BST is a binary tree in which:\n- Values smaller than the root are stored in the left subtree.\n- Values greater than the root are stored in the right subtree.\n\n**Construction:**\n\n1. 50 is the first value, so it becomes the root.\n2. 30 < 50, so 30 goes to the left of 50.\n3. 70 > 50, so 70 goes to the right of 50.\n4. 20 < 50 and 20 < 30, so 20 goes to the left of 30.\n5. 40 < 50 and 40 > 30, so 40 goes to the right of 30.\n6. 60 > 50 and 60 < 70, so 60 goes to the left of 70.\n\n![bst1](/images/dsa/bst1.png)"
    },
    {
      "id": "dsa-3m-14",
      "number": 14,
      "marks": 3,
      "topic": "Unit 3: Trees and Graphs",
      "question": "Differentiate between BFS and DFS.",
      "answer": "| BFS | DFS |\n|---|---|\n| Breadth First Search. | Depth First Search. |\n| Visits level by level. | Goes deep first, then comes back. |\n| Uses a Queue. | Uses a Stack. |\n| Finds the shortest path (fewest edges). | Does not always find the shortest path. |\n| Example order for the graph: A B C D E. | Example order for the graph: A B D C E. |"
    },
    {
      "id": "dsa-3m-15",
      "number": 15,
      "marks": 3,
      "topic": "Unit 4: Hashing and File Structures",
      "question": "What is hashing? Explain hash table and hash function with an example.",
      "answer": "**Hashing:**\n\n- Hashing is a method to store and find data quickly using a key.\n\n**Hash Table:**\n\n- A hash table is a table (array) where data is stored at an index.\n\n**Hash Function:**\n\n- A hash function converts a key into an index of the hash table.\n- Common hash function: h(key) = key % table size.\n\n**Example: Table size = 10, keys = 23, 45, 12, 37**\n\n| Key | h(key) = key % 10 | Index |\n|---|---|---|\n| 23 | 23 % 10 | 3 |\n| 45 | 45 % 10 | 5 |\n| 12 | 12 % 10 | 2 |\n| 37 | 37 % 10 | 7 |\n\n| Index | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |\n|---|---|---|---|---|---|---|---|---|---|---|\n| Value |   |   | 12 | 23 |   | 45 |   | 37 |   |   |"
    },
    {
      "id": "dsa-3m-16",
      "number": 16,
      "marks": 3,
      "topic": "Unit 4: Hashing and File Structures",
      "question": "Define field, record and file with a suitable example.",
      "answer": "1. Field: A single piece of data. Example: Roll No, Name, Marks.\n2. Record: A group of related fields. Example: (101, Amit, 85) is one student record.\n3. File: A collection of related records. Example: Student file with all student records.\n\n| Roll No | Name | Marks |\n|---|---|---|\n| 101 | Amit | 85 |\n| 102 | Neha | 90 |\n| 103 | Ravi | 78 |\n\n- Here, each column is a field, each row is a record, and the full table is a file."
    },
    {
      "id": "dsa-3m-17",
      "number": 17,
      "marks": 3,
      "topic": "Unit 4: Hashing and File Structures",
      "question": "What is multi-key file organization? What are file access methods?",
      "answer": "**Multi-key File Organization:**\n\n- A file can be searched using more than one key.\n- Example: A student file can be searched by Roll No and also by Name.\n- For this, more than one index is made.\n\n**File Access Methods:**\n\n1. Sequential access: Records are read one by one from the start.\n2. Direct (random) access: We go directly to any record using its address or key.\n3. Indexed access: First check the index, then go to the record."
    },
    {
      "id": "dsa-3m-18",
      "number": 18,
      "marks": 3,
      "topic": "Unit 5: Sorting and Searching Techniques",
      "question": "Explain radix sort with an example.",
      "answer": "- Radix sort sorts numbers digit by digit.\n- First sort by the ones digit, then by the tens digit, then by the hundreds digit, and so on.\n\n**Example: 23, 45, 12, 31, 54**\n\n| Pass | Sorted by | List after pass |\n|---|---|---|\n| 1 | Ones digit (3, 5, 2, 1, 4) | 31, 12, 23, 54, 45 |\n| 2 | Tens digit (3, 1, 2, 5, 4) | 12, 23, 31, 45, 54 |\n\n- Sorted list: 12, 23, 31, 45, 54"
    },
    {
      "id": "dsa-3m-19",
      "number": 19,
      "marks": 3,
      "topic": "Unit 5: Sorting and Searching Techniques",
      "question": "Differentiate between linear search and binary search.",
      "answer": "| Linear Search | Binary Search |\n|---|---|\n| Checks elements one by one. | Checks the middle element and cuts the list in half. |\n| List can be sorted or unsorted. | List must be sorted. |\n| Slow for big lists. | Fast for big lists. |\n| Time complexity: O(n). | Time complexity: O(log n). |"
    }
  ],
  "sixMarks": [
    {
      "id": "dsa-6m-1",
      "number": 1,
      "marks": 6,
      "topic": "Unit 1: Introduction to Data Structures",
      "question": "What is an array? Explain a linear (one-dimensional) array and its representation in memory with an example.",
      "answer": "**Array:**\n\n- An array is a collection of elements of the same data type.\n- All elements are stored in continuous (side by side) memory locations.\n- Each element is accessed using an index number. Index starts from 0.\n\n**Linear Array:**\n\n- A linear array has only one row of elements, so it is also called a one-dimensional array.\n- Declaration: int a[5];  This array can store 5 integers.\n\n**Representation in Memory:**\n\n- Suppose the array starts at address 1000 and each int takes 4 bytes.\n\n![array](/images/dsa/array.png)\n\n- Address of any element:  Address of a[i] = Base address + (i × size of one element)\n- Example: Address of a[3] = 1000 + (3 × 4) = 1012."
    },
    {
      "id": "dsa-6m-2",
      "number": 2,
      "marks": 6,
      "topic": "Unit 1: Introduction to Data Structures",
      "question": "Explain linear search and binary search. Search 30 in the list 10, 20, 30, 40, 50 using binary search.",
      "answer": "**Linear Search:**\n\n- In linear search, we check each element one by one from the start.\n- If the element is found, we stop. Otherwise we go to the next element.\n- The list can be sorted or unsorted.\n\n**Algorithm (Linear Search):**\n\n1. Start from the first element (i = 0).\n2. If a[i] == key, print \"Found\" and stop.\n3. Else increase i by 1.\n4. Repeat till the end of the array.\n5. If not found, print \"Not Found\".\n\n**Binary Search:**\n\n- Binary search works only on a sorted list.\n- It checks the middle element and cuts the list into half every time.\n\n**Algorithm (Binary Search):**\n\n1. Set low = 0 and high = n − 1.\n2. Find mid = (low + high) / 2.\n3. If a[mid] == key, element is found. Stop.\n4. If key < a[mid], set high = mid − 1.\n5. If key > a[mid], set low = mid + 1.\n6. Repeat steps 2 to 5 while low <= high.\n\n**Example: Search 30 in 10, 20, 30, 40, 50**\n\n| Index | 0 | 1 | 2 | 3 | 4 |\n|---|---|---|---|---|---|\n| Value | 10 | 20 | 30 | 40 | 50 |\n\n| Step | low | high | mid | a[mid] | Result |\n|---|---|---|---|---|---|\n| 1 | 0 | 4 | 2 | 30 | 30 == 30, Found |\n\n- So, 30 is found at index 2 (position 3)."
    },
    {
      "id": "dsa-6m-3",
      "number": 3,
      "marks": 6,
      "topic": "Unit 1: Introduction to Data Structures",
      "question": "Write a C++ program to search an element in an array using linear search.",
      "answer": "```cpp\n#include <iostream>\nusing namespace std;\n\nint main() {\n    int a[50], n, key, i, found = 0;\n\n    cout << \"Enter number of elements (0-50): \";\n    if (!(cin >> n) || n < 0 || n > 50) {\n        cout << \"Invalid array size\";\n        return 1;\n    }\n\n    cout << \"Enter elements: \";\n    for (i = 0; i < n; i++)\n        cin >> a[i];\n\n    cout << \"Enter element to search: \";\n    cin >> key;\n\n    for (i = 0; i < n; i++) {\n        if (a[i] == key) {\n            cout << \"Element found at position \" << i + 1;\n            found = 1;\n            break;\n        }\n    }\n\n    if (found == 0)\n        cout << \"Element not found\";\n\n    return 0;\n}\n```\n\n**Output:**\n\n```text\nEnter number of elements: 5\nEnter elements: 10 20 30 40 50\nEnter element to search: 40\nElement found at position 4\n```"
    },
    {
      "id": "dsa-6m-4",
      "number": 4,
      "marks": 6,
      "topic": "Unit 1: Introduction to Data Structures",
      "question": "What is recursion? Write a C++ program to find the factorial of a number using recursion.",
      "answer": "**Recursion:**\n\n- When a function calls itself, it is called recursion.\n- Every recursive function must have a stopping condition (base condition). Otherwise it will run forever.\n- Example: factorial, Tower of Hanoi.\n\n**How factorial works:**\n\n- fact(4) = 4 × fact(3) = 4 × 3 × fact(2) = 4 × 3 × 2 × fact(1) = 4 × 3 × 2 × 1 = 24\n\n**Program:**\n\n```cpp\n#include <iostream>\nusing namespace std;\n\nint fact(int n) {\n    if (n == 0 || n == 1)      // base condition\n        return 1;\n    return n * fact(n - 1);    // function calls itself\n}\n\nint main() {\n    int n;\n    cout << \"Enter a number: \";\n    cin >> n;\n    cout << \"Factorial = \" << fact(n);\n    return 0;\n}\n```\n\n**Output:**\n\n```text\nEnter a number: 5\nFactorial = 120\n```"
    },
    {
      "id": "dsa-6m-5",
      "number": 5,
      "marks": 6,
      "topic": "Unit 1: Introduction to Data Structures",
      "question": "Explain the Tower of Hanoi problem. Show the steps for 3 disks.",
      "answer": "**Tower of Hanoi:**\n\n- It is a puzzle with 3 rods (A, B, C) and some disks of different sizes.\n- All disks are on rod A. Biggest disk is at the bottom.\n- We have to move all disks from rod A to rod C using rod B.\n\n**Rules:**\n\n1. Only one disk can be moved at a time.\n2. Only the top disk can be moved.\n3. A bigger disk cannot be placed on a smaller disk.\n\n![hanoi](/images/dsa/hanoi.png)\n\n**Steps for 3 disks (A = Source, B = Auxiliary, C = Destination):**\n\n| Move | Disk | From | To |\n|---|---|---|---|\n| 1 | Disk 1 | A | C |\n| 2 | Disk 2 | A | B |\n| 3 | Disk 1 | C | B |\n| 4 | Disk 3 | A | C |\n| 5 | Disk 1 | B | A |\n| 6 | Disk 2 | B | C |\n| 7 | Disk 1 | A | C |\n\n- Total moves = 2ⁿ − 1 = 2³ − 1 = 7.\n- Tower of Hanoi is solved using recursion."
    },
    {
      "id": "dsa-6m-6",
      "number": 6,
      "marks": 6,
      "topic": "Unit 2: Linked List, Stack and Queue",
      "question": "Write a C++ program to implement a stack using an array with PUSH, POP and DISPLAY operations.",
      "answer": "```cpp\n#include <iostream>\nusing namespace std;\n#define MAX 5\n\nint stack[MAX], top = -1;\n\nvoid push(int x) {\n    if (top == MAX - 1)\n        cout << \"Stack Overflow\" << endl;\n    else {\n        top++;\n        stack[top] = x;\n        cout << x << \" pushed\" << endl;\n    }\n}\n\nvoid pop() {\n    if (top == -1)\n        cout << \"Stack Underflow\" << endl;\n    else {\n        cout << stack[top] << \" popped\" << endl;\n        top--;\n    }\n}\n\nvoid display() {\n    if (top == -1)\n        cout << \"Stack is empty\" << endl;\n    else {\n        cout << \"Stack: \";\n        for (int i = top; i >= 0; i--)\n            cout << stack[i] << \" \";\n        cout << endl;\n    }\n}\n\nint main() {\n    int choice, x;\n    while (1) {\n        cout << \"1.Push 2.Pop 3.Display 4.Exit\" << endl;\n        cout << \"Enter choice: \";\n        cin >> choice;\n        switch (choice) {\n            case 1: cout << \"Enter value: \";\n                    cin >> x;\n                    push(x);\n                    break;\n            case 2: pop(); break;\n            case 3: display(); break;\n            case 4: return 0;\n            default: cout << \"Invalid choice\" << endl;\n        }\n    }\n}\n```"
    },
    {
      "id": "dsa-6m-7",
      "number": 7,
      "marks": 6,
      "topic": "Unit 2: Linked List, Stack and Queue",
      "question": "What is a stack? Explain any three applications of stack.",
      "answer": "**Stack:**\n\n- A stack is a linear data structure that follows LIFO (Last In First Out).\n- PUSH adds an element at the top. POP removes an element from the top.\n\n**Applications of Stack:**\n\n1. Expression conversion: Infix to postfix and infix to prefix conversion is done using a stack.\n2. Expression evaluation: Postfix expressions are solved using a stack.\n3. Function calls and recursion: The computer stores function calls in a stack.\n4. Undo operation: In editors, the last action is undone first.\n5. Reversing a string: Push all characters, then pop them to get the reverse."
    },
    {
      "id": "dsa-6m-8",
      "number": 8,
      "marks": 6,
      "topic": "Unit 2: Linked List, Stack and Queue",
      "question": "What is a linked list? Explain singly linked list and doubly linked list with diagrams. Write applications of linked list.",
      "answer": "**Linked List:**\n\n- A linked list is a linear data structure made of nodes.\n- Nodes are not stored side by side in memory. Each node is connected to the next node using a pointer.\n- The first node is pointed by head. The last node points to NULL.\n\n**1. Singly Linked List:**\n\n- Each node has two parts: data and next.\n- next stores the address of the next node.\n- We can move only in forward direction.\n\n![sll](/images/dsa/sll.png)\n\n**2. Doubly Linked List:**\n\n- Each node has three parts: prev, data and next.\n- prev stores the address of the previous node. next stores the address of the next node.\n- We can move in both forward and backward direction.\n\n![dll](/images/dsa/dll.png)\n\n**Applications of Linked List:**\n\n1. To make stack and queue.\n2. To store a list whose size changes (dynamic memory).\n3. Image viewer and music playlist (next and previous).\n4. To represent graphs (adjacency list)."
    },
    {
      "id": "dsa-6m-9",
      "number": 9,
      "marks": 6,
      "topic": "Unit 2: Linked List, Stack and Queue",
      "question": "Write a C++ program to create a singly linked list and display its elements.",
      "answer": "```cpp\n#include <iostream>\nusing namespace std;\n\nstruct Node {\n    int data;\n    Node *next;\n};\n\nint main() {\n    Node *head = NULL, *temp = NULL, *newNode;\n    int n, i;\n\n    cout << \"Enter number of nodes: \";\n    cin >> n;\n\n    for (i = 0; i < n; i++) {\n        newNode = new Node;\n        cout << \"Enter data: \";\n        cin >> newNode->data;\n        newNode->next = NULL;\n\n        if (head == NULL)\n            head = newNode;        // first node\n        else\n            temp->next = newNode;  // link to last node\n        temp = newNode;\n    }\n\n    cout << \"Linked List: \";\n    temp = head;\n    while (temp != NULL) {\n        cout << temp->data << \" -> \";\n        temp = temp->next;\n    }\n    cout << \"NULL\";\n    return 0;\n}\n```\n\n**Output:**\n\n```text\nEnter number of nodes: 3\nEnter data: 10   Enter data: 20   Enter data: 30\nLinked List: 10 -> 20 -> 30 -> NULL\n```"
    },
    {
      "id": "dsa-6m-10",
      "number": 10,
      "marks": 6,
      "topic": "Unit 2: Linked List, Stack and Queue",
      "question": "Explain insertion at the beginning and deletion from the beginning in a singly linked list.",
      "answer": "**Insertion at the Beginning:**\n\n1. Create a new node.\n2. Put data in the new node.\n3. newNode->next = head.\n4. head = newNode.\n\n- Example: Insert 5 in the list 10 → 20.\n\n![sllins](/images/dsa/sllins.png)\n\n**Deletion from the Beginning:**\n\n1. If head == NULL, print \"List is empty\" and stop.\n2. temp = head.\n3. head = head->next.\n4. Delete temp.\n\n- Example: Delete from 5 → 10 → 20. After deletion list is 10 → 20."
    },
    {
      "id": "dsa-6m-11",
      "number": 11,
      "marks": 6,
      "topic": "Unit 3: Trees and Graphs",
      "question": "What is a graph? Explain the terms: Vertex, Edge, Degree, Path, Cycle and Adjacent node.",
      "answer": "**Graph:**\n\n- A graph is a non-linear data structure made of vertices (nodes) and edges (lines).\n- G = (V, E), where V is the set of vertices and E is the set of edges.\n\n![graph1](/images/dsa/graph1.png)\n\n**Terms (from the figure):**\n\n1. Vertex: A point or node of the graph. Example: A, B, C, D, E.\n2. Edge: A line that joins two vertices. Example: A–B.\n3. Degree: Number of edges connected to a vertex. Example: Degree of D = 3.\n4. Path: A sequence of vertices from one vertex to another. Example: A → B → D → E.\n5. Cycle: A path that starts and ends at the same vertex. Example: A → B → D → C → A.\n6. Adjacent node: Two vertices joined by an edge. Example: A and B are adjacent."
    },
    {
      "id": "dsa-6m-12",
      "number": 12,
      "marks": 6,
      "topic": "Unit 3: Trees and Graphs",
      "question": "Explain Inorder, Preorder and Postorder traversal of a binary tree with an example.",
      "answer": "- Traversal means visiting every node of the tree one time.\n\n![trav](/images/dsa/trav.png)\n\n**1. Inorder (Left – Root – Right):**\n\n1. Visit the left subtree.\n2. Visit the root.\n3. Visit the right subtree.\n\n- Inorder: D B E A C\n\n**2. Preorder (Root – Left – Right):**\n\n1. Visit the root.\n2. Visit the left subtree.\n3. Visit the right subtree.\n\n- Preorder: A B D E C\n\n**3. Postorder (Left – Right – Root):**\n\n1. Visit the left subtree.\n2. Visit the right subtree.\n3. Visit the root.\n\n- Postorder: D E B C A"
    },
    {
      "id": "dsa-6m-13",
      "number": 13,
      "marks": 6,
      "topic": "Unit 3: Trees and Graphs",
      "question": "Construct a BST for 40, 20, 60, 10, 30 and write its Inorder, Preorder and Postorder traversal.",
      "answer": "**Construction:**\n\n1. 40 becomes the root.\n2. 20 < 40, so 20 goes to the left of 40.\n3. 60 > 40, so 60 goes to the right of 40.\n4. 10 < 40 and 10 < 20, so 10 goes to the left of 20.\n5. 30 < 40 and 30 > 20, so 30 goes to the right of 20.\n\n![bst2](/images/dsa/bst2.png)\n\n**Traversals:**\n\n- Inorder (Left – Root – Right): 10 20 30 40 60\n- Preorder (Root – Left – Right): 40 20 10 30 60\n- Postorder (Left – Right – Root): 10 30 20 60 40\n- Note: Inorder of a BST always gives values in sorted (increasing) order."
    },
    {
      "id": "dsa-6m-14",
      "number": 14,
      "marks": 6,
      "topic": "Unit 3: Trees and Graphs",
      "question": "Explain Breadth First Search (BFS) and Depth First Search (DFS) with an example.",
      "answer": "- BFS and DFS are methods to visit all vertices of a graph.\n\n![graph1](/images/dsa/graph1.png)\n\n**1. BFS (Breadth First Search):**\n\n- First visit the starting vertex, then all its neighbours, then their neighbours (level by level).\n- BFS uses a Queue.\n\n**BFS from A:**\n\n| Step | Visit | Queue |\n|---|---|---|\n| 1 | A | B, C |\n| 2 | B | C, D |\n| 3 | C | D |\n| 4 | D | E |\n| 5 | E | Empty |\n\n- BFS order: A B C D E\n\n**2. DFS (Depth First Search):**\n\n- Go deep from the starting vertex as far as possible. When there is no new vertex, come back (backtrack).\n- DFS uses a Stack.\n\n**DFS from A:**\n\n- A → B → D → C (no new vertex, go back to D) → E\n- DFS order: A B D C E"
    },
    {
      "id": "dsa-6m-15",
      "number": 15,
      "marks": 6,
      "topic": "Unit 3: Trees and Graphs",
      "question": "What is a graph? Explain adjacency list representation of a graph with an example.",
      "answer": "**Graph:**\n\n- A graph is a collection of vertices (nodes) and edges (lines joining the vertices).\n\n**Adjacency List:**\n\n- For every vertex, we make a linked list of all vertices joined to it.\n- It saves memory when the graph has fewer edges.\n\n**Example Graph:**\n\n![graph1](/images/dsa/graph1.png)\n\n**Adjacency List:**\n\n![adjlist](/images/dsa/adjlist.png)\n\n| Vertex | Adjacent Vertices |\n|---|---|\n| A | B, C |\n| B | A, D |\n| C | A, D |\n| D | B, C, E |\n| E | D |"
    },
    {
      "id": "dsa-6m-16",
      "number": 16,
      "marks": 6,
      "topic": "Unit 4: Hashing and File Structures",
      "question": "What is a collision in hashing? Explain collision resolution techniques with examples.",
      "answer": "**Collision:**\n\n- When two keys get the same index from the hash function, it is called a collision.\n- Example: h(25) = 25 % 10 = 5 and h(35) = 35 % 10 = 5. Both want index 5.\n\n**Collision Resolution Techniques:**\n\n**1. Linear Probing:**\n\n- If the index is full, check the next index (index + 1, index + 2, ...) until an empty place is found.\n- Example: Insert 25, 35, 45, 12 in a table of size 10.\n\n| Index | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |\n|---|---|---|---|---|---|---|---|---|---|---|\n| Value |   |   | 12 |   |   | 25 | 35 | 45 |   |   |\n\n- 25 goes to 5. 35 → 5 is full, so 6. 45 → 5 and 6 are full, so 7. 12 goes to 2.\n\n**2. Quadratic Probing:**\n\n- If the index is full, check index + 1², index + 2², index + 3², ... (that is +1, +4, +9, ...).\n\n**3. Double Hashing:**\n\n- A second hash function is used to find the next place.\n- New index = (h1(key) + i × h2(key)) % table size.\n\n**4. Chaining:**\n\n- Each index of the table has a linked list. All keys with the same index are stored in that list.\n\n![chain](/images/dsa/chain.png)"
    },
    {
      "id": "dsa-6m-17",
      "number": 17,
      "marks": 6,
      "topic": "Unit 4: Hashing and File Structures",
      "question": "What is file organization? Explain sequential, indexed and relative (random) file organization.",
      "answer": "**File Organization:**\n\n- File organization means the way records are arranged and stored in a file.\n\n**1. Sequential File Organization:**\n\n- Records are stored one after another, usually in order of a key (like roll number).\n- To find a record, we read from the start one by one.\n\n![seqfile](/images/dsa/seqfile.png)\n\n- Use: Salary slips, mark sheets (when all records are used).\n\n**2. Indexed File Organization:**\n\n- An index table is made with key and address of each record.\n- First we search the key in the index, then go directly to that record.\n\n![indexfile](/images/dsa/indexfile.png)\n\n- Use: Library system, student database.\n\n**3. Relative (Random / Direct) File Organization:**\n\n- Each record is stored at a position calculated from its key (using a formula or hash function).\n- We can go directly to any record without reading other records.\n- Use: Bank account search, railway reservation."
    },
    {
      "id": "dsa-6m-18",
      "number": 18,
      "marks": 6,
      "topic": "Unit 5: Sorting and Searching Techniques",
      "question": "Explain insertion sort with an example. Sort 25, 12, 40, 5, 18 and show each pass.",
      "answer": "**Insertion Sort:**\n\n- The list is divided into two parts: sorted part and unsorted part.\n- Take one element from the unsorted part and insert it at its correct place in the sorted part.\n- It works like arranging playing cards in hand.\n\n**Example: 25, 12, 40, 5, 18**\n\n| Pass | Element picked | List after pass |\n|---|---|---|\n| Start | - | 25, 12, 40, 5, 18 |\n| 1 | 12 | 12, 25, 40, 5, 18 |\n| 2 | 40 | 12, 25, 40, 5, 18 |\n| 3 | 5 | 5, 12, 25, 40, 18 |\n| 4 | 18 | 5, 12, 18, 25, 40 |\n\n- Sorted list: 5, 12, 18, 25, 40"
    },
    {
      "id": "dsa-6m-19",
      "number": 19,
      "marks": 6,
      "topic": "Unit 5: Sorting and Searching Techniques",
      "question": "Write a C++ program to sort an array using insertion sort.",
      "answer": "```cpp\n#include <iostream>\nusing namespace std;\n\nint main() {\n    int a[50], n, i, j, key;\n\n    cout << \"Enter number of elements (0-50): \";\n    if (!(cin >> n) || n < 0 || n > 50) {\n        cout << \"Invalid array size\";\n        return 1;\n    }\n    cout << \"Enter elements: \";\n    for (i = 0; i < n; i++)\n        cin >> a[i];\n\n    for (i = 1; i < n; i++) {\n        key = a[i];\n        j = i - 1;\n        while (j >= 0 && a[j] > key) {\n            a[j + 1] = a[j];   // shift bigger element right\n            j--;\n        }\n        a[j + 1] = key;        // put key at correct place\n    }\n\n    cout << \"Sorted array: \";\n    for (i = 0; i < n; i++)\n        cout << a[i] << \" \";\n    return 0;\n}\n```\n\n**Output:**\n\n```text\nEnter number of elements: 5\nEnter elements: 25 12 40 5 18\nSorted array: 5 12 18 25 40\n```"
    },
    {
      "id": "dsa-6m-20",
      "number": 20,
      "marks": 6,
      "topic": "Unit 5: Sorting and Searching Techniques",
      "question": "Explain selection sort with an example. Sort 30, 10, 50, 20, 40 and show each pass.",
      "answer": "**Selection Sort:**\n\n- Find the smallest element in the list.\n- Swap it with the first element.\n- Then find the smallest in the remaining list and swap it with the second element, and so on.\n\n**Example: 30, 10, 50, 20, 40**\n\n| Pass | Smallest | Swap | List after pass |\n|---|---|---|---|\n| Start | - | - | 30, 10, 50, 20, 40 |\n| 1 | 10 | 10 ↔ 30 | 10, 30, 50, 20, 40 |\n| 2 | 20 | 20 ↔ 30 | 10, 20, 50, 30, 40 |\n| 3 | 30 | 30 ↔ 50 | 10, 20, 30, 50, 40 |\n| 4 | 40 | 40 ↔ 50 | 10, 20, 30, 40, 50 |\n\n- Sorted list: 10, 20, 30, 40, 50"
    },
    {
      "id": "dsa-6m-21",
      "number": 21,
      "marks": 6,
      "topic": "Unit 5: Sorting and Searching Techniques",
      "question": "Write a C++ program to sort an array using selection sort.",
      "answer": "```cpp\n#include <iostream>\nusing namespace std;\n\nint main() {\n    int a[50], n, i, j, min, temp;\n\n    cout << \"Enter number of elements (0-50): \";\n    if (!(cin >> n) || n < 0 || n > 50) {\n        cout << \"Invalid array size\";\n        return 1;\n    }\n    cout << \"Enter elements: \";\n    for (i = 0; i < n; i++)\n        cin >> a[i];\n\n    for (i = 0; i < n - 1; i++) {\n        min = i;\n        for (j = i + 1; j < n; j++) {\n            if (a[j] < a[min])\n                min = j;           // index of smallest element\n        }\n        temp = a[i];               // swap\n        a[i] = a[min];\n        a[min] = temp;\n    }\n\n    cout << \"Sorted array: \";\n    for (i = 0; i < n; i++)\n        cout << a[i] << \" \";\n    return 0;\n}\n```\n\n**Output:**\n\n```text\nEnter number of elements: 5\nEnter elements: 30 10 50 20 40\nSorted array: 10 20 30 40 50\n```"
    },
    {
      "id": "dsa-6m-22",
      "number": 22,
      "marks": 6,
      "topic": "Unit 5: Sorting and Searching Techniques",
      "question": "Explain merge sort with an example.",
      "answer": "**Merge Sort:**\n\n- Merge sort uses the Divide and Conquer method.\n\n1. Divide: Break the list into two halves again and again until each part has one element.\n2. Conquer: Sort the small parts.\n3. Merge: Join (merge) the sorted parts to make one sorted list.\n\n**Example: 38, 27, 43, 3, 9, 82**\n\n![merge](/images/dsa/merge.png)\n\n- Sorted list: 3, 9, 27, 38, 43, 82"
    },
    {
      "id": "dsa-6m-23",
      "number": 23,
      "marks": 6,
      "topic": "Unit 5: Sorting and Searching Techniques",
      "question": "Explain quick sort with an example.",
      "answer": "**Quick Sort:**\n\n- Quick sort also uses the Divide and Conquer method.\n\n1. Choose one element as pivot (here, the first element).\n2. Put all elements smaller than the pivot on its left side.\n3. Put all elements greater than the pivot on its right side.\n4. Now the pivot is at its correct place.\n5. Repeat the same steps for the left part and the right part.\n\n**Example: 30, 10, 50, 20, 40**\n\n| Step | Pivot | Left part (smaller) | Right part (greater) | Result |\n|---|---|---|---|---|\n| 1 | 30 | 10, 20 | 50, 40 | [10, 20] 30 [50, 40] |\n| 2 | 10 | - | 20 | 10, 20 |\n| 3 | 50 | 40 | - | 40, 50 |\n\n- Sorted list: 10, 20, 30, 40, 50"
    }
  ],
  "samplePapers": []
};
