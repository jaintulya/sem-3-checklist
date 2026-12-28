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
      "explanation": "int is a built-in primitive data type that stores a single whole number; Array, Linked list, and Tree are non-primitive data structures.",
      "memoryTip": "Primitive = built-in single value (int, float, char, bool); containers like Array/List/Tree are non-primitive."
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
      "explanation": "A Tree organizes data hierarchically in parent-child levels, whereas Stack, Queue, and Array arrange elements in a single linear sequence.",
      "memoryTip": "Non-linear = branching or networked (Tree, Graph); Linear = single sequence (Array, Stack, Queue, Linked List)."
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
      "explanation": "Binary search compares the key against the middle element to discard half the list at each step, which only works on a sorted list.",
      "memoryTip": "Binary Search rule: must be Sorted (and random-access) to halve the search space every step."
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
      "explanation": "Recursion occurs when a function invokes itself directly or indirectly until a terminating base condition stops further calls.",
      "memoryTip": "Recursion = self-call + base case (missing base case leads to stack overflow)."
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
      "explanation": "An Array stores elements sequentially in one linear order, whereas Tree, Graph, and Binary Search Tree are non-linear structures.",
      "memoryTip": "4 classic linear structures: Array, Linked List, Stack, Queue — every Tree, BST, and Graph is non-linear."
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
      "explanation": "C++ uses zero-based indexing because the array name evaluates to the base address (offset 0), placing the first element at a[0].",
      "memoryTip": "Zero-based indexing: address = Base + index × size, so first element has offset 0 (range 0 to n − 1)."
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
      "explanation": "A Pointer variable stores the memory address of another variable (obtained with &) and accesses its stored value via dereferencing (*).",
      "memoryTip": "& = Address-of, * = Dereference (value-at); a pointer holds an address, not the raw data."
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
      "explanation": "The minimum number of moves in Tower of Hanoi for n disks is 2ⁿ − 1; for n = 3 disks, 2³ − 1 = 8 − 1 = 7 moves.",
      "memoryTip": "Tower of Hanoi moves = 2ⁿ − 1 (1→1, 2→3, 3→7, 4→15); recursive time complexity is O(2ⁿ)."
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
      "explanation": "Concatenation appends one string directly to the end of another to form a single combined string (e.g., \"Hi\" + \"All\" = \"HiAll\").",
      "memoryTip": "Concat = chain strings end-to-end (strcat / +); Substring = extract a slice."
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
      "explanation": "Each comparison halves the remaining search interval (n → n/2 → n/4 → ... → 1), giving O(log n) average and worst-case time.",
      "memoryTip": "Halving input each step ⇒ O(log n) time; Linear scan ⇒ O(n); Best case binary search is O(1)."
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
      "explanation": "A structure (record) groups heterogeneous fields of different data types (e.g., int roll, char name[], float marks) into one unit.",
      "memoryTip": "Array = homogeneous (same type); Struct/Record = heterogeneous (mixed data types)."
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
      "explanation": "Array is a non-primitive (derived) data structure storing multiple elements, whereas char, float, and int are built-in primitive types.",
      "memoryTip": "Scalar built-ins (int, float, char, double) = primitive; multi-element structures (Array, List) = non-primitive."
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
      "explanation": "A Stack follows LIFO (Last In, First Out): the most recently inserted element at TOP is always removed first.",
      "memoryTip": "Stack = LIFO (pile of plates — Last In is First Out)."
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
      "explanation": "A Queue follows FIFO (First In, First Out): elements leave from the Front in the exact order they entered at the Rear.",
      "memoryTip": "Queue = FIFO (ticket counter line); trap: both LIFO and FILO describe a Stack."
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
      "explanation": "PUSH increments top and inserts a new element onto the top of the stack in O(1) time (unless the stack is full).",
      "memoryTip": "Stack ops: PUSH = insert, POP = delete, PEEK = view top — all O(1)."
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
      "explanation": "Each node in a singly linked list stores two fields: its data value and a next pointer holding the address of the following node.",
      "memoryTip": "Singly linked node = [data | next] (2 fields, forward-only traversal)."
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
      "explanation": "Each node in a doubly linked list stores three fields — prev pointer, data, and next pointer — allowing both forward and backward traversal.",
      "memoryTip": "Doubly linked node = [prev | data | next] (3 fields → extra pointer space, two-way traversal)."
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
      "explanation": "POP removes and returns the element currently at the top of the stack and decrements top in O(1) time.",
      "memoryTip": "PUSH adds to top, POP removes from top; Enqueue/Dequeue belong to Queue."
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
      "explanation": "Stack Overflow occurs when trying to PUSH a new item onto a fixed-capacity stack that is already full (top == MAX − 1).",
      "memoryTip": "Overflow = PUSH when full (top == MAX − 1); Underflow = POP when empty (top == −1)."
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
      "explanation": "A Stack temporarily holds operators and parentheses so higher-precedence operators are emitted to the postfix output first.",
      "memoryTip": "Both Infix→Postfix conversion and Postfix evaluation use a Stack in O(n) time."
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
      "explanation": "In postfix (Reverse Polish) notation, the operator follows its operands without changing operand order, so A + B becomes A B +.",
      "memoryTip": "Prefix = op first (+AB), Infix = op middle (A+B), Postfix = op last (AB+); operand order stays A then B."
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
      "explanation": "In a Queue, deletion (Dequeue) always happens at the Front end, while insertion (Enqueue) always happens at the Rear end.",
      "memoryTip": "Queue ends: Enter at Rear (Enqueue), Exit at Front (Dequeue) — both O(1)."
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
      "explanation": "The last node of a standard singly linked list has no successor, so its next pointer stores NULL to mark the end of the list.",
      "memoryTip": "SLL tail→next = NULL; pointing back to head/first node is a Circular Linked List."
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
      "explanation": "A Queue strictly follows First In, First Out (FIFO), processing elements in arrival order for tasks like scheduling and BFS.",
      "memoryTip": "FIFO = Queue (fair waiting line); LIFO = Stack (undo/recursion)."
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
      "explanation": "By the Binary Search Tree invariant, every key smaller than a node is placed in its left subtree and every larger key in its right subtree.",
      "memoryTip": "BST invariant: Left < Node < Right (remember \"Less goes Left\")."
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
      "explanation": "Inorder traversal visits the Left subtree first, then the Root node in the middle, and finally the Right subtree (L–N–R).",
      "memoryTip": "Traversal name marks Root position: Pre = first, In = middle, Post = last."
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
      "explanation": "Preorder traversal visits the Root node first, followed by the Left subtree and then the Right subtree (N–L–R).",
      "memoryTip": "Pre = Before → Root comes first (N–L–R), useful for cloning a tree."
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
      "explanation": "Breadth-First Search (BFS) uses a FIFO Queue to visit vertices level by level, finding shortest paths in unweighted graphs.",
      "memoryTip": "BFS uses Queue (level-by-level); DFS uses Stack (deep-first). Both run in O(V + E)."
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
      "explanation": "The Root is the unique topmost node at level 0 of a tree; it has no parent, and every other node is reachable from it.",
      "memoryTip": "Root = top (0 parents, level 0); Leaf = bottom (0 children)."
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
      "explanation": "A Leaf node (external or terminal node) has no children (out-degree 0), marking the end of a branch.",
      "memoryTip": "Leaf = 0 children; Internal node = at least 1 child."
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
      "explanation": "In a binary tree, every node can have 0, 1, or at most 2 children — specifically a left child and a right child.",
      "memoryTip": "Binary = max 2 children (0, 1, or 2); trap: \"at most 2\", not \"always 2\"."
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
      "explanation": "Postorder traversal visits the Left subtree, then the Right subtree, and visits the Root node last (L–R–N).",
      "memoryTip": "Post = After → Root last (L–R–N), ideal for deleting nodes bottom-up."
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
      "explanation": "Because a BST enforces Left < Root < Right at every node, Inorder (Left–Root–Right) always visits keys in ascending sorted order.",
      "memoryTip": "BST + Inorder = Ascending Sorted sequence in O(n) time."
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
      "explanation": "In a graph G = (V, E), an Edge is the line or link connecting two vertices (undirected pair {u, v} or directed pair (u, v)).",
      "memoryTip": "Graph G = (V, E): V = Vertices (nodes), E = Edges (connecting lines)."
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
      "explanation": "The Degree of a vertex is the count of edges incident to it (split into in-degree and out-degree in directed graphs).",
      "memoryTip": "Degree = edges touching a vertex; Handshaking Lemma: sum of all degrees = 2|E|."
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
      "explanation": "Depth-First Search (DFS) uses a Stack (either explicit or the recursion call stack) to dive down a branch and backtrack.",
      "memoryTip": "DFS → Stack (or recursion); BFS → Queue; both take O(V + E) with adjacency lists."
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
      "explanation": "Hashing applies a hash function h(key) to convert a search key directly into a hash-table array index for O(1) average lookup.",
      "memoryTip": "Hashing = Key → h(key) → Index (O(1) average search, insert, delete)."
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
      "explanation": "A Collision occurs whenever two distinct keys k₁ ≠ k₂ map to the exact same hash-table slot, i.e., h(k₁) = h(k₂).",
      "memoryTip": "Two keys → same slot = Collision; resolved via Open Addressing or Separate Chaining."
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
      "explanation": "Linear probing is an open-addressing collision resolution method that inspects slots (h(key) + i) % size sequentially until a free slot is found.",
      "memoryTip": "Collision techniques: Linear/Quadratic probing, Double hashing (open addressing) & Chaining."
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
      "explanation": "A Record groups related fields describing one entity (e.g., Roll No, Name, Marks of one student), and multiple records form a File.",
      "memoryTip": "File hierarchy: Field → Record → File → Database (Row = Record, Column = Field)."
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
      "explanation": "The division method h(key) = key % table_size maps any non-negative integer key into a valid index from 0 to table_size − 1.",
      "memoryTip": "Division hash: h(k) = k % m — pick a prime table size m to distribute keys evenly."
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
      "explanation": "In separate chaining, each table bucket holds the head pointer of a linked list that stores all keys hashing to that index.",
      "memoryTip": "Chaining = Array of Linked Lists (avoids clustering and allows load factor α > 1)."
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
      "explanation": "A Field is a single atomic data attribute inside a record, such as Roll No, Name, or Marks.",
      "memoryTip": "Single attribute/column = Field; Full row = Record; Table of rows = File."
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
      "explanation": "In sequential file organization, records are placed contiguously one after another in arrival or sorted key order and read from the start.",
      "memoryTip": "Sequential = one after another (O(n) search); Indexed = lookup table; Relative = direct address."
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
      "explanation": "Merge sort uses Divide and Conquer by recursively splitting the array into halves, sorting them, and merging them in O(n log n) time.",
      "memoryTip": "Divide & Conquer sorts: Merge Sort (always O(n log n)) and Quick Sort (avg O(n log n))."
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
      "explanation": "Radix sort is a non-comparison sort that distributes numbers digit by digit (ones → tens → hundreds) using a stable pass per digit.",
      "memoryTip": "Radix = digit base → LSD digit-by-digit sort in O(d(n + k)) time, no element comparisons."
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
      "explanation": "Linear search inspects elements sequentially one by one from index 0 until the target matches or the list ends, taking O(n) worst-case time.",
      "memoryTip": "Linear search works on unsorted lists: O(1) best case, O(n) worst case."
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
      "explanation": "Selection sort repeatedly scans the unsorted portion to locate the smallest element and swaps it into the front of the unsorted region.",
      "memoryTip": "Selection = Select min & Swap to front (always O(n²) comparisons, at most n − 1 swaps)."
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
      "explanation": "Insertion sort picks each unsorted element and shifts larger sorted elements right to insert it into place, just like sorting playing cards.",
      "memoryTip": "Insertion = playing cards; O(n) best case (nearly sorted), O(n²) worst case, stable & in-place."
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
      "explanation": "Quick sort selects a Pivot element and partitions smaller elements to its left and larger elements to its right before sorting both halves.",
      "memoryTip": "Quick Sort = Pivot + Partition; avg O(n log n), worst O(n²) on skewed/sorted pivots."
    }
  ],
  "threeMarks": [
    {
      "id": "dsa-3m-1",
      "number": 1,
      "marks": 3,
      "topic": "Unit 1: Introduction to Data Structures",
      "question": "Define data structure. Write the difference between linear and non-linear data structures with examples.",
      "answer": "**Data Structure:**\n\nA data structure is a systematic way to organize and store data in memory so operations like access, insertion, deletion, and searching run efficiently (e.g., Array, Stack, Tree, Graph).\n\n**Linear vs Non-linear Data Structures:**\n\n| Basis | Linear Data Structure | Non-linear Data Structure |\n|---|---|---|\n| Arrangement | Stored sequentially in one level. | Stored hierarchically or as a network. |\n| Relationship | One-to-one (single predecessor & successor). | One-to-many or many-to-many links. |\n| Traversal | Traversed sequentially in a single run. | Requires multi-level or graph traversal. |\n| Examples | Array, Stack, Queue, Linked List. | Tree, BST, Graph. |",
      "studyGuide": {
        "concept": "A data structure is not just a container — it defines how elements relate to each other in memory and which operations become fast or slow. Linear structures arrange items along a single track so you walk straight from start to end, whereas non-linear structures branch out so one item can reach many others directly.",
        "memoryTrick": "4 Linear = A-L-S-Q (Array, Linked List, Stack, Queue); Non-linear = T-G (Tree, Graph).",
        "relatedQuestions": [
          "Q: Classify data structures with a neat hierarchy diagram — Split into Primitive (int, char, float) and Non-primitive → Linear (Array, List, Stack, Queue) and Non-linear (Tree, Graph).",
          "Q: Explain basic operations performed on data structures — Traversal, Insertion, Deletion, Searching, Sorting, and Merging.",
          "Q: Why do we need multiple data structures instead of only arrays? — Trade-offs between O(1) random access, dynamic resizing, fast search, and hierarchical modeling."
        ]
      }
    },
    {
      "id": "dsa-3m-2",
      "number": 2,
      "marks": 3,
      "topic": "Unit 1: Introduction to Data Structures",
      "question": "What is a data type? Differentiate between primitive and non-primitive data types.",
      "answer": "**Data Type:**\n\nA data type defines the kind of value a variable stores, its memory size, and valid operations on it (e.g., `int` stores whole numbers).\n\n**Primitive vs Non-primitive Data Types:**\n\n| Basis | Primitive Data Type | Non-primitive Data Type |\n|---|---|---|\n| Definition | Basic built-in types provided by the language. | Derived/user-defined types built from primitives. |\n| Values | Stores a single atomic value. | Stores a collection of values. |\n| Size | Fixed size predefined by the compiler. | Fixed (Array) or dynamic (Linked List). |\n| Examples | `int`, `float`, `char`, `double`, `bool`. | Array, Structure, String, Stack, Linked List. |",
      "studyGuide": {
        "concept": "Primitive data types map directly to hardware-level machine instructions and occupy a fixed number of bytes for a single value. Non-primitive types compose primitives into richer structures capable of holding collections or complex multi-field entities.",
        "memoryTrick": "Primitive = 1 value, built-in, fixed bytes; Non-primitive = many values, built from primitives.",
        "relatedQuestions": [
          "Q: What is an Abstract Data Type (ADT)? — A mathematical model defining behavior/operations (what it does) independently of implementation (how it is coded), e.g., Stack ADT.",
          "Q: Differentiate between static and dynamic data structures — Static has fixed compile-time size (Array); dynamic grows/shrinks at runtime on the heap (Linked List)."
        ]
      }
    },
    {
      "id": "dsa-3m-3",
      "number": 3,
      "marks": 3,
      "topic": "Unit 1: Introduction to Data Structures",
      "question": "What is a string? Explain any three string operations with examples.",
      "answer": "**String:**\n\nA string is a finite sequence of characters treated as a single unit (e.g., `\"Hello\"`). C-style character arrays terminate with the null character `'\\0'`.\n\n**String Operations:**\n\n1. **Concatenation:** Joins two strings end-to-end into one.\n   - Example: `\"Data\" + \"Structure\"` → `\"DataStructure\"` (`strcat()`).\n2. **Comparison:** Compares two strings character by character in ASCII order.\n   - Example: `strcmp(\"abc\", \"abc\") == 0` (equal); `\"apple\" < \"banana\"`.\n3. **Substring:** Extracts a slice given a start index and length.\n   - Example: `\"Computer\".substr(0, 4)` → `\"Comp\"`.\n4. **Length:** Counts characters excluding `'\\0'`. Example: `strlen(\"India\") = 5`.",
      "studyGuide": {
        "concept": "Under the hood, a C-style string is just a contiguous char array whose end is signaled by the sentinel byte 0 (null character '\\0'). That is why operations like strlen and strcat must scan linearly until they hit '\\0', whereas C++ std::string stores length explicitly for O(1) length lookup.",
        "memoryTrick": "C-string needs n + 1 bytes (n chars + 1 for '\\0'); 4 core ops = C-C-S-L (Concat, Compare, Substring, Length).",
        "relatedQuestions": [
          "Q: Why does a character array storing \"HELLO\" require 6 bytes instead of 5? — One extra byte is needed for the terminating null character '\\0'.",
          "Q: What is pattern matching in strings? — Finding the starting index of a substring (pattern) inside a text string (naive O(n·m) or KMP O(n + m))."
        ]
      }
    },
    {
      "id": "dsa-3m-4",
      "number": 4,
      "marks": 3,
      "topic": "Unit 1: Introduction to Data Structures",
      "question": "What is a pointer? What is a record? Explain with examples.",
      "answer": "**Pointer:**\n\nA pointer is a variable that stores the memory address of another variable instead of a direct data value. The address-of operator (`&`) fetches an address, and the dereference operator (`*`) accesses the value stored at that address.\n\n- Example: `int a = 10; int *p = &a;` — here `p` stores address `2000` of `a`, and `*p` evaluates to `10`.\n\n![pointer](/images/dsa/pointer.png)\n\n**Record:**\n\nA record is a collection of logically related data items (fields) of possibly different data types grouped under a single name. In C++, a record is defined using `struct`:\n\n```cpp\nstruct Student {\n    int roll;\n    char name[20];\n    float marks;\n};\n```\n\nHere `roll`, `name`, and `marks` together form one student record.",
      "studyGuide": {
        "concept": "Every variable lives at a numbered byte location in RAM. A pointer simply holds that location number so dynamic structures like linked lists and trees can connect scattered memory blocks without requiring contiguous space. A record bundles mixed fields belonging to one real-world entity into a single composite type.",
        "memoryTrick": "Pointer: & = Address, * = Value; Record (struct) = heterogeneous fields (unlike homogeneous Array).",
        "relatedQuestions": [
          "Q: What is a NULL pointer and why is it used? — A pointer storing 0/nullptr indicating it points to no valid memory; prevents dangling dereferences and marks linked-list ends.",
          "Q: Differentiate between Array and Structure — Array stores homogeneous items accessed by index; Structure stores heterogeneous fields accessed by member name (dot/arrow)."
        ]
      }
    },
    {
      "id": "dsa-3m-5",
      "number": 5,
      "marks": 3,
      "topic": "Unit 1: Introduction to Data Structures",
      "question": "What is performance analysis of an algorithm? Explain time complexity and space complexity.",
      "answer": "**Performance Analysis:**\n\nPerformance analysis evaluates an algorithm's efficiency by estimating the execution time and memory required as a function of input size `n` (expressed using Big-O notation).\n\n**1. Time Complexity:**\n- Measures the number of basic operations executed relative to input size `n`, independent of hardware speed.\n- Analyzed across Best, Average, and Worst cases.\n- Example: Linear search takes `O(n)`; Binary search takes `O(log n)`.\n\n**2. Space Complexity:**\n- Measures total memory needed: fixed space (code, constants) plus auxiliary/variable space (arrays, call stack).\n- Example: An array of `n` elements uses `O(n)` space; iterative binary search uses `O(1)` auxiliary space.",
      "studyGuide": {
        "concept": "Measuring raw milliseconds depends on CPU speed and compiler flags, so computer scientists count how operations and memory scale as input n becomes large. Big-O captures the worst-case growth rate, letting you compare algorithms fairly before writing a single line of hardware-specific code.",
        "memoryTrick": "Growth ladder (fastest to slowest): O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ).",
        "relatedQuestions": [
          "Q: Explain Big-O, Big-Omega (Ω), and Big-Theta (Θ) notations — O gives upper bound (worst case), Ω gives lower bound (best case), Θ gives tight bound.",
          "Q: Differentiate between priori analysis and posteriori testing — Priori is theoretical machine-independent complexity analysis; posteriori measures actual runtime on a machine."
        ]
      }
    },
    {
      "id": "dsa-3m-6",
      "number": 6,
      "marks": 3,
      "topic": "Unit 2: Linked List, Stack and Queue",
      "question": "What is a stack? Explain PUSH and POP operations with algorithm.",
      "answer": "**Stack:**\n\nA stack is a linear data structure following the **LIFO (Last In, First Out)** principle. Both insertion and deletion occur at a single end called `top` (initially `top = -1`). Example: a pile of plates.\n\n![stack](/images/dsa/stack.png)\n\n**1. PUSH (Insert `item`):**\n1. If `top == MAX - 1`, display `\"Stack Overflow\"` and stop.\n2. Increment `top = top + 1`.\n3. Set `stack[top] = item`.\n\n**2. POP (Delete top element):**\n1. If `top == -1`, display `\"Stack Underflow\"` and stop.\n2. Store `item = stack[top]`.\n3. Decrement `top = top - 1` and return `item`.\n\n**Complexity:** Both PUSH and POP run in `O(1)` time and `O(1)` auxiliary space.",
      "studyGuide": {
        "concept": "A stack restricts access to just one index pointer (top), so every insertion or removal touches only one slot without shifting other elements. That single-end constraint is what guarantees O(1) performance and naturally reverses order (LIFO).",
        "memoryTrick": "Overflow checks top == MAX − 1 BEFORE top++; Underflow checks top == −1 BEFORE reading stack[top].",
        "relatedQuestions": [
          "Q: What is PEEK (or TOP) operation in a stack? — Returns stack[top] without removing it or modifying top (checks top == -1 for empty stack); O(1) time.",
          "Q: How can a stack avoid fixed-size Overflow? — Implement it using a singly linked list where PUSH/POP happen at head in O(1) dynamic memory."
        ]
      }
    },
    {
      "id": "dsa-3m-7",
      "number": 7,
      "marks": 3,
      "topic": "Unit 2: Linked List, Stack and Queue",
      "question": "Differentiate between stack and queue.",
      "answer": "Both Stack and Queue are linear data structures, but they differ in insertion/deletion ends and ordering rules:\n\n| Basis | Stack | Queue |\n|---|---|---|\n| Principle | LIFO (Last In, First Out). | FIFO (First In, First Out). |\n| Active Ends | One end only (`top`) for both insert and delete. | Two ends: insert at `rear`, delete at `front`. |\n| Operations | `PUSH` (insert) and `POP` (delete). | `Enqueue` (insert) and `Dequeue` (delete). |\n| Pointers Used | Single pointer: `top`. | Two pointers: `front` and `rear`. |\n| Applications | Recursion, undo/redo, expression evaluation. | CPU/printer scheduling, BFS traversal. |\n| Real-life Example | Pile of plates. | Ticket counter line. |",
      "studyGuide": {
        "concept": "A stack is closed at the bottom like a vertical cylinder, forcing the newest item out first. A queue is open at both ends like a tunnel, preserving fairness so the oldest waiting item is always served first.",
        "memoryTrick": "Stack = 1 end (TOP), LIFO; Queue = 2 ends (FRONT out, REAR in), FIFO.",
        "relatedQuestions": [
          "Q: What is a Circular Queue and why is it needed? — Connects rear back to index 0 via (rear + 1) % MAX to reuse empty front slots wasted by a linear array queue.",
          "Q: What is a Deque (Double-Ended Queue)? — A generalized queue allowing insertion and deletion at both front and rear ends."
        ]
      }
    },
    {
      "id": "dsa-3m-8",
      "number": 8,
      "marks": 3,
      "topic": "Unit 2: Linked List, Stack and Queue",
      "question": "Convert the infix expression A + B \\* C into postfix form using a stack.",
      "answer": "**Rules (Infix → Postfix):**\n- Precedence: `*`, `/` (higher) > `+`, `-` (lower).\n- Output operands directly; push operators onto the stack after popping any stack operators with higher or equal precedence.\n\n**Step-by-Step Conversion for `A + B * C`:**\n\n| Symbol | Action | Stack | Postfix Output |\n|---|---|---|---|\n| `A` | Operand → output | *(empty)* | `A` |\n| `+` | Push `+` | `+` | `A` |\n| `B` | Operand → output | `+` | `A B` |\n| `*` | Higher prec. than `+` → push | `+ *` | `A B` |\n| `C` | Operand → output | `+ *` | `A B C` |\n| End | Pop remaining (`*`, then `+`) | *(empty)* | `A B C * +` |\n\n- **Final Postfix:** `A B C * +` (Time Complexity: `O(n)`).",
      "studyGuide": {
        "concept": "Computers struggle with infix because operator precedence and parentheses require lookahead. The stack acts as a waiting room that holds lower-precedence operators (+, -) until higher-precedence ones (*, /) finish emitting directly after their operands.",
        "memoryTrick": "Higher priority pushes on top; equal or lower priority pops the stack first! Parentheses: \"(\" pushes, \")\" pops until \"(\".",
        "relatedQuestions": [
          "Q: Convert (A + B) * C into postfix — A B + C * (parentheses force + to pop before *).",
          "Q: Convert A + B * C into prefix — + A * B C (reverse infix, swap brackets, convert to postfix, reverse result)."
        ]
      }
    },
    {
      "id": "dsa-3m-9",
      "number": 9,
      "marks": 3,
      "topic": "Unit 2: Linked List, Stack and Queue",
      "question": "Evaluate the postfix expression 2 3 4 \\* + using a stack.",
      "answer": "**Rule (Postfix Evaluation):**\n- Scan left to right. Push operands onto the stack.\n- On encountering an operator, pop top two operands: first popped is right operand (`op2`), second popped is left operand (`op1`), compute `op1 op op2`, and push the result.\n\n**Step-by-Step Trace for `2 3 4 * +`:**\n\n| Symbol | Action | Stack (bottom → top) |\n|---|---|---|\n| `2` | Push `2` | `2` |\n| `3` | Push `3` | `2, 3` |\n| `4` | Push `4` | `2, 3, 4` |\n| `*` | Pop `4` (`op2`), `3` (`op1`) → `3 * 4 = 12`, push `12` | `2, 12` |\n| `+` | Pop `12` (`op2`), `2` (`op1`) → `2 + 12 = 14`, push `14` | `14` |\n\n- **Final Result:** `14` (Time Complexity: `O(n)`, Space Complexity: `O(n)`).",
      "studyGuide": {
        "concept": "Postfix needs zero parentheses or precedence rules because every operator sits immediately after the exact two values it acts on. A stack keeps pending numbers ready so the two most recent values are always at the top when an operator arrives.",
        "memoryTrick": "POP order matters for − and /: First pop = Right (op2), Second pop = Left (op1) → compute (op1 op op2).",
        "relatedQuestions": [
          "Q: Evaluate postfix 6 2 / 3 - 4 2 * + — 6/2=3, 3-3=0, 4*2=8, 0+8 = 8.",
          "Q: Why do compilers prefer postfix over infix? — Postfix eliminates ambiguity, needs no parentheses, and evaluates in a single O(n) left-to-right scan."
        ]
      }
    },
    {
      "id": "dsa-3m-10",
      "number": 10,
      "marks": 3,
      "topic": "Unit 2: Linked List, Stack and Queue",
      "question": "What is a queue? Explain insert and delete operations on a simple queue.",
      "answer": "**Queue:**\n\nA queue is a linear data structure following **FIFO (First In, First Out)**. Insertion occurs at `rear` and deletion occurs at `front` (initially `front = rear = -1`). Example: a ticket counter line.\n\n![queue](/images/dsa/queue.png)\n\n**1. Insert / Enqueue (`item`):**\n1. If `rear == MAX - 1`, print `\"Queue Overflow\"` and stop.\n2. If `front == -1`, set `front = 0`.\n3. Increment `rear = rear + 1` and set `queue[rear] = item`.\n\n**2. Delete / Dequeue:**\n1. If `front == -1` or `front > rear`, print `\"Queue Underflow\"` and stop.\n2. Retrieve `item = queue[front]`.\n3. If `front == rear`, reset `front = rear = -1`; else `front = front + 1`.\n\n**Complexity:** Both Enqueue and Dequeue run in `O(1)` time.",
      "studyGuide": {
        "concept": "Keeping two indices — front for departures and rear for arrivals — avoids shifting the entire array on every dequeue. Resetting both pointers to −1 when the last item leaves prevents false underflow and lets an empty queue start fresh.",
        "memoryTrick": "Enqueue bumps rear (and sets front=0 on first item); Dequeue bumps front (and resets both to −1 when last item leaves).",
        "relatedQuestions": [
          "Q: What is the drawback of a simple linear array queue? — Once rear reaches MAX − 1, Overflow occurs even if earlier front slots were freed; solved by Circular Queue.",
          "Q: What is a Priority Queue? — A queue where each element has a priority and the highest-priority item is dequeued first rather than strictly FIFO."
        ]
      }
    },
    {
      "id": "dsa-3m-11",
      "number": 11,
      "marks": 3,
      "topic": "Unit 2: Linked List, Stack and Queue",
      "question": "Differentiate between array and linked list.",
      "answer": "Both Array and Linked List are linear data structures with distinct memory layouts and performance trade-offs:\n\n| Basis | Array | Linked List |\n|---|---|---|\n| Memory Layout | Stored in contiguous (side-by-side) locations. | Nodes stored anywhere in memory, linked via pointers. |\n| Size | Fixed size declared in advance (static). | Dynamic size; grows and shrinks at runtime. |\n| Access Time | Direct random access via index in `O(1)`. | Sequential traversal from `head` in `O(n)`. |\n| Insert / Delete | Costly `O(n)` due to element shifting. | Fast `O(1)` at head or given predecessor pointer. |\n| Memory Overhead | No extra pointer storage needed. | Requires extra memory per node for pointer field(s). |",
      "studyGuide": {
        "concept": "Contiguous array memory allows instant address arithmetic (Base + i × size), making indexing O(1) and CPU-cache friendly — but forcing shifts on middle inserts. Linked lists trade away random access and extra pointer bytes to gain effortless O(1) pointer rewiring and dynamic growth.",
        "memoryTrick": "Array = fast read O(1), slow middle edit O(n), fixed size; Linked List = slow read O(n), fast pointer edit O(1), dynamic size.",
        "relatedQuestions": [
          "Q: Why cannot binary search run in O(log n) on a singly linked list? — Finding the middle node requires O(n) sequential traversal because linked lists lack O(1) random indexing.",
          "Q: When should you prefer an Array over a Linked List? — When size is known, frequent index lookups are needed, and memory overhead must be minimal."
        ]
      }
    },
    {
      "id": "dsa-3m-12",
      "number": 12,
      "marks": 3,
      "topic": "Unit 3: Trees and Graphs",
      "question": "Define: (i) Tree (ii) Binary tree (iii) Root node (iv) Leaf node",
      "answer": "![treeterms](/images/dsa/treeterms.png)\n\n1. **Tree:** A non-linear, acyclic, connected hierarchical data structure consisting of nodes linked by parent–child edges (a tree with `n` nodes always has `n - 1` edges).\n2. **Binary Tree:** A specialized tree in which every node has **at most 2 children** (0, 1, or 2), distinguished as its left child and right child.\n3. **Root Node:** The unique topmost starting node of a tree at level 0; it has no parent. In the figure, **A** is the root.\n4. **Leaf Node:** A terminal (external) node having zero children (degree 0). In the figure, **D, E, and F** are leaf nodes.",
      "studyGuide": {
        "concept": "A tree models real-world hierarchies like folder directories or org charts upside-down: the root sits at the top and branches grow downward without ever looping back into a cycle. Restricting each node to at most two children (left and right) makes binary trees simple to represent with two pointers.",
        "memoryTrick": "Tree edges = n − 1; Root = 0 parents (top); Leaf = 0 children (bottom); Binary = max 2 children.",
        "relatedQuestions": [
          "Q: Define Height, Depth, and Level of a tree — Depth/Level counts edges from root down to a node; Height counts edges on the longest path from a node down to a leaf.",
          "Q: Differentiate between Full, Complete, and Skewed binary trees — Full has 0 or 2 children per node; Complete fills every level left-to-right; Skewed chains along one side."
        ]
      }
    },
    {
      "id": "dsa-3m-13",
      "number": 13,
      "marks": 3,
      "topic": "Unit 3: Trees and Graphs",
      "question": "What is a Binary Search Tree (BST)? Construct a BST by inserting 50, 30, 70, 20, 40, 60.",
      "answer": "**Binary Search Tree (BST):**\n\nA BST is a binary tree obeying the ordering property at every node:\n- All keys in the **left subtree** are strictly smaller than the node's key.\n- All keys in the **right subtree** are strictly greater than the node's key.\n\n**Step-by-Step Construction for `50, 30, 70, 20, 40, 60`:**\n\n1. `50` becomes the root.\n2. `30 < 50` → left child of `50`.\n3. `70 > 50` → right child of `50`.\n4. `20 < 50`, `20 < 30` → left child of `30`.\n5. `40 < 50`, `40 > 30` → right child of `30`.\n6. `60 > 50`, `60 < 70` → left child of `70`.\n\n![bst1](/images/dsa/bst1.png)\n\n- **Search Complexity:** `O(log n)` balanced, `O(n)` skewed (Inorder check: `20, 30, 40, 50, 60, 70`).",
      "studyGuide": {
        "concept": "A BST embeds binary search directly inside a dynamic tree: every comparison lets you eliminate an entire half of the remaining tree without needing a contiguous sorted array. However, insertion order matters — sorted inputs create a one-sided skewed chain that degrades search to O(n).",
        "memoryTrick": "Less goes Left, Greater goes Right; always verify your drawn BST by reading Inorder — it MUST come out sorted!",
        "relatedQuestions": [
          "Q: What happens when already-sorted keys (10, 20, 30, 40) are inserted into a BST? — It degenerates into a right-skewed tree with height n − 1 and O(n) search time.",
          "Q: How is deletion handled in a BST when a node has two children? — Replace it with its Inorder Successor (smallest in right subtree) or Inorder Predecessor (largest in left subtree)."
        ]
      }
    },
    {
      "id": "dsa-3m-14",
      "number": 14,
      "marks": 3,
      "topic": "Unit 3: Trees and Graphs",
      "question": "Differentiate between BFS and DFS.",
      "answer": "BFS and DFS are core graph traversal algorithms, both taking `O(V + E)` time with an adjacency list:\n\n| Basis | BFS (Breadth-First Search) | DFS (Depth-First Search) |\n|---|---|---|\n| Strategy | Visits vertices level by level. | Goes as deep as possible, then backtracks. |\n| Data Structure | Uses a FIFO **Queue**. | Uses a LIFO **Stack** (or recursion). |\n| Shortest Path | Finds shortest path (fewest edges) in unweighted graphs. | Does not guarantee shortest path. |\n| Space | `O(V)` (grows with level width). | `O(V)` (grows with path depth). |\n| Applications | Shortest path, level-order traversal. | Cycle detection, topological sort, mazes. |",
      "studyGuide": {
        "concept": "BFS radiates outward like ripples in a pond, guaranteeing you reach any vertex via the fewest possible hops first. DFS plunges straight down one corridor until hitting a dead end and then backtracks, making it naturally suited for exploring cycles, dependencies, and backtracking puzzles.",
        "memoryTrick": "BFS = Broad/Level → Queue → Shortest hops; DFS = Deep/Backtrack → Stack/Recursion → Cycles.",
        "relatedQuestions": [
          "Q: Why do both BFS and DFS require a visited[] array? — Graphs can contain cycles; without tracking visited vertices, traversal would loop infinitely.",
          "Q: What is the time complexity of BFS/DFS using an adjacency matrix instead of an adjacency list? — O(V²), because every vertex scans an entire row of V entries."
        ]
      }
    },
    {
      "id": "dsa-3m-15",
      "number": 15,
      "marks": 3,
      "topic": "Unit 4: Hashing and File Structures",
      "question": "What is hashing? Explain hash table and hash function with an example.",
      "answer": "**Hashing:** A technique to map keys directly to array locations for `O(1)` average-case search, insertion, and deletion.\n\n**Hash Table:** A fixed-size array storing records/values at computed indices.\n\n**Hash Function:** A mathematical function `h(key)` that converts a key into a valid table index. Common division method: `h(key) = key % table_size`.\n\n**Example:** Table size = `10`, keys = `23, 45, 12, 37`:\n\n| Key | `h(key) = key % 10` | Index |\n|---|---|---|\n| `23` | `23 % 10` | `3` |\n| `45` | `45 % 10` | `5` |\n| `12` | `12 % 10` | `2` |\n| `37` | `37 % 10` | `7` |\n\n| Index | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |\n|---|---|---|---|---|---|---|---|---|---|---|\n| Value | - | - | 12 | 23 | - | 45 | - | 37 | - | - |",
      "studyGuide": {
        "concept": "Instead of comparing a key against elements one by one (O(n)) or splitting a sorted array (O(log n)), hashing calculates the exact shelf number directly from the key value itself. A good hash function spreads keys uniformly across slots to minimize collisions.",
        "memoryTrick": "Key → h(key) = key % m → Slot Index; average lookup is O(1), worst case (all collide) is O(n).",
        "relatedQuestions": [
          "Q: What properties make a good hash function? — Deterministic, fast O(1) computation, and uniform distribution across all buckets (prime table size helps).",
          "Q: What is load factor (α) in a hash table? — α = n / m (stored keys divided by table size); keeping α low minimizes collisions and preserves O(1) performance."
        ]
      }
    },
    {
      "id": "dsa-3m-16",
      "number": 16,
      "marks": 3,
      "topic": "Unit 4: Hashing and File Structures",
      "question": "Define field, record and file with a suitable example.",
      "answer": "In file organization, data follows the bottom-up hierarchy **Field → Record → File**:\n\n1. **Field:** The smallest meaningful unit of data representing one attribute (e.g., `Roll No`, `Name`, `Marks`).\n2. **Record:** A collection of logically related fields describing a single entity (e.g., `(101, Amit, 85)` is one student record, identified by a primary key like `Roll No`).\n3. **File:** A collection of related records stored together on secondary storage (e.g., a Student file).\n\n**Example (Student File):**\n\n| Roll No | Name | Marks |\n|---|---|---|\n| 101 | Amit | 85 |\n| 102 | Neha | 90 |\n| 103 | Ravi | 78 |\n\nHere each column is a **field**, each row is a **record**, and the entire table is a **file**.",
      "studyGuide": {
        "concept": "Secondary storage files mirror spreadsheet tables conceptually: a single cell attribute is a field, a complete horizontal row representing one person or item is a record, and the full table saved on disk is the file.",
        "memoryTrick": "Column = Field, Row = Record, Whole Table = File (F → R → F).",
        "relatedQuestions": [
          "Q: Differentiate between fixed-length and variable-length records — Fixed-length reserves identical bytes per record (fast offset calculation, some wasted space); variable-length saves space using delimiters/length prefixes.",
          "Q: What is a primary key in a file? — A unique field (like Roll No) that unambiguously identifies each record in the file."
        ]
      }
    },
    {
      "id": "dsa-3m-17",
      "number": 17,
      "marks": 3,
      "topic": "Unit 4: Hashing and File Structures",
      "question": "What is multi-key file organization? What are file access methods?",
      "answer": "**Multi-key File Organization:**\n\nAllows records to be searched using **more than one key field** (one primary key plus secondary keys) by maintaining multiple separate indexes.\n- Example: A Student file indexed by `Roll No` (primary key) and also by `Name` or `Department` (secondary keys).\n\n**File Access Methods:**\n\n1. **Sequential Access:** Reads records one by one from the start (`O(n)` search; ideal for batch processing).\n2. **Direct (Random) Access:** Jumps directly to a record via its computed/hashed address (`O(1)` average).\n3. **Indexed Access:** Searches an index table first to obtain the record's disk address, then jumps straight to it.",
      "studyGuide": {
        "concept": "A single primary index makes lookup by ID fast, but real queries often search by Name, City, or Department too. Multi-key organization adds secondary index tables pointing back to the main records, trading extra index maintenance on updates for fast multi-attribute search.",
        "memoryTrick": "3 Access Methods = S-D-I (Sequential = tape/one-by-one, Direct = jump by formula, Indexed = book index → page).",
        "relatedQuestions": [
          "Q: What is an inverted file in multi-key organization? — An index mapping each secondary key value to the list of record addresses matching that value.",
          "Q: What is the main trade-off of maintaining multiple indexes? — Faster read queries across multiple attributes, but slower insertions/deletions and extra storage space."
        ]
      }
    },
    {
      "id": "dsa-3m-18",
      "number": 18,
      "marks": 3,
      "topic": "Unit 5: Sorting and Searching Techniques",
      "question": "Explain radix sort with an example.",
      "answer": "**Radix Sort:**\n\nRadix sort is a **non-comparison, stable** sorting algorithm that sorts integers digit by digit from the Least Significant Digit (LSD: ones → tens → hundreds) using a stable bucket/counting pass for each digit.\n\n**Example:** Sort `23, 45, 12, 31, 54`\n\n| Pass | Sorted By | Digit Values | List After Pass |\n|---|---|---|---|\n| Start | Initial list | - | `23, 45, 12, 31, 54` |\n| 1 | Ones digit | `3, 5, 2, 1, 4` | `31, 12, 23, 54, 45` |\n| 2 | Tens digit | `3, 1, 2, 5, 4` | `12, 23, 31, 45, 54` |\n\n- **Sorted List:** `12, 23, 31, 45, 54`\n- **Complexity:** Time `O(d(n + k))`, Space `O(n + k)` (`d` = digits, `k = 10` base).",
      "studyGuide": {
        "concept": "Instead of comparing two full numbers against each other, radix sort distributes elements into 10 buckets (0–9) one digit column at a time. Because each pass is stable, numbers that tie on the tens digit keep the exact sorted order already established by their ones digit.",
        "memoryTrick": "Radix = LSD right-to-left (Ones → Tens → Hundreds); MUST use a stable sub-sort; Time = O(d(n + k)).",
        "relatedQuestions": [
          "Q: Why must the inner digit-sorting pass in Radix Sort be stable? — Without stability, sorting by the tens digit would scramble the already-correct order of the ones digit.",
          "Q: Can Radix Sort beat the O(n log n) comparison sorting lower bound? — Yes, for fixed-digit integers it runs in linear O(d(n + k)) time because it does not compare keys pairwise."
        ]
      }
    },
    {
      "id": "dsa-3m-19",
      "number": 19,
      "marks": 3,
      "topic": "Unit 5: Sorting and Searching Techniques",
      "question": "Differentiate between linear search and binary search.",
      "answer": "Linear Search and Binary Search are the two primary searching techniques with distinct preconditions and speeds:\n\n| Basis | Linear Search | Binary Search |\n|---|---|---|\n| Strategy | Scans elements sequentially one by one from index 0. | Compares key with middle element and halves search space. |\n| Precondition | Works on both sorted and unsorted lists. | List **must be sorted**. |\n| Data Structure | Works on arrays and linked lists alike. | Requires random-access structures (arrays). |\n| Best-Case Time | `O(1)` (element at index 0). | `O(1)` (element at middle). |\n| Worst-Case Time | `O(n)`. | `O(log n)`. |\n| Suitability | Best for small or unsorted datasets. | Best for large sorted datasets. |",
      "studyGuide": {
        "concept": "Linear search assumes nothing about order, so in the worst case it must inspect every single item. Binary search exploits sorted order to throw away 50% of the remaining candidates on every single comparison — turning 1,000,000 checks into at most 20.",
        "memoryTrick": "Linear = Any order, O(n); Binary = Sorted array only, O(log n) — both have O(1) best case and O(1) iterative space.",
        "relatedQuestions": [
          "Q: How many comparisons at most does binary search take on 1024 elements? — At most ⌊log₂(1024)⌋ + 1 = 11 comparisons (vs 1024 for linear search).",
          "Q: Why is mid = low + (high - low) / 2 safer than (low + high) / 2? — It prevents signed 32-bit integer overflow when low and high are large."
        ]
      }
    }
  ],
  "sixMarks": [
    {
      "id": "dsa-6m-1",
      "number": 1,
      "marks": 6,
      "topic": "Unit 1: Introduction to Data Structures",
      "question": "What is an array? Explain a linear (one-dimensional) array and its representation in memory with an example.",
      "answer": "**Array:**\n\nAn array is a linear, homogeneous data structure that stores a fixed-size collection of elements of the **same data type** in **contiguous (side-by-side) memory locations**. Every element is accessed directly in constant time using a zero-based integer index.\n\n**Linear (One-Dimensional) Array:**\n- Arranges elements along a single row/index dimension: `a[0], a[1], ..., a[n - 1]`.\n- **C++ Declaration & Initialization:** `int a[5] = {10, 20, 30, 40, 50};` reserves `5 × 4 = 20` consecutive bytes (assuming 4-byte `int`).\n\n**Memory Representation:**\n\nSuppose array `a[5]` starts at **Base Address = 1000** and each `int` occupies `w = 4` bytes:\n\n![array](/images/dsa/array.png)\n\n**Address Calculation Formula:**\n- General formula: `LOC(a[i]) = Base + w × (i − LB)`, where `w` = element size in bytes and `LB` = lower bound (`0` in C++).\n- For C++ (`LB = 0`): `LOC(a[i]) = Base + (i × w)`.\n\n| Element | Calculation | Memory Address | Stored Value |\n|---|---|---|---|\n| `a[0]` | `1000 + (0 × 4)` | `1000` | `10` |\n| `a[2]` | `1000 + (2 × 4)` | `1008` | `30` |\n| `a[3]` | `1000 + (3 × 4)` | `1012` | `40` |\n| `a[4]` | `1000 + (4 × 4)` | `1016` | `50` |\n\n**Time Complexity of Operations:**\n- Random Access (`a[i]`): `O(1)` | Traversal: `O(n)` | Unsorted Search: `O(n)` | Insertion/Deletion at middle: `O(n)` (requires shifting).\n\n**Advantages & Limitations:**\n- *Advantages:* Instant `O(1)` indexing, high CPU cache locality, zero extra pointer memory.\n- *Limitations:* Fixed compile-time size, expensive insertion/deletion in the middle, contiguous memory block required.",
      "studyGuide": {
        "concept": "An array gets its O(1) random access from simple multiplication: because every slot has identical byte width and sits right next to the previous one, the CPU jumps straight to a[i] using Base + i × size without touching elements 0 through i − 1.",
        "memoryTrick": "LOC(a[i]) = Base + w × (i − LB); in C++ LB = 0 so just Base + i × size.",
        "relatedQuestions": [
          "Q: Write the row-major and column-major address formulas for a 2D array A[m][n] — Row-major: Base + w × (i × n + j); Column-major: Base + w × (j × m + i) (for 0-based indexing).",
          "Q: Why is inserting at index 0 of an array O(n)? — All n existing elements must shift one slot right to keep memory contiguous.",
          "Q: Calculate the address of a[7] if Base = 2000 and sizeof(double) = 8 bytes — 2000 + (7 × 8) = 2056."
        ]
      }
    },
    {
      "id": "dsa-6m-2",
      "number": 2,
      "marks": 6,
      "topic": "Unit 1: Introduction to Data Structures",
      "question": "Explain linear search and binary search. Search 30 in the list 10, 20, 30, 40, 50 using binary search.",
      "answer": "**1. Linear Search:**\n\nLinear (sequential) search scans elements one by one from index `0` until the target `key` matches or the array ends. It works on both sorted and unsorted lists.\n\n**Algorithm (Linear Search):**\n1. Set `i = 0`.\n2. Repeat while `i < n`:\n   - If `a[i] == key`, return index `i` (Found) and stop.\n   - Increment `i = i + 1`.\n3. If the loop finishes without a match, report `\"Not Found\"`.\n\n**2. Binary Search:**\n\nBinary search works **only on a sorted array**. At every step, it compares `key` with the middle element and discards half of the remaining search range.\n\n**Algorithm (Binary Search):**\n1. Set `low = 0` and `high = n - 1`.\n2. Repeat while `low <= high`:\n   - Compute `mid = (low + high) / 2`.\n   - If `a[mid] == key`, return `mid` (Found) and stop.\n   - Else if `key < a[mid]`, set `high = mid - 1` (search left half).\n   - Else set `low = mid + 1` (search right half).\n3. If `low > high`, report `\"Not Found\"`.\n\n**Worked Example:** Search `key = 30` in `[10, 20, 30, 40, 50]` (`n = 5`)\n\n| Index | 0 | 1 | 2 | 3 | 4 |\n|---|---|---|---|---|---|\n| Value | 10 | 20 | 30 | 40 | 50 |\n\n| Step | `low` | `high` | `mid` | `a[mid]` | Comparison & Action |\n|---|---|---|---|---|---|\n| 1 | `0` | `4` | `(0 + 4) / 2 = 2` | `30` | `30 == 30` → **Found at index 2 (position 3)** |\n\n*(Note: If searching `40`, Step 1 sets `low = 3` since `40 > 30`, and Step 2 checks `mid = 3` → `a[3] == 40`, Found.)*\n\n**Complexity Comparison:**\n\n| Algorithm | Best Case | Average Case | Worst Case | Auxiliary Space |\n|---|---|---|---|---|\n| Linear Search | `O(1)` | `O(n)` | `O(n)` | `O(1)` |\n| Binary Search (Iterative) | `O(1)` | `O(log n)` | `O(log n)` | `O(1)` |",
      "studyGuide": {
        "concept": "Linear search checks candidates sequentially without needing any order. Binary search leverages sorted order as a decision oracle: knowing key > a[mid] mathematically proves key cannot exist anywhere in [low..mid], eliminating half the array in one step.",
        "memoryTrick": "Binary Search loop: while (low <= high), move high = mid − 1 if key < a[mid], else low = mid + 1.",
        "relatedQuestions": [
          "Q: What happens if binary search uses low < high instead of low <= high? — It can miss the target when the search range narrows down to a single element (low == high).",
          "Q: What is the space complexity of recursive vs iterative binary search? — Iterative uses O(1) space; recursive uses O(log n) call-stack space.",
          "Q: Trace binary search when searching for 25 (unsuccessful search) in [10, 20, 30, 40, 50] — low=0,high=4→mid=2(30); high=1→mid=0(10); low=1→mid=1(20); low=2>high=1 → Not Found."
        ]
      }
    },
    {
      "id": "dsa-6m-3",
      "number": 3,
      "marks": 6,
      "topic": "Unit 1: Introduction to Data Structures",
      "question": "Write a C++ program to search an element in an array using linear search.",
      "answer": "**Concept:**\n\nLinear search checks each array element sequentially from index `0` to `n - 1` against the target `key`, stopping immediately upon the first match.\n\n**C++ Program (Linear Search):**\n\n```cpp\n#include <iostream>\nusing namespace std;\n\nint main() {\n    int a[50], n, key, found = 0;\n\n    cout << \"Enter number of elements (1-50): \";\n    if (!(cin >> n) || n <= 0 || n > 50) {\n        cout << \"Invalid array size\" << endl;\n        return 1;\n    }\n\n    cout << \"Enter elements: \";\n    for (int i = 0; i < n; i++)\n        cin >> a[i];\n\n    cout << \"Enter element to search: \";\n    cin >> key;\n\n    for (int i = 0; i < n; i++) {\n        if (a[i] == key) {\n            cout << \"Element found at index \" << i\n                 << \" (position \" << i + 1 << \")\" << endl;\n            found = 1;\n            break;\n        }\n    }\n\n    if (found == 0)\n        cout << \"Element not found\" << endl;\n\n    return 0;\n}\n```\n\n**Sample Output:**\n\n```text\nEnter number of elements (1-50): 5\nEnter elements: 10 20 30 40 50\nEnter element to search: 40\nElement found at index 3 (position 4)\n```\n\n**Dry-Run Trace (`key = 40`):**\n\n| Iteration `i` | `a[i]` | `a[i] == 40?` | Action |\n|---|---|---|---|\n| `0` | `10` | No | Continue |\n| `1` | `20` | No | Continue |\n| `2` | `30` | No | Continue |\n| `3` | `40` | Yes | Print position `4`, `found = 1`, `break` |\n\n**Complexity Analysis:**\n- **Time Complexity:** Best `O(1)` (first index), Average `O(n)`, Worst `O(n)` (last index or absent).\n- **Space Complexity:** `O(1)` auxiliary space (excluding input array `O(n)`).",
      "studyGuide": {
        "concept": "Using a flag variable (found = 0) combined with break ensures two critical behaviors: the loop terminates early as soon as a match occurs, and \"Element not found\" prints only once after the entire array has been checked rather than on every mismatch.",
        "memoryTrick": "Linear search program = Input array → Loop 0..n−1 → if match set found=1 & break → after loop if (!found) print Not Found.",
        "relatedQuestions": [
          "Q: How would you modify the program to report all occurrences of a duplicate key? — Remove break, print every matching index, and increment a count variable.",
          "Q: What happens if you put \"else cout << Not found\" inside the for loop? — It falsely prints \"Not found\" on every non-matching element before reaching the target."
        ]
      }
    },
    {
      "id": "dsa-6m-4",
      "number": 4,
      "marks": 6,
      "topic": "Unit 1: Introduction to Data Structures",
      "question": "What is recursion? Write a C++ program to find the factorial of a number using recursion.",
      "answer": "**Recursion:**\n\nRecursion is a programming technique in which a function calls itself directly or indirectly to solve smaller subproblems of the same structure. Every valid recursive function has two essential parts:\n1. **Base Case:** A terminating condition that returns directly without further recursive calls (prevents infinite recursion / stack overflow).\n2. **Recursive Case:** Reduces the input toward the base case and invokes itself.\n\n**Call-Stack Trace for `fact(4)`:**\n- *Winding (calls pushed onto stack):* `fact(4) = 4 × fact(3) = 4 × 3 × fact(2) = 4 × 3 × 2 × fact(1)`\n- *Unwinding (results returned):* `fact(1) = 1 → fact(2) = 2 → fact(3) = 6 → fact(4) = 24`\n\n**C++ Program (Recursive Factorial):**\n\n```cpp\n#include <iostream>\nusing namespace std;\n\nlong long fact(int n) {\n    if (n == 0 || n == 1)        // Base condition\n        return 1;\n    return n * fact(n - 1);      // Recursive call\n}\n\nint main() {\n    int n;\n    cout << \"Enter a non-negative integer: \";\n    cin >> n;\n\n    if (n < 0) {\n        cout << \"Factorial is undefined for negative numbers.\" << endl;\n        return 1;\n    }\n\n    cout << \"Factorial = \" << fact(n) << endl;\n    return 0;\n}\n```\n\n**Sample Output:**\n\n```text\nEnter a non-negative integer: 5\nFactorial = 120\n```\n\n**Complexity & Properties:**\n- **Time Complexity:** `O(n)` — makes `n` recursive calls with `O(1)` multiplication each.\n- **Space Complexity:** `O(n)` — `n` activation records are held simultaneously on the call stack (iterative factorial achieves `O(1)` space).\n- **Applications:** Factorial, Fibonacci, Tower of Hanoi, tree/graph traversals, Divide & Conquer sorts.",
      "studyGuide": {
        "concept": "Each recursive call creates a fresh stack frame storing its own parameter n and return address. Computation pauses during the winding phase until the base case (n = 0 or 1) returns 1, after which frames pop one by one multiplying their saved n values.",
        "memoryTrick": "Recursion = Base Case (stop) + Smaller Subproblem (progress); Factorial: Time O(n), Stack Space O(n).",
        "relatedQuestions": [
          "Q: Differentiate between Direct and Indirect recursion — Direct: A() calls A(); Indirect: A() calls B() which calls A().",
          "Q: What is Tail Recursion? — A recursive call that is the very last operation in the function (no pending multiplication after return), allowing compilers to optimize stack space to O(1).",
          "Q: Why does calling fact(-3) without validation crash the program? — n decreases forever (-3, -4, -5...) and never hits the base case, causing Stack Overflow."
        ]
      }
    },
    {
      "id": "dsa-6m-5",
      "number": 5,
      "marks": 6,
      "topic": "Unit 1: Introduction to Data Structures",
      "question": "Explain the Tower of Hanoi problem. Show the steps for 3 disks.",
      "answer": "**Tower of Hanoi Problem:**\n\nTower of Hanoi is a classic recursive puzzle with **3 rods** — Source (`A`), Auxiliary (`B`), and Destination (`C`) — and `n` disks of distinct sizes initially stacked on rod `A` in decreasing size from bottom to top. The goal is to transfer all disks to rod `C` using rod `B`.\n\n**Rules:**\n1. Move only **one disk** at a time.\n2. Only the **topmost disk** on any rod may be moved.\n3. A **larger disk** can never be placed on top of a **smaller disk**.\n\n![hanoi](/images/dsa/hanoi.png)\n\n**Recursive Algorithm `TOH(n, src, aux, dest)`:**\n1. If `n == 1`, move Disk 1 directly from `src` to `dest` and return.\n2. Recursively move top `n - 1` disks from `src` to `aux` using `dest`: `TOH(n - 1, src, dest, aux)`.\n3. Move the largest `n`-th disk from `src` to `dest`.\n4. Recursively move `n - 1` disks from `aux` to `dest` using `src`: `TOH(n - 1, aux, src, dest)`.\n\n**Step-by-Step Moves for 3 Disks (`A` → `C` using `B`):**\n\n| Move | Disk | From → To | Rod States `A ; B ; C` |\n|---|---|---|---|\n| 1 | Disk 1 | `A → C` | `[3,2] ; [] ; [1]` |\n| 2 | Disk 2 | `A → B` | `[3] ; [2] ; [1]` |\n| 3 | Disk 1 | `C → B` | `[3] ; [2,1] ; []` |\n| 4 | Disk 3 | `A → C` | `[] ; [2,1] ; [3]` |\n| 5 | Disk 1 | `B → A` | `[1] ; [2] ; [3]` |\n| 6 | Disk 2 | `B → C` | `[1] ; [] ; [3,2]` |\n| 7 | Disk 1 | `A → C` | `[] ; [] ; [3,2,1]` |\n\n**Complexity Analysis:**\n- **Recurrence:** `T(n) = 2T(n - 1) + 1`, `T(1) = 1` → **Total Moves = `2ⁿ − 1`** (for `n = 3`: `2³ − 1 = 7`).\n- **Time Complexity:** `O(2ⁿ)` | **Space Complexity:** `O(n)` (maximum recursion depth).",
      "studyGuide": {
        "concept": "To free the biggest bottom disk (Disk n), you MUST first clear all n − 1 smaller disks onto the helper rod, move Disk n once to the destination, and then move those n − 1 disks on top of it. Each extra disk doubles the previous work plus one move, creating exponential 2ⁿ − 1 growth.",
        "memoryTrick": "3 steps: (n−1) Src→Aux, Disk n Src→Dest, (n−1) Aux→Dest; Moves = 2ⁿ − 1 (odd n starts Disk 1 to Dest C).",
        "relatedQuestions": [
          "Q: How many moves are required for 4 disks and 5 disks in Tower of Hanoi? — 4 disks: 2⁴ − 1 = 15 moves; 5 disks: 2⁵ − 1 = 31 moves.",
          "Q: Why is the space complexity O(n) even though time complexity is O(2ⁿ)? — Recursion branches are explored sequentially, so at most n stack frames exist simultaneously."
        ]
      }
    },
    {
      "id": "dsa-6m-6",
      "number": 6,
      "marks": 6,
      "topic": "Unit 2: Linked List, Stack and Queue",
      "question": "Write a C++ program to implement a stack using an array with PUSH, POP and DISPLAY operations.",
      "answer": "**Concept:**\n\nAn array-based stack uses a fixed array `stk[MAX]` and an integer `top` initialized to `-1` (empty). `PUSH` increments `top` and inserts, `POP` removes `stk[top]` and decrements `top`, and `DISPLAY` prints from `top` down to `0`.\n\n**C++ Program (Menu-Driven Array Stack):**\n\n```cpp\n#include <iostream>\nusing namespace std;\n#define MAX 5\n\nint stk[MAX], top = -1;\n\nvoid push(int x) {\n    if (top == MAX - 1)\n        cout << \"Stack Overflow\" << endl;\n    else {\n        stk[++top] = x;\n        cout << x << \" pushed\" << endl;\n    }\n}\n\nvoid pop() {\n    if (top == -1)\n        cout << \"Stack Underflow\" << endl;\n    else\n        cout << stk[top--] << \" popped\" << endl;\n}\n\nvoid display() {\n    if (top == -1)\n        cout << \"Stack is empty\" << endl;\n    else {\n        cout << \"Stack (top to bottom): \";\n        for (int i = top; i >= 0; i--)\n            cout << stk[i] << \" \";\n        cout << endl;\n    }\n}\n\nint main() {\n    int choice, x;\n    while (true) {\n        cout << \"1.Push 2.Pop 3.Display 4.Exit\\nChoice: \";\n        cin >> choice;\n        switch (choice) {\n            case 1: cout << \"Value: \"; cin >> x; push(x); break;\n            case 2: pop(); break;\n            case 3: display(); break;\n            case 4: return 0;\n            default: cout << \"Invalid choice\" << endl;\n        }\n    }\n}\n```\n\n**Sample Execution Trace:**\n\n```text\nChoice: 1 -> Value: 10 -> 10 pushed\nChoice: 1 -> Value: 20 -> 20 pushed\nChoice: 3 -> Stack (top to bottom): 20 10\nChoice: 2 -> 20 popped\n```\n\n**Complexity:** `PUSH`: `O(1)`, `POP`: `O(1)`, `DISPLAY`: `O(n)`, Space: `O(MAX)`.",
      "studyGuide": {
        "concept": "Using pre-increment stk[++top] = x ensures top advances before writing, while post-decrement stk[top--] reads the current element before shrinking top. Display iterates downward from top to 0 so the LIFO order is visible.",
        "memoryTrick": "Empty = (top == −1), Full = (top == MAX − 1); Push = ++top, Pop = top--.",
        "relatedQuestions": [
          "Q: How do you add a PEEK operation to this array stack program? — Check if (top == -1) print \"Empty\", else print stk[top] without changing top.",
          "Q: How can two stacks share a single array of size N efficiently? — Grow Stack 1 rightward from index 0 (top1 = -1) and Stack 2 leftward from N − 1 (top2 = N); Overflow only when top1 + 1 == top2."
        ]
      }
    },
    {
      "id": "dsa-6m-7",
      "number": 7,
      "marks": 6,
      "topic": "Unit 2: Linked List, Stack and Queue",
      "question": "What is a stack? Explain any three applications of stack.",
      "answer": "**Stack:**\n\nA stack is a linear data structure operating on the **LIFO (Last In, First Out)** principle, where insertion (`PUSH`) and deletion (`POP`) happen exclusively at one end called `top` in `O(1)` time.\n\n![stack](/images/dsa/stack.png)\n\n**Applications of Stack:**\n\n**1. Expression Conversion (Infix → Postfix / Prefix):**\n- Compilers convert human-readable infix expressions into parenthesis-free postfix or prefix form using an operator stack that enforces precedence and associativity.\n- *Example:* `A + B * C` → `A B C * +` (stack holds `+` until higher-precedence `*` finishes).\n\n**2. Postfix Expression Evaluation:**\n- Evaluates postfix expressions in a single `O(n)` left-to-right scan: operands are pushed, and each operator pops the top two operands, computes the result, and pushes it back.\n- *Example:* `2 3 4 * +` → `3 * 4 = 12`, then `2 + 12 = 14`.\n\n**3. Function Calls & Recursion (Call Stack):**\n- Whenever a function invokes another function (or itself), the CPU pushes an **activation record** (local variables, parameters, return address) onto the system call stack. When the function finishes, its frame is popped to resume the caller.\n\n**4. Undo/Redo, String Reversal & Backtracking:**\n- Text editors push user edits onto an undo stack so the latest change reverses first; browsers push visited URLs for the Back button; DFS and maze solvers use a stack to backtrack from dead ends.\n- *Example:* Pushing `\"DSA\"` (`D, S, A`) and popping yields `\"ASD\"`.\n\n**Complexity:** All core stack operations (`PUSH`, `POP`, `PEEK`, `isEmpty`) run in `O(1)` time.",
      "studyGuide": {
        "concept": "Any problem that needs \"most recent first\" behavior or temporary suspension of outer work while inner work completes naturally maps to a stack. Nested parentheses, nested function calls, and backtracking paths all open and close in strict LIFO order.",
        "memoryTrick": "4 Stack Apps = E-E-R-U (Expression conversion, Expression evaluation, Recursion/calls, Undo/Backtracking).",
        "relatedQuestions": [
          "Q: How does a stack check balanced parentheses like \"{[()]}\"? — Push opening brackets; for each closing bracket, pop and verify it matches the same bracket type; stack must be empty at the end.",
          "Q: How can Undo AND Redo both be implemented? — Use two stacks: Undo pops from undoStack and pushes onto redoStack; Redo pops from redoStack back to undoStack."
        ]
      }
    },
    {
      "id": "dsa-6m-8",
      "number": 8,
      "marks": 6,
      "topic": "Unit 2: Linked List, Stack and Queue",
      "question": "What is a linked list? Explain singly linked list and doubly linked list with diagrams. Write applications of linked list.",
      "answer": "**Linked List:**\n\nA linked list is a dynamic linear data structure composed of discrete **nodes** stored anywhere in heap memory and connected via pointers. A `head` pointer holds the address of the first node, and the last node's `next` pointer is `NULL`.\n\n**1. Singly Linked List (SLL):**\n- Each node contains **2 fields**: `data` and `next` (address of the next node).\n- Supports **unidirectional (forward-only)** traversal from `head` to `NULL`.\n- C++ node: `struct Node { int data; Node *next; };`\n\n![sll](/images/dsa/sll.png)\n\n**2. Doubly Linked List (DLL):**\n- Each node contains **3 fields**: `prev` (address of previous node), `data`, and `next` (address of next node).\n- Supports **bidirectional (forward and backward)** traversal; `head->prev = NULL` and `tail->next = NULL`.\n- C++ node: `struct DNode { DNode *prev; int data; DNode *next; };`\n\n![dll](/images/dsa/dll.png)\n\n**Singly vs Doubly Linked List:**\n\n| Feature | Singly Linked List | Doubly Linked List |\n|---|---|---|\n| Pointers per Node | 1 (`next`) — lower memory overhead. | 2 (`prev`, `next`) — extra pointer memory. |\n| Traversal | Forward only. | Both forward and backward. |\n| Deletion (given node ptr) | Needs predecessor (`O(n)` search). | Direct `O(1)` via `node->prev`. |\n\n**Applications of Linked Lists:**\n1. Implementing dynamic **Stacks**, **Queues**, and **Deques** without overflow limits.\n2. **Adjacency list** representation of sparse graphs and **chaining** in hash tables.\n3. **Music playlists**, **image viewers**, and **browser history** (Next/Previous via DLL).\n4. **Polynomial arithmetic** and dynamic memory allocation (free-block lists in OS).",
      "studyGuide": {
        "concept": "A singly linked list is a one-way chain where every link only knows who comes next, saving one pointer per node. Adding a prev pointer turns it into a doubly linked list so you can walk backward or unlink a known node in O(1), at the cost of extra memory and updating twice as many pointers.",
        "memoryTrick": "SLL = [data|next] (1-way, less RAM); DLL = [prev|data|next] (2-way, fast delete, more RAM).",
        "relatedQuestions": [
          "Q: What is a Circular Linked List? — A linked list whose last node points back to head instead of NULL, useful in round-robin CPU scheduling.",
          "Q: What are the advantages and disadvantages of Linked Lists over Arrays? — Pros: dynamic size, O(1) head insert/delete; Cons: no O(1) random access, extra pointer memory, poorer cache locality."
        ]
      }
    },
    {
      "id": "dsa-6m-9",
      "number": 9,
      "marks": 6,
      "topic": "Unit 2: Linked List, Stack and Queue",
      "question": "Write a C++ program to create a singly linked list and display its elements.",
      "answer": "**Concept:**\n\nTo build a singly linked list dynamically, each new node is allocated on the heap using `new`. Maintaining a `head` pointer (first node) and a `temp` tail pointer (last inserted node) lets us append each node in `O(1)`, yielding `O(n)` total creation time.\n\n**C++ Program (Create & Display Singly Linked List):**\n\n```cpp\n#include <iostream>\nusing namespace std;\n\nstruct Node {\n    int data;\n    Node *next;\n};\n\nint main() {\n    Node *head = NULL, *temp = NULL, *newNode = NULL;\n    int n;\n\n    cout << \"Enter number of nodes: \";\n    cin >> n;\n    if (n <= 0) {\n        cout << \"Empty list\" << endl;\n        return 0;\n    }\n\n    for (int i = 0; i < n; i++) {\n        newNode = new Node;\n        cout << \"Enter data for node \" << i + 1 << \": \";\n        cin >> newNode->data;\n        newNode->next = NULL;\n\n        if (head == NULL)\n            head = newNode;        // First node becomes head\n        else\n            temp->next = newNode;  // Attach after current tail\n        temp = newNode;            // Advance tail pointer\n    }\n\n    cout << \"Linked List: \";\n    temp = head;\n    while (temp != NULL) {\n        cout << temp->data << \" -> \";\n        temp = temp->next;\n    }\n    cout << \"NULL\" << endl;\n    return 0;\n}\n```\n\n**Sample Output:**\n\n```text\nEnter number of nodes: 3\nEnter data for node 1: 10\nEnter data for node 2: 20\nEnter data for node 3: 30\nLinked List: 10 -> 20 -> 30 -> NULL\n```\n\n**Link Trace:** `head → [10 | •] → [20 | •] → [30 | NULL]`\n\n**Complexity:** Creation: `O(n)` time (thanks to tail pointer `temp`) | Display: `O(n)` time | Space: `O(n)` heap memory.",
      "studyGuide": {
        "concept": "Beginners often forget the separate tail pointer (temp) and either overwrite head (losing earlier nodes) or re-walk from head every iteration (making creation O(n²)). Keeping temp parked on the last node links each new node in O(1), while head stays anchored at the start for display.",
        "memoryTrick": "3 pointers: head (anchor), temp (tail walker), newNode (fresh box) → set newNode->next = NULL first!",
        "relatedQuestions": [
          "Q: Why must we never move head directly during display? — Advancing head until NULL loses the address of the entire linked list, causing a memory leak.",
          "Q: Write a function to count nodes or search a key in a singly linked list — Traverse with temp = head while (temp != NULL), incrementing count or comparing temp->data == key in O(n) time."
        ]
      }
    },
    {
      "id": "dsa-6m-10",
      "number": 10,
      "marks": 6,
      "topic": "Unit 2: Linked List, Stack and Queue",
      "question": "Explain insertion at the beginning and deletion from the beginning in a singly linked list.",
      "answer": "In a singly linked list, both insertion and deletion at the beginning modify only the `head` pointer and require no traversal, running in `O(1)` time.\n\n**1. Insertion at the Beginning:**\n\n*Algorithm:*\n1. Allocate a new node: `newNode = new Node`.\n2. Assign `newNode->data = value`.\n3. Link new node to current first node: `newNode->next = head`. *(Works even when `head == NULL`.)*\n4. Update `head = newNode`.\n\n```cpp\nvoid insertBegin(Node *&head, int val) {\n    Node *newNode = new Node{val, head};\n    head = newNode;\n}\n```\n\n*Example:* Insert `5` into `10 → 20 → NULL`:\n- `newNode(5)->next` points to `10`; then `head` updates to `5`.\n- Result: `5 → 10 → 20 → NULL`.\n\n![sllins](/images/dsa/sllins.png)\n\n*(Critical order: always link `newNode->next = head` **before** setting `head = newNode`, otherwise the rest of the list is lost.)*\n\n**2. Deletion from the Beginning:**\n\n*Algorithm:*\n1. If `head == NULL`, print `\"List is empty (Underflow)\"` and stop.\n2. Save the first node: `temp = head`.\n3. Move `head` to the second node: `head = head->next`.\n4. Free old first node: `delete temp`.\n\n```cpp\nvoid deleteBegin(Node *&head) {\n    if (head == NULL) return;\n    Node *temp = head;\n    head = head->next;\n    delete temp;\n}\n```\n\n*Example:* Delete from `5 → 10 → 20 → NULL`:\n- `temp` stores node `5`, `head` moves to `10`, `delete temp` frees `5`.\n- Result: `10 → 20 → NULL`.\n\n**Complexity:** Both operations take `O(1)` time and `O(1)` auxiliary space.",
      "studyGuide": {
        "concept": "Pointer order is everything in linked lists. During insertion, connect the new node to the existing list BEFORE detaching head; during deletion, save a temporary copy of head BEFORE advancing head so you can safely free the old memory without leaking it.",
        "memoryTrick": "Insert Begin: \"Link new first, then move head\"; Delete Begin: \"Save temp, move head, delete temp\" — both O(1).",
        "relatedQuestions": [
          "Q: Compare complexity of insertion/deletion at the beginning vs end of a singly linked list (without tail pointer) — Beginning is O(1); End requires O(n) traversal to reach the last/second-last node.",
          "Q: What happens if you run deleteBegin on a 1-node list? — temp points to the single node, head becomes head->next (NULL), and temp is freed cleanly."
        ]
      }
    },
    {
      "id": "dsa-6m-11",
      "number": 11,
      "marks": 6,
      "topic": "Unit 3: Trees and Graphs",
      "question": "What is a graph? Explain the terms: Vertex, Edge, Degree, Path, Cycle and Adjacent node.",
      "answer": "**Graph:**\n\nA graph is a non-linear data structure consisting of a finite set of **vertices (nodes)** and a set of **edges (links)** connecting pairs of vertices. Formally, `G = (V, E)`, where `V` is the vertex set and `E` is the edge set. Graphs can be **undirected** (bidirectional edges) or **directed** (one-way edges), and **weighted** or **unweighted**.\n\n![graph1](/images/dsa/graph1.png)\n\n**Graph Terminology (with reference to the figure above):**\n\n1. **Vertex (Node):** A fundamental entity or point in a graph.\n   - *Example:* `V = {A, B, C, D, E}` (`|V| = 5`).\n2. **Edge (Arc):** A line connecting two vertices representing a relationship.\n   - *Example:* `E = {(A,B), (A,C), (B,D), (C,D), (D,E)}` (`|E| = 5`).\n3. **Degree:** The number of edges incident (connected) to a vertex in an undirected graph. (Directed graphs split this into *in-degree* and *out-degree*.)\n   - *Example:* `deg(D) = 3`, `deg(A) = deg(B) = deg(C) = 2`, `deg(E) = 1`.\n   - *Verification (Handshaking Lemma):* `Σ deg(v) = 2 + 2 + 2 + 3 + 1 = 10 = 2|E|`.\n4. **Path:** A sequence of vertices where each consecutive pair is connected by an edge.\n   - *Example:* `A → B → D → E` (path of length 3 edges).\n5. **Cycle:** A closed path of length ≥ 3 that starts and ends at the same vertex with no repeated intermediate vertices.\n   - *Example:* `A → B → D → C → A`.\n6. **Adjacent Nodes (Neighbors):** Two vertices directly joined by a single edge.\n   - *Example:* `A` and `B` are adjacent; `D` is adjacent to `B, C, E`; `A` and `D` are not adjacent.\n\n**Applications:** GPS navigation & road networks, social networks, computer network routing, and dependency graphs.",
      "studyGuide": {
        "concept": "A graph is the most general relational structure in computer science — unlike a tree, it has no mandatory root and freely allows cycles and multiple paths between two points. Every edge touches two endpoints, which is why summing all vertex degrees always equals exactly twice the edge count.",
        "memoryTrick": "G = (V, E); Handshaking Lemma: Σ deg(v) = 2|E| (use it in exams to double-check your degree counts!).",
        "relatedQuestions": [
          "Q: Differentiate between a Tree and a Graph — A tree is a connected acyclic graph with unique paths and n − 1 edges; a graph may be disconnected and contain cycles.",
          "Q: Define Connected Graph, Complete Graph, and Weighted Graph — Connected has a path between every pair; Complete links every pair (n(n−1)/2 edges); Weighted assigns numerical costs to edges."
        ]
      }
    },
    {
      "id": "dsa-6m-12",
      "number": 12,
      "marks": 6,
      "topic": "Unit 3: Trees and Graphs",
      "question": "Explain Inorder, Preorder and Postorder traversal of a binary tree with an example.",
      "answer": "**Binary Tree Traversal:**\n\nTree traversal is the systematic process of visiting every node in a binary tree **exactly once**. The three depth-first recursive traversals differ solely by when the **Root** is visited relative to its Left and Right subtrees.\n\n![trav](/images/dsa/trav.png)\n\n**1. Inorder Traversal (Left → Root → Right):**\n- *Algorithm:* (1) Traverse Left subtree, (2) Visit Root, (3) Traverse Right subtree.\n- *Trace on figure:* Left of `A` is subtree `B` (`D → B → E`), then Root `A`, then Right `C`.\n- **Output:** `D B E A C`\n- *Key Use:* Produces keys in ascending sorted order for a Binary Search Tree.\n\n**2. Preorder Traversal (Root → Left → Right):**\n- *Algorithm:* (1) Visit Root, (2) Traverse Left subtree, (3) Traverse Right subtree.\n- *Trace on figure:* Root `A`, then Left subtree `B` (`B → D → E`), then Right `C`.\n- **Output:** `A B D E C`\n- *Key Use:* Cloning/serializing a tree and generating prefix expressions.\n\n**3. Postorder Traversal (Left → Right → Root):**\n- *Algorithm:* (1) Traverse Left subtree, (2) Traverse Right subtree, (3) Visit Root.\n- *Trace on figure:* Left subtree `B` (`D → E → B`), then Right `C`, then Root `A`.\n- **Output:** `D E B C A`\n- *Key Use:* Safely freeing/deleting tree nodes bottom-up and evaluating postfix expression trees.\n\n**Summary & Complexity:**\n\n| Traversal | Order | Output (Figure) | Time | Space (Call Stack) |\n|---|---|---|---|---|\n| Inorder | `L – Root – R` | `D B E A C` | `O(n)` | `O(h)` |\n| Preorder | `Root – L – R` | `A B D E C` | `O(n)` | `O(h)` |\n| Postorder | `L – R – Root` | `D E B C A` | `O(n)` | `O(h)` |\n\n*(Where `h` is tree height: `O(log n)` balanced, `O(n)` skewed.)*",
      "studyGuide": {
        "concept": "All three recursive traversals walk the exact same outline around the tree — the only difference is whether you print a node on your first pass (Preorder, left side), second pass between children (Inorder, bottom), or final pass leaving it (Postorder, right side).",
        "memoryTrick": "Left ALWAYS precedes Right; only Root moves — PRE (first), IN (middle), POST (last).",
        "relatedQuestions": [
          "Q: Can a binary tree be uniquely reconstructed from Preorder and Inorder sequences? — Yes: Preorder gives the root first, and Inorder splits left vs right subtrees around that root.",
          "Q: What is Level-Order Traversal of the diagram tree? — A B C D E (visits level by level using a Queue, just like BFS)."
        ]
      }
    },
    {
      "id": "dsa-6m-13",
      "number": 13,
      "marks": 6,
      "topic": "Unit 3: Trees and Graphs",
      "question": "Construct a BST for 40, 20, 60, 10, 30 and write its Inorder, Preorder and Postorder traversal.",
      "answer": "**Binary Search Tree (BST) Property:**\n\nFor every node in a BST, all values in its **left subtree** are smaller and all values in its **right subtree** are greater (`Left < Root < Right`).\n\n**Step-by-Step Construction for `40, 20, 60, 10, 30`:**\n\n| Step | Key | Comparisons from Root | Placement |\n|---|---|---|---|\n| 1 | `40` | Tree is empty | `40` becomes **Root** |\n| 2 | `20` | `20 < 40` | Left child of `40` |\n| 3 | `60` | `60 > 40` | Right child of `40` |\n| 4 | `10` | `10 < 40`, `10 < 20` | Left child of `20` |\n| 5 | `30` | `30 < 40`, `30 > 20` | Right child of `20` |\n\n**Resulting BST:**\n\n![bst2](/images/dsa/bst2.png)\n\n**Tree Traversals:**\n\n1. **Inorder (Left – Root – Right):**\n   - Left of `40` → `10, 20, 30`; Root → `40`; Right of `40` → `60`.\n   - **Result:** `10, 20, 30, 40, 60` *(strictly ascending sorted order — verifies BST validity!)*.\n2. **Preorder (Root – Left – Right):**\n   - Root → `40`; Left subtree → `20, 10, 30`; Right subtree → `60`.\n   - **Result:** `40, 20, 10, 30, 60`.\n3. **Postorder (Left – Right – Root):**\n   - Left subtree → `10, 30, 20`; Right subtree → `60`; Root → `40`.\n   - **Result:** `10, 30, 20, 60, 40`.\n\n**Complexity Analysis:**\n- **BST Insertion/Search:** `O(log n)` average (balanced), `O(n)` worst case (skewed).\n- **Each Traversal:** `O(n)` time (visits every node once), `O(h)` space for recursion stack.",
      "studyGuide": {
        "concept": "Each new key enters at the root and follows a deterministic binary decision path (left if smaller, right if larger) until it lands in an empty NULL slot as a leaf. Checking that Inorder outputs sorted numbers acts as an automatic proof that no node was misplaced.",
        "memoryTrick": "Build rule: Compare from root each time (Less=Left, Greater=Right); sanity-check: BST Inorder MUST be sorted!",
        "relatedQuestions": [
          "Q: How do you find the minimum and maximum keys in a BST? — Follow left pointers to the leftmost node for min (10), and right pointers to the rightmost node for max (60) in O(h) time.",
          "Q: What does the BST look like if we delete 20 from this tree? — 20 has two children (10 and 30), so replace 20 with its inorder successor 30 (leaving 10 as left child of 30)."
        ]
      }
    },
    {
      "id": "dsa-6m-14",
      "number": 14,
      "marks": 6,
      "topic": "Unit 3: Trees and Graphs",
      "question": "Explain Breadth First Search (BFS) and Depth First Search (DFS) with an example.",
      "answer": "BFS and DFS are systematic algorithms to visit all reachable vertices of a graph while using a `visited[]` array to prevent revisiting nodes in cycles.\n\n![graph1](/images/dsa/graph1.png)\n\n*(Graph edges: `A–B, A–C, B–D, C–D, D–E`; neighbors visited in alphabetical order.)*\n\n**1. Breadth-First Search (BFS):**\n- Explores the graph **level by level** using a **FIFO Queue**: enqueue start vertex, mark visited, then repeatedly dequeue a vertex and enqueue all its unvisited neighbors.\n\n*BFS Trace starting from `A` (initial queue `[A]`):*\n\n| Step | Dequeue & Visit | Newly Enqueued Neighbors | Queue After Step |\n|---|---|---|---|\n| 1 | `A` | `B, C` | `B, C` |\n| 2 | `B` | `D` | `C, D` |\n| 3 | `C` | *(none — `A, D` visited)* | `D` |\n| 4 | `D` | `E` | `E` |\n| 5 | `E` | *(none)* | *Empty* |\n\n- **BFS Order:** `A → B → C → D → E`\n- *Applications:* Shortest path in unweighted graphs, level-order broadcasting, web crawlers.\n\n**2. Depth-First Search (DFS):**\n- Plunges **as deep as possible** along one branch using a **Stack (or recursion)**, backtracking only when a vertex has no unvisited neighbors.\n\n*DFS Trace starting from `A`:*\n\n| Step | Current Vertex | Action | Visited Sequence |\n|---|---|---|---|\n| 1 | `A` | Visit `A`, move to neighbor `B` | `A` |\n| 2 | `B` | Visit `B`, move to neighbor `D` | `A, B` |\n| 3 | `D` | Visit `D`, move to neighbor `C` | `A, B, D` |\n| 4 | `C` | Visit `C`, dead end → backtrack to `D` | `A, B, D, C` |\n| 5 | `E` | From `D`, visit unvisited neighbor `E` | `A, B, D, C, E` |\n\n- **DFS Order:** `A → B → D → C → E`\n- *Applications:* Cycle detection, topological sorting, connected components, maze solving.\n\n**Complexity (Adjacency List):** Both BFS and DFS run in `O(V + E)` time and `O(V)` space.",
      "studyGuide": {
        "concept": "Both algorithms visit every vertex once and inspect each edge at most twice (in an undirected graph), so both have O(V + E) time. The sole difference is the frontier container: a Queue explores closest rings first (BFS), while a Stack dives deep into the newest discovery first (DFS).",
        "memoryTrick": "BFS = Queue (wavefront: A→B,C→D→E); DFS = Stack (dive & backtrack: A→B→D→C, back to D→E).",
        "relatedQuestions": [
          "Q: Can BFS or DFS yield more than one valid traversal order for the same graph? — Yes, order depends on the sequence in which neighbors are listed (e.g., visiting C before B gives BFS A C B D E).",
          "Q: How do you traverse a disconnected graph with BFS/DFS? — Wrap the traversal in an outer loop over all vertices 0..V−1, starting a fresh BFS/DFS from every unvisited vertex."
        ]
      }
    },
    {
      "id": "dsa-6m-15",
      "number": 15,
      "marks": 6,
      "topic": "Unit 3: Trees and Graphs",
      "question": "What is a graph? Explain adjacency list representation of a graph with an example.",
      "answer": "**Graph:**\n\nA graph `G = (V, E)` is a non-linear data structure composed of vertices `V` and edges `E` linking vertex pairs. To process graphs programmatically, edges are stored using either an **Adjacency Matrix** or an **Adjacency List**.\n\n**Adjacency List Representation:**\n- Uses an array of size `|V|`, where each entry `Adj[u]` stores the head pointer of a **linked list** containing all vertices directly adjacent to vertex `u`.\n- In an **undirected graph**, each edge `(u, v)` appears twice (once in `u`'s list and once in `v`'s list), requiring `2|E|` list nodes total. In a **directed graph**, it appears once (`|E|` nodes).\n\n**Example Graph:**\n\n![graph1](/images/dsa/graph1.png)\n\n**Adjacency List Diagram & Table:**\n\n![adjlist](/images/dsa/adjlist.png)\n\n| Vertex | Linked List of Adjacent Vertices | Degree |\n|---|---|---|\n| `A` | `B → C → NULL` | `2` |\n| `B` | `A → D → NULL` | `2` |\n| `C` | `A → D → NULL` | `2` |\n| `D` | `B → C → E → NULL` | `3` |\n| `E` | `D → NULL` | `1` |\n\n*(Total list nodes = `2 + 2 + 2 + 3 + 1 = 10 = 2|E|`.)*\n\n**Complexity & Comparison vs Adjacency Matrix:**\n\n| Operation | Adjacency List | Adjacency Matrix |\n|---|---|---|\n| Space Complexity | `O(V + E)` (ideal for sparse graphs) | `O(V²)` (wastes memory if sparse) |\n| Add Edge | `O(1)` (insert at list head) | `O(1)` |\n| Check if Edge `(u, v)` Exists | `O(deg(u))` | `O(1)` |\n| Traverse All Neighbors | `O(deg(u))` → BFS/DFS in `O(V + E)` | `O(V)` → BFS/DFS in `O(V²)` |\n\n**Advantages:** Memory-efficient for sparse graphs, fast neighbor iteration.\n**Limitation:** Checking whether a specific edge `(u, v)` exists takes `O(deg(u))` rather than `O(1)`.",
      "studyGuide": {
        "concept": "An adjacency matrix reserves V × V cells even if most vertex pairs have no edge, wasting huge RAM on real-world sparse graphs like social or road networks. An adjacency list stores ONLY the edges that actually exist, cutting storage and BFS/DFS time from O(V²) down to O(V + E).",
        "memoryTrick": "Adjacency List = Sparse graphs, O(V + E) space, 2|E| nodes undirected (|E| directed); Matrix = Dense graphs, O(V²) space, O(1) edge check.",
        "relatedQuestions": [
          "Q: How is a weighted graph represented in an adjacency list? — Store pairs (neighbor, weight) inside each linked-list node instead of just the neighbor label.",
          "Q: Write the adjacency matrix for the same 5-vertex graph — A 5×5 symmetric 0/1 matrix with 1s at (A,B), (A,C), (B,D), (C,D), (D,E) and their mirrors."
        ]
      }
    },
    {
      "id": "dsa-6m-16",
      "number": 16,
      "marks": 6,
      "topic": "Unit 4: Hashing and File Structures",
      "question": "What is a collision in hashing? Explain collision resolution techniques with examples.",
      "answer": "**Collision in Hashing:**\n\nA **collision** occurs when two distinct keys produce the same hash index: `h(k₁) = h(k₂)` for `k₁ ≠ k₂`.\n- *Example (`h(k) = k % 10`):* `h(25) = 5` and `h(35) = 5` — both map to bucket `5`.\n\n**Collision Resolution Techniques:**\n\n**A. Open Addressing (Closed Hashing):** All colliding keys are stored inside the hash table itself by probing alternate slots.\n\n**1. Linear Probing:** Checks slots sequentially using `h'(k, i) = (h(k) + i) % m` for `i = 0, 1, 2, ...`.\n- *Example (size `m = 10`, keys `25, 35, 45, 12`):* `25 → 5`; `35 → 5` full → `6`; `45 → 5, 6` full → `7`; `12 → 2`.\n\n| Index | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |\n|---|---|---|---|---|---|---|---|---|---|---|\n| Value | - | - | 12 | - | - | 25 | 35 | 45 | - | - |\n\n- *Drawback:* Causes **primary clustering** (long contiguous filled runs degrade lookup).\n\n**2. Quadratic Probing:** Probes at squared offsets `h'(k, i) = (h(k) + i²) % m` (`+1, +4, +9, ...`).\n- *Example (`25, 35, 45`):* `25 → 5`; `35 → (5 + 1²) % 10 = 6`; `45 → (5 + 2²) % 10 = 9`.\n- Reduces primary clustering (may still exhibit secondary clustering).\n\n**3. Double Hashing:** Uses a second non-zero hash function `h₂(k)` as step size: `h'(k, i) = (h₁(k) + i × h₂(k)) % m`.\n- *Example (`h₁(k) = k % 10`, `h₂(k) = 7 − (k % 7)`):* `35` collides at `5` with `h₂(35) = 7` → `(5 + 7) % 10 = 2`. Eliminates both primary and secondary clustering.\n\n**B. Separate Chaining (Open Hashing):**\n\n**4. Chaining:** Each table index holds a linked list storing all keys hashing to that bucket (works even when load factor `α = n/m > 1`, no clustering).\n\n![chain](/images/dsa/chain.png)\n\n**Complexity:** Average `O(1)` search/insert when load factor `α` is low; worst case `O(n)` if all keys collide.",
      "studyGuide": {
        "concept": "Collisions are unavoidable whenever the key universe exceeds table size (Pigeonhole Principle). Open addressing keeps everything inside one array by hopping to alternate empty slots, while separate chaining hangs a linked list off each bucket so colliding items coexist without displacing unrelated buckets.",
        "memoryTrick": "Open Addressing probes: Linear (+i), Quadratic (+i²), Double Hashing (+i·h₂(k)); Chaining = Array of Linked Lists.",
        "relatedQuestions": [
          "Q: What is the difference between Primary Clustering and Secondary Clustering? — Primary: keys with different initial hashes merge into one long block (Linear Probing); Secondary: keys with the same initial hash follow the exact same probe sequence (Quadratic Probing).",
          "Q: Why is deletion tricky in Open Addressing? — Simply clearing a slot breaks probe chains for later keys; a special \"DELETED\" (tombstone) marker must be stored instead."
        ]
      }
    },
    {
      "id": "dsa-6m-17",
      "number": 17,
      "marks": 6,
      "topic": "Unit 4: Hashing and File Structures",
      "question": "What is file organization? Explain sequential, indexed and relative (random) file organization.",
      "answer": "**File Organization:**\n\nFile organization defines how records are logically arranged and physically stored on secondary storage to optimize retrieval speed, updates, and disk utilization.\n\n**1. Sequential File Organization:**\n- Records are stored contiguously one after another in arrival or sorted primary-key order (e.g., `Roll No`).\n- Searching requires linear scanning from the first record (`O(n)`).\n\n![seqfile](/images/dsa/seqfile.png)\n\n- *Pros/Cons:* Simple and fast for batch processing; slow random lookup and costly insertions.\n- *Uses:* Payroll processing, monthly billing, report generation.\n\n**2. Indexed File Organization:**\n- Maintains a separate **Index Table** of `(Key, Disk Address)` entries alongside the data file.\n- Searching locates the key in the compact index (e.g., binary search / B-tree) and jumps directly to the record address.\n\n![indexfile](/images/dsa/indexfile.png)\n\n- *Pros/Cons:* Supports both fast random and ordered sequential access; adds index storage and update overhead.\n- *Uses:* Library systems, student/employee databases.\n\n**3. Relative (Direct / Random) File Organization:**\n- Computes each record's physical slot directly from its key using a **hash function** or address formula (`O(1)` average access).\n- *Pros/Cons:* Fastest single-record lookup; needs collision handling and is poor for range queries.\n- *Uses:* Banking accounts, railway/airline reservations.\n\n**Comparison Summary:**\n\n| Type | Access | Search | Best Use |\n|---|---|---|---|\n| Sequential | Sequential | `O(n)` | Batch processing |\n| Indexed | Direct & Sequential | `O(log n)` | Mixed DB queries |\n| Relative | Direct only | `O(1)` avg | Real-time lookup |",
      "studyGuide": {
        "concept": "Choosing file organization is choosing a disk-access strategy: Sequential shines when you read 100% of records in bulk, Relative/Direct shines when you want instant O(1) jumps to one exact record by ID, and Indexed bridges both worlds like the index at the back of a textbook.",
        "memoryTrick": "Sequential = read every page (payroll); Indexed = check book index first (library); Relative = hash directly to locker # (bank/railway).",
        "relatedQuestions": [
          "Q: What is ISAM (Indexed Sequential Access Method)? — Stores records sequentially in blocks plus a multi-level index so both sequential scans and fast random lookups work cleanly.",
          "Q: Compare dense index vs sparse index — Dense has an index entry for every record; sparse has one entry per disk block (less space, requires sorted file)."
        ]
      }
    },
    {
      "id": "dsa-6m-18",
      "number": 18,
      "marks": 6,
      "topic": "Unit 5: Sorting and Searching Techniques",
      "question": "Explain insertion sort with an example. Sort 25, 12, 40, 5, 18 and show each pass.",
      "answer": "**Insertion Sort:**\n\nInsertion sort divides the list into a **sorted left subarray** (initially index `0`) and an **unsorted right subarray**. In each pass, it picks the next unsorted element (`key`), shifts all larger sorted elements one position to the right, and inserts `key` into its correct spot — just like arranging playing cards in hand.\n\n**Algorithm:**\n1. For `i = 1` to `n - 1`:\n   - Set `key = a[i]` and `j = i - 1`.\n   - While `j >= 0` and `a[j] > key`:\n     - Shift right: `a[j + 1] = a[j]`.\n     - Decrement `j = j - 1`.\n   - Place `a[j + 1] = key`.\n\n**Pass-by-Pass Dry Run:** Sort `25, 12, 40, 5, 18` (`n = 5`)\n\n| Pass | `key` | Action / Shifts | Array State `[Sorted] [Unsorted]` |\n|---|---|---|---|\n| Start | - | First element `25` is sorted | `[25] [12, 40, 5, 18]` |\n| 1 | `12` | Shift `25` right; insert `12` at index `0` | `[12, 25] [40, 5, 18]` |\n| 2 | `40` | `25 < 40` (no shift needed) | `[12, 25, 40] [5, 18]` |\n| 3 | `5` | Shift `40, 25, 12` right; insert `5` at index `0` | `[5, 12, 25, 40] [18]` |\n| 4 | `18` | Shift `40, 25` right; insert `18` after `12` | `[5, 12, 18, 25, 40]` |\n\n- **Final Sorted List:** `5, 12, 18, 25, 40`.\n\n**Complexity & Properties:**\n- **Time Complexity:** Best Case `O(n)` (already sorted — 0 shifts), Average Case `O(n²)`, Worst Case `O(n²)` (reverse sorted).\n- **Space Complexity:** `O(1)` (in-place).\n- **Properties:** **Stable** (preserves relative order of equal keys), **Adaptive** (fast on nearly sorted arrays), and **Online** (sorts data as it arrives).",
      "studyGuide": {
        "concept": "After pass i, the first i + 1 elements are always sorted among themselves. Because the inner while-loop stops immediately once a[j] <= key, already-sorted or nearly-sorted arrays finish in linear O(n) time — making insertion sort the go-to base case inside hybrid sorts like Timsort and Introsort.",
        "memoryTrick": "Playing cards: pick key = a[i], shift bigger elements right, drop key at a[j + 1]; Best O(n), Worst O(n²), Stable, In-place.",
        "relatedQuestions": [
          "Q: How many comparisons does Insertion Sort make on an already-sorted array of n elements? — Exactly n − 1 comparisons and 0 shifts (O(n) best case).",
          "Q: Why is Insertion Sort preferred over Selection Sort for nearly sorted data? — Insertion Sort adapts in O(n) time, whereas Selection Sort still performs O(n²) comparisons."
        ]
      }
    },
    {
      "id": "dsa-6m-19",
      "number": 19,
      "marks": 6,
      "topic": "Unit 5: Sorting and Searching Techniques",
      "question": "Write a C++ program to sort an array using insertion sort.",
      "answer": "**Logic:**\n\nStarting from index `1`, each element `key = a[i]` is inserted into its proper place inside the already-sorted prefix `a[0..i - 1]` by shifting greater elements one slot to the right.\n\n**C++ Program (Insertion Sort):**\n\n```cpp\n#include <iostream>\nusing namespace std;\n\nint main() {\n    int a[50], n, i, j, key;\n\n    cout << \"Enter number of elements (1-50): \";\n    if (!(cin >> n) || n <= 0 || n > 50) {\n        cout << \"Invalid array size\" << endl;\n        return 1;\n    }\n\n    cout << \"Enter elements: \";\n    for (i = 0; i < n; i++)\n        cin >> a[i];\n\n    for (i = 1; i < n; i++) {\n        key = a[i];\n        j = i - 1;\n        while (j >= 0 && a[j] > key) {\n            a[j + 1] = a[j];    // Shift larger element right\n            j--;\n        }\n        a[j + 1] = key;         // Insert key in sorted position\n    }\n\n    cout << \"Sorted array: \";\n    for (i = 0; i < n; i++)\n        cout << a[i] << \" \";\n    cout << endl;\n    return 0;\n}\n```\n\n**Sample Input & Output:**\n\n```text\nEnter number of elements (1-50): 5\nEnter elements: 25 12 40 5 18\nSorted array: 5 12 18 25 40\n```\n\n**Quick Trace (`25, 12, 40, 5, 18`):**\n- `i = 1 (key = 12)` → `12, 25, 40, 5, 18`\n- `i = 2 (key = 40)` → `12, 25, 40, 5, 18`\n- `i = 3 (key = 5)` → `5, 12, 25, 40, 18`\n- `i = 4 (key = 18)` → `5, 12, 18, 25, 40`\n\n**Complexity:** Best `O(n)`, Average/Worst `O(n²)` time; `O(1)` auxiliary space (in-place & stable).",
      "studyGuide": {
        "concept": "Notice the strict condition a[j] > key (not >=): using strictly greater keeps equal elements in their original relative order, preserving stability. Checking j >= 0 BEFORE a[j] > key relies on C++ short-circuiting so a[-1] is never accessed out of bounds.",
        "memoryTrick": "Loop i from 1 to n−1 → key = a[i], j = i−1 → while (j >= 0 && a[j] > key) shift right → a[j+1] = key.",
        "relatedQuestions": [
          "Q: How do you modify this program to sort in descending order? — Change the while condition from a[j] > key to a[j] < key.",
          "Q: What bug happens if you write while (a[j] > key && j >= 0)? — When j reaches -1, a[-1] is evaluated first, causing out-of-bounds memory access."
        ]
      }
    },
    {
      "id": "dsa-6m-20",
      "number": 20,
      "marks": 6,
      "topic": "Unit 5: Sorting and Searching Techniques",
      "question": "Explain selection sort with an example. Sort 30, 10, 50, 20, 40 and show each pass.",
      "answer": "**Selection Sort:**\n\nSelection sort repeatedly divides the list into a **sorted left part** and an **unsorted right part**. In each pass, it scans the entire unsorted subarray to find the **smallest element** and swaps it into the front position of the unsorted region.\n\n**Algorithm:**\n1. For `i = 0` to `n - 2`:\n   - Set `minIdx = i`.\n   - For `j = i + 1` to `n - 1`:\n     - If `a[j] < a[minIdx]`, set `minIdx = j`.\n   - If `minIdx != i`, swap `a[i]` and `a[minIdx]`.\n\n**Pass-by-Pass Dry Run:** Sort `30, 10, 50, 20, 40` (`n = 5`)\n\n| Pass | Unsorted Range | Smallest Found | Swap Performed | Array After Pass |\n|---|---|---|---|---|\n| Start | `[30, 10, 50, 20, 40]` | - | - | `30, 10, 50, 20, 40` |\n| 1 (`i=0`) | `[30, 10, 50, 20, 40]` | `10` (idx `1`) | `a[0] ↔ a[1]` (`30 ↔ 10`) | `10, 30, 50, 20, 40` |\n| 2 (`i=1`) | `[30, 50, 20, 40]` | `20` (idx `3`) | `a[1] ↔ a[3]` (`30 ↔ 20`) | `10, 20, 50, 30, 40` |\n| 3 (`i=2`) | `[50, 30, 40]` | `30` (idx `3`) | `a[2] ↔ a[3]` (`50 ↔ 30`) | `10, 20, 30, 50, 40` |\n| 4 (`i=3`) | `[50, 40]` | `40` (idx `4`) | `a[3] ↔ a[4]` (`50 ↔ 40`) | `10, 20, 30, 40, 50` |\n\n- **Final Sorted List:** `10, 20, 30, 40, 50`.\n\n**Complexity & Properties:**\n- **Time Complexity:** Best = Average = Worst = `O(n²)` — always performs `n(n − 1) / 2` comparisons regardless of input order.\n- **Space Complexity:** `O(1)` (in-place).\n- **Properties:** **Not stable** (long-distance swaps can reorder equal keys), **not adaptive**, performs **at most `n - 1` swaps** (useful when memory writes/EEPROM writes are expensive).",
      "studyGuide": {
        "concept": "Selection sort invests maximum effort comparing elements so it can spend minimum effort writing to memory — doing at most one swap per pass. Even if the array is already sorted, it has no early exit and must still verify the minimum across all remaining elements.",
        "memoryTrick": "Selection = \"Select min index, 1 swap per pass\" → always O(n²) comparisons, at most n − 1 swaps, Unstable, In-place.",
        "relatedQuestions": [
          "Q: Give an example proving standard Selection Sort is unstable — On [4a, 4b, 2], Pass 1 swaps 4a with 2 giving [2, 4b, 4a], reversing the order of 4a and 4b.",
          "Q: Compare total swaps in Selection Sort vs Insertion Sort in the worst case — Selection Sort performs at most n − 1 swaps (O(n) writes), whereas Insertion Sort performs O(n²) shifts."
        ]
      }
    },
    {
      "id": "dsa-6m-21",
      "number": 21,
      "marks": 6,
      "topic": "Unit 5: Sorting and Searching Techniques",
      "question": "Write a C++ program to sort an array using selection sort.",
      "answer": "**Logic:**\n\nFor each position `i` from `0` to `n - 2`, scan `j = i + 1` to `n - 1` to record the index `minIdx` of the smallest element, then swap `a[i]` with `a[minIdx]`.\n\n**C++ Program (Selection Sort):**\n\n```cpp\n#include <iostream>\nusing namespace std;\n\nint main() {\n    int a[50], n, i, j, minIdx, temp;\n\n    cout << \"Enter number of elements (1-50): \";\n    if (!(cin >> n) || n <= 0 || n > 50) {\n        cout << \"Invalid array size\" << endl;\n        return 1;\n    }\n\n    cout << \"Enter elements: \";\n    for (i = 0; i < n; i++)\n        cin >> a[i];\n\n    for (i = 0; i < n - 1; i++) {\n        minIdx = i;\n        for (j = i + 1; j < n; j++) {\n            if (a[j] < a[minIdx])\n                minIdx = j;          // Track index of smallest value\n        }\n        if (minIdx != i) {           // Swap only if needed\n            temp = a[i];\n            a[i] = a[minIdx];\n            a[minIdx] = temp;\n        }\n    }\n\n    cout << \"Sorted array: \";\n    for (i = 0; i < n; i++)\n        cout << a[i] << \" \";\n    cout << endl;\n    return 0;\n}\n```\n\n**Sample Input & Output:**\n\n```text\nEnter number of elements (1-50): 5\nEnter elements: 30 10 50 20 40\nSorted array: 10 20 30 40 50\n```\n\n**Quick Trace (`30, 10, 50, 20, 40`):**\n- `i = 0`: `minIdx = 1 (10)` → `10, 30, 50, 20, 40`\n- `i = 1`: `minIdx = 3 (20)` → `10, 20, 50, 30, 40`\n- `i = 2`: `minIdx = 3 (30)` → `10, 20, 30, 50, 40`\n- `i = 3`: `minIdx = 4 (40)` → `10, 20, 30, 40, 50`\n\n**Complexity:** Time `O(n²)` in Best, Average, and Worst cases; Auxiliary Space `O(1)`.",
      "studyGuide": {
        "concept": "Tracking the index minIdx instead of swapping inside the inner loop is what distinguishes true Selection Sort from naive swap-on-every-comparison loops. Adding if (minIdx != i) avoids pointless self-swaps when a[i] is already the smallest.",
        "memoryTrick": "Outer i = 0..n−2, Inner j = i+1..n−1 updates minIdx, single swap AFTER inner loop.",
        "relatedQuestions": [
          "Q: Why does the outer loop stop at n − 2 (i < n - 1) instead of n − 1? — Once the first n − 1 elements are placed in sorted order, the last remaining element is automatically the largest.",
          "Q: How do you modify this program for descending order? — Change a[j] < a[minIdx] to a[j] > a[maxIdx] to pick the largest remaining element each pass."
        ]
      }
    },
    {
      "id": "dsa-6m-22",
      "number": 22,
      "marks": 6,
      "topic": "Unit 5: Sorting and Searching Techniques",
      "question": "Explain merge sort with an example.",
      "answer": "**Merge Sort:**\n\nMerge sort is a classic **Divide and Conquer**, stable sorting algorithm that recursively splits a list into halves until single-element sublists remain, then merges adjacent sorted sublists in linear time.\n\n**Algorithm:**\n1. **Divide:** If `low < high`, find `mid = (low + high) / 2`.\n2. **Conquer:** Recursively sort left half `mergeSort(a, low, mid)` and right half `mergeSort(a, mid + 1, high)`.\n3. **Combine (Merge):** Use two pointers comparing the front elements of both sorted halves, copying the smaller value into a temporary array, and copying back to `a[low..high]`.\n\n**Worked Example:** Sort `38, 27, 43, 3, 9, 82`\n\n![merge](/images/dsa/merge.png)\n\n| Phase | Step | Subarrays |\n|---|---|---|\n| **Divide 1** | Split in half | `[38, 27, 43]` and `[3, 9, 82]` |\n| **Divide 2** | Split further | `[38]`, `[27, 43]` and `[3]`, `[9, 82]` |\n| **Divide 3** | Base singletons | `[38]`, `[27]`, `[43]`, `[3]`, `[9]`, `[82]` |\n| **Merge 1** | Merge pairs | `[27, 43]` and `[9, 82]` |\n| **Merge 2** | Merge triples | `[27, 38, 43]` and `[3, 9, 82]` |\n| **Merge 3** | Final merge | `[3, 9, 27, 38, 43, 82]` |\n\n- **Final Sorted List:** `3, 9, 27, 38, 43, 82`.\n\n**Complexity & Properties:**\n- **Recurrence:** `T(n) = 2T(n/2) + O(n)` → **Time Complexity:** `O(n log n)` in **Best, Average, and Worst cases**.\n- **Space Complexity:** `O(n)` auxiliary space for the temporary merge array (not in-place).\n- **Properties & Uses:** **Stable**, predictable worst-case speed; ideal for **external sorting** (large disk files) and **sorting linked lists** (where merging needs `O(1)` extra pointers).",
      "studyGuide": {
        "concept": "Splitting an array in half takes log₂ n levels, and at every level merging all pairs touches each of the n elements exactly once (O(n) work per level), guaranteeing n log n performance no matter how scrambled or reverse-sorted the input is. The trade-off is needing an O(n) helper array during merging.",
        "memoryTrick": "Divide to size 1 → Merge sorted pairs; ALWAYS O(n log n) time, O(n) extra space, Stable.",
        "relatedQuestions": [
          "Q: Compare Merge Sort vs Quick Sort — Merge Sort guarantees O(n log n) worst case and is stable but needs O(n) space; Quick Sort is in-place (O(log n) stack) and faster in practice, but degrades to O(n²) worst case.",
          "Q: Why is Merge Sort ideal for sorting Linked Lists? — Merging linked lists just rewires next pointers without needing an O(n) auxiliary array or random indexing."
        ]
      }
    },
    {
      "id": "dsa-6m-23",
      "number": 23,
      "marks": 6,
      "topic": "Unit 5: Sorting and Searching Techniques",
      "question": "Explain quick sort with an example.",
      "answer": "**Quick Sort:**\n\nQuick sort is an in-place **Divide and Conquer** sorting algorithm that selects a **pivot** element and partitions the remaining elements into two subarrays — elements smaller than the pivot on its left and elements greater than the pivot on its right — placing the pivot in its final sorted position.\n\n**Algorithm:**\n1. **Base Case:** If `low >= high`, return (subarray of size 0 or 1 is already sorted).\n2. **Partition:** Choose a pivot (here, the first element `a[low]`), rearrange so all elements `<= pivot` sit left of index `p` and all elements `> pivot` sit right of `p`, placing `pivot` at `a[p]`.\n3. **Conquer:** Recursively apply `quickSort(a, low, p - 1)` and `quickSort(a, p + 1, high)`.\n\n**Worked Example:** Sort `30, 10, 50, 20, 40` (first element as pivot)\n\n| Step | Active Subarray | Pivot | Left (`< pivot`) | Right (`> pivot`) | After Partition |\n|---|---|---|---|---|---|\n| 1 | `[30, 10, 50, 20, 40]` | `30` | `[10, 20]` | `[50, 40]` | `[10, 20]` **`30`** `[50, 40]` |\n| 2 | `[10, 20]` | `10` | `[]` | `[20]` | **`10`** `[20]` → `10, 20` |\n| 3 | `[50, 40]` | `50` | `[40]` | `[]` | `[40]` **`50`** → `40, 50` |\n\n- **Final Sorted List:** `10, 20, 30, 40, 50`.\n\n**Complexity & Properties:**\n- **Time Complexity:**\n  - *Best & Average Case:* `O(n log n)` (balanced partitions: `T(n) = 2T(n/2) + O(n)`).\n  - *Worst Case:* `O(n²)` (when array is already sorted/reverse-sorted and first or last element is chosen as pivot: `T(n) = T(n - 1) + O(n)`).\n- **Space Complexity:** `O(log n)` average / `O(n)` worst recursion stack (**in-place**, no auxiliary array).\n- **Properties:** **Not stable**, fastest general-purpose array sort in practice; worst case is mitigated using **randomized** or **median-of-three** pivot selection.",
      "studyGuide": {
        "concept": "Unlike Merge Sort which does the hard work during merging, Quick Sort does all the work upfront during Partitioning — once a pivot lands in its final slot, it never moves again. Balanced splits create log n levels (O(n log n)), whereas always picking the smallest or largest item creates n lopsided levels (O(n²)).",
        "memoryTrick": "Pick Pivot → Partition (< left, > right) → Recurse; Avg O(n log n), Worst O(n²) on sorted input with end pivot, In-place, Unstable.",
        "relatedQuestions": [
          "Q: When does Quick Sort hit its O(n²) worst case and how do you avoid it? — When the pivot is always the smallest or largest element (e.g., sorted input with first/last pivot); avoid via random pivot or median-of-three.",
          "Q: Why is Quick Sort often faster than Merge Sort in practice despite the same O(n log n) average? — It operates in-place with excellent CPU cache locality and smaller constant factors (no extra array copying)."
        ]
      }
    }
  ],
  "samplePapers": []
};
