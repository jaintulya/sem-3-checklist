import type { SubjectData } from '../types/exam';

export const dldData: SubjectData = {
  "id": "dld",
  "mcqs": [
    {
      "id": "dld-mcq-1",
      "number": 1,
      "topic": "Introduction to Digital Logic and Design",
      "question": "Which of the following is an analog signal?",
      "options": [
        {
          "label": "A",
          "text": "Binary data"
        },
        {
          "label": "B",
          "text": "Switch ON/OFF"
        },
        {
          "label": "C",
          "text": "Sound wave"
        },
        {
          "label": "D",
          "text": "Logic 1"
        }
      ],
      "correctIndex": 2,
      "explanation": "Sound waves vary continuously over time, so they are analog signals."
    },
    {
      "id": "dld-mcq-2",
      "number": 2,
      "topic": "Number Systems and Conversions",
      "question": "What is the base (radix) of the hexadecimal number system?",
      "options": [
        {
          "label": "A",
          "text": "16"
        },
        {
          "label": "B",
          "text": "8"
        },
        {
          "label": "C",
          "text": "10"
        },
        {
          "label": "D",
          "text": "2"
        }
      ],
      "correctIndex": 0,
      "explanation": "Hexadecimal has base 16 (digits 0–9 and A–F)."
    },
    {
      "id": "dld-mcq-3",
      "number": 3,
      "topic": "Number Systems and Conversions",
      "question": "What is the base (radix) of the octal number system?",
      "options": [
        {
          "label": "A",
          "text": "8"
        },
        {
          "label": "B",
          "text": "2"
        },
        {
          "label": "C",
          "text": "10"
        },
        {
          "label": "D",
          "text": "16"
        }
      ],
      "correctIndex": 0,
      "explanation": "Octal has base 8 (digits 0–7)."
    },
    {
      "id": "dld-mcq-4",
      "number": 4,
      "topic": "Number Systems and Conversions",
      "question": "What is the range of a 4-bit unsigned binary number?",
      "options": [
        {
          "label": "A",
          "text": "1 to 15"
        },
        {
          "label": "B",
          "text": "0 to 15"
        },
        {
          "label": "C",
          "text": "0 to 8"
        },
        {
          "label": "D",
          "text": "0 to 16"
        }
      ],
      "correctIndex": 1,
      "explanation": "4 unsigned bits represent 0000 (0) to 1111 (15)."
    },
    {
      "id": "dld-mcq-5",
      "number": 5,
      "topic": "Number Systems and Conversions",
      "question": "(255)₁₀ in hexadecimal is:",
      "options": [
        {
          "label": "A",
          "text": "EF"
        },
        {
          "label": "B",
          "text": "FF"
        },
        {
          "label": "C",
          "text": "FE"
        },
        {
          "label": "D",
          "text": "1F"
        }
      ],
      "correctIndex": 1,
      "explanation": "255 ÷ 16 = 15 (F) remainder 15 (F) ⇒ FF₁₆."
    },
    {
      "id": "dld-mcq-6",
      "number": 6,
      "topic": "Number Systems and Conversions",
      "question": "What is the binary equivalent of (5)₈?",
      "options": [
        {
          "label": "A",
          "text": "100"
        },
        {
          "label": "B",
          "text": "101"
        },
        {
          "label": "C",
          "text": "110"
        },
        {
          "label": "D",
          "text": "111"
        }
      ],
      "correctIndex": 1,
      "explanation": "5 in 3-bit binary is 101₂ (4 + 1 = 5)."
    },
    {
      "id": "dld-mcq-7",
      "number": 7,
      "topic": "Number Systems and Conversions",
      "question": "What is the decimal equivalent of the binary number (101101)₂?",
      "options": [
        {
          "label": "A",
          "text": "43"
        },
        {
          "label": "B",
          "text": "45"
        },
        {
          "label": "C",
          "text": "41"
        },
        {
          "label": "D",
          "text": "47"
        }
      ],
      "correctIndex": 1,
      "explanation": "101101₂ = 32 + 8 + 4 + 1 = 45."
    },
    {
      "id": "dld-mcq-8",
      "number": 8,
      "topic": "Number Systems and Conversions",
      "question": "What is the binary equivalent of the decimal number 13?",
      "options": [
        {
          "label": "A",
          "text": "1110"
        },
        {
          "label": "B",
          "text": "1101"
        },
        {
          "label": "C",
          "text": "1001"
        },
        {
          "label": "D",
          "text": "1011"
        }
      ],
      "correctIndex": 1,
      "explanation": "13 = 8 + 4 + 1 = 1101₂."
    },
    {
      "id": "dld-mcq-9",
      "number": 9,
      "topic": "Number Systems and Conversions",
      "question": "What is the decimal equivalent of the binary number (1010)₂?",
      "options": [
        {
          "label": "A",
          "text": "8"
        },
        {
          "label": "B",
          "text": "12"
        },
        {
          "label": "C",
          "text": "10"
        },
        {
          "label": "D",
          "text": "14"
        }
      ],
      "correctIndex": 2,
      "explanation": "1010₂ = 8 + 2 = 10."
    },
    {
      "id": "dld-mcq-10",
      "number": 10,
      "topic": "Number Systems and Conversions",
      "question": "What is the octal equivalent of the binary number (111010)₂?",
      "options": [
        {
          "label": "A",
          "text": "71"
        },
        {
          "label": "B",
          "text": "72"
        },
        {
          "label": "C",
          "text": "62"
        },
        {
          "label": "D",
          "text": "27"
        }
      ],
      "correctIndex": 1,
      "explanation": "Group in 3s: 111 (7) and 010 (2) ⇒ 72₈."
    },
    {
      "id": "dld-mcq-11",
      "number": 11,
      "topic": "Number Systems and Conversions",
      "question": "Convert the binary number (11110000)₂ into hexadecimal.",
      "options": [
        {
          "label": "A",
          "text": "F0"
        },
        {
          "label": "B",
          "text": "0F"
        },
        {
          "label": "C",
          "text": "E0"
        },
        {
          "label": "D",
          "text": "FF"
        }
      ],
      "correctIndex": 0,
      "explanation": "Group in 4s: 1111 (F) and 0000 (0) ⇒ F0₁₆."
    },
    {
      "id": "dld-mcq-12",
      "number": 12,
      "topic": "Number Systems and Conversions",
      "question": "Convert the hexadecimal number (A5)₁₆ into binary.",
      "options": [
        {
          "label": "A",
          "text": "01011010"
        },
        {
          "label": "B",
          "text": "10010101"
        },
        {
          "label": "C",
          "text": "10100110"
        },
        {
          "label": "D",
          "text": "10100101"
        }
      ],
      "correctIndex": 3,
      "explanation": "A = 1010, 5 = 0101 ⇒ 10100101₂."
    },
    {
      "id": "dld-mcq-13",
      "number": 13,
      "topic": "Number Systems and Conversions",
      "question": "Convert (1572)₈ into hexadecimal.",
      "options": [
        {
          "label": "A",
          "text": "(35A)₁₆"
        },
        {
          "label": "B",
          "text": "(37A)₁₆"
        },
        {
          "label": "C",
          "text": "(35C)₁₆"
        },
        {
          "label": "D",
          "text": "(3DA)₁₆"
        }
      ],
      "correctIndex": 1,
      "explanation": "1572₈ = 001 101 111 010₂ = 0011 0111 1010₂ = 37A₁₆."
    },
    {
      "id": "dld-mcq-14",
      "number": 14,
      "topic": "Number Systems and Conversions",
      "question": "What is the decimal equivalent of the hexadecimal number (1F)₁₆?",
      "options": [
        {
          "label": "A",
          "text": "32"
        },
        {
          "label": "B",
          "text": "16"
        },
        {
          "label": "C",
          "text": "15"
        },
        {
          "label": "D",
          "text": "31"
        }
      ],
      "correctIndex": 3,
      "explanation": "(1F)₁₆ = 1×16 + 15 = 31."
    },
    {
      "id": "dld-mcq-15",
      "number": 15,
      "topic": "Number Systems and Conversions",
      "question": "What is the hexadecimal equivalent of the decimal number 26?",
      "options": [
        {
          "label": "A",
          "text": "A1"
        },
        {
          "label": "B",
          "text": "2A"
        },
        {
          "label": "C",
          "text": "1B"
        },
        {
          "label": "D",
          "text": "1A"
        }
      ],
      "correctIndex": 3,
      "explanation": "26 ÷ 16 = 1 remainder 10 (A) ⇒ 1A₁₆."
    },
    {
      "id": "dld-mcq-16",
      "number": 16,
      "topic": "Number Systems and Conversions",
      "question": "Convert the binary number (10101111)₂ into hexadecimal.",
      "options": [
        {
          "label": "A",
          "text": "FA"
        },
        {
          "label": "B",
          "text": "AF"
        },
        {
          "label": "C",
          "text": "AE"
        },
        {
          "label": "D",
          "text": "5F"
        }
      ],
      "correctIndex": 1,
      "explanation": "1010 (A) and 1111 (F) ⇒ AF₁₆."
    },
    {
      "id": "dld-mcq-17",
      "number": 17,
      "topic": "Binary Arithmetic and Complements",
      "question": "What is the 1's complement of the binary number 10110010?",
      "options": [
        {
          "label": "A",
          "text": "01001101"
        },
        {
          "label": "B",
          "text": "10110011"
        },
        {
          "label": "C",
          "text": "01001110"
        },
        {
          "label": "D",
          "text": "11001101"
        }
      ],
      "correctIndex": 0,
      "explanation": "Flip every bit (0↔1): 10110010 → 01001101."
    },
    {
      "id": "dld-mcq-18",
      "number": 18,
      "topic": "Binary Arithmetic and Complements",
      "question": "What is the 8-bit 2's complement representation of (−45)₁₀?",
      "options": [
        {
          "label": "A",
          "text": "11010011"
        },
        {
          "label": "B",
          "text": "11010010"
        },
        {
          "label": "C",
          "text": "10110011"
        },
        {
          "label": "D",
          "text": "11001101"
        }
      ],
      "correctIndex": 0,
      "explanation": "+45 = 00101101; invert = 11010010; add 1 ⇒ 11010011."
    },
    {
      "id": "dld-mcq-19",
      "number": 19,
      "topic": "Binary Arithmetic and Complements",
      "question": "What is the 4-bit 2's complement of (0101)₂?",
      "options": [
        {
          "label": "A",
          "text": "1010"
        },
        {
          "label": "B",
          "text": "0101"
        },
        {
          "label": "C",
          "text": "1101"
        },
        {
          "label": "D",
          "text": "1011"
        }
      ],
      "correctIndex": 3,
      "explanation": "1's complement of 0101 is 1010; add 1 ⇒ 1011."
    },
    {
      "id": "dld-mcq-20",
      "number": 20,
      "topic": "Binary Arithmetic and Complements",
      "question": "What is the result of adding the binary numbers (101)₂ and (011)₂?",
      "options": [
        {
          "label": "A",
          "text": "1010"
        },
        {
          "label": "B",
          "text": "1000"
        },
        {
          "label": "C",
          "text": "0111"
        },
        {
          "label": "D",
          "text": "1100"
        }
      ],
      "correctIndex": 1,
      "explanation": "5 + 3 = 8₁₀ = 1000₂."
    },
    {
      "id": "dld-mcq-21",
      "number": 21,
      "topic": "Binary Arithmetic and Complements",
      "question": "What is the result of subtracting (010)₂ from (110)₂?",
      "options": [
        {
          "label": "A",
          "text": "110"
        },
        {
          "label": "B",
          "text": "100"
        },
        {
          "label": "C",
          "text": "011"
        },
        {
          "label": "D",
          "text": "101"
        }
      ],
      "correctIndex": 1,
      "explanation": "6 − 2 = 4₁₀ = 100₂."
    },
    {
      "id": "dld-mcq-22",
      "number": 22,
      "topic": "Binary Arithmetic and Complements",
      "question": "The 2's complement of 0011 is:",
      "options": [
        {
          "label": "A",
          "text": "1100"
        },
        {
          "label": "B",
          "text": "1101"
        },
        {
          "label": "C",
          "text": "1110"
        },
        {
          "label": "D",
          "text": "0100"
        }
      ],
      "correctIndex": 1,
      "explanation": "1's complement of 0011 is 1100; add 1 ⇒ 1101."
    },
    {
      "id": "dld-mcq-23",
      "number": 23,
      "topic": "Binary Arithmetic and Complements",
      "question": "What is the result of subtracting (0001)₂ from (1000)₂?",
      "options": [
        {
          "label": "A",
          "text": "0110"
        },
        {
          "label": "B",
          "text": "1111"
        },
        {
          "label": "C",
          "text": "1001"
        },
        {
          "label": "D",
          "text": "0111"
        }
      ],
      "correctIndex": 3,
      "explanation": "8 − 1 = 7₁₀ = 0111₂."
    },
    {
      "id": "dld-mcq-24",
      "number": 24,
      "topic": "Binary Arithmetic and Complements",
      "question": "What is the result of adding the binary numbers (1101)₂ and (0011)₂?",
      "options": [
        {
          "label": "A",
          "text": "11111"
        },
        {
          "label": "B",
          "text": "10000"
        },
        {
          "label": "C",
          "text": "01111"
        },
        {
          "label": "D",
          "text": "10001"
        }
      ],
      "correctIndex": 1,
      "explanation": "13 + 3 = 16₁₀ = 10000₂."
    },
    {
      "id": "dld-mcq-25",
      "number": 25,
      "topic": "Binary Arithmetic and Complements",
      "question": "What is the 8-bit 2's complement of 00000001?",
      "options": [
        {
          "label": "A",
          "text": "11111111"
        },
        {
          "label": "B",
          "text": "00000000"
        },
        {
          "label": "C",
          "text": "11111110"
        },
        {
          "label": "D",
          "text": "10000000"
        }
      ],
      "correctIndex": 0,
      "explanation": "1's complement of 00000001 is 11111110; add 1 ⇒ 11111111."
    },
    {
      "id": "dld-mcq-26",
      "number": 26,
      "topic": "Binary Arithmetic and Complements",
      "question": "In signed binary numbers, the sign bit is the:",
      "options": [
        {
          "label": "A",
          "text": "Least significant bit (LSB)"
        },
        {
          "label": "B",
          "text": "Parity bit"
        },
        {
          "label": "C",
          "text": "Middle bit"
        },
        {
          "label": "D",
          "text": "Most significant bit (MSB)"
        }
      ],
      "correctIndex": 3,
      "explanation": "In signed binary (sign-magnitude / 2's complement), the leftmost MSB is the sign bit (0=+, 1=−)."
    },
    {
      "id": "dld-mcq-27",
      "number": 27,
      "topic": "Boolean Algebra",
      "question": "According to Boolean algebra, A + A' equals:",
      "options": [
        {
          "label": "A",
          "text": "A"
        },
        {
          "label": "B",
          "text": "A'"
        },
        {
          "label": "C",
          "text": "0"
        },
        {
          "label": "D",
          "text": "1"
        }
      ],
      "correctIndex": 3,
      "explanation": "Complement law: A + A' = 1."
    },
    {
      "id": "dld-mcq-28",
      "number": 28,
      "topic": "Boolean Algebra",
      "question": "According to De Morgan's theorem, (A · B)' equals:",
      "options": [
        {
          "label": "A",
          "text": "A' + B'"
        },
        {
          "label": "B",
          "text": "A' · B'"
        },
        {
          "label": "C",
          "text": "A + B"
        },
        {
          "label": "D",
          "text": "A · B"
        }
      ],
      "correctIndex": 0,
      "explanation": "De Morgan's first theorem: (A · B)' = A' + B'."
    },
    {
      "id": "dld-mcq-29",
      "number": 29,
      "topic": "Boolean Algebra",
      "question": "According to De Morgan's theorem, (A + B)' equals:",
      "options": [
        {
          "label": "A",
          "text": "A' + B'"
        },
        {
          "label": "B",
          "text": "A' · B'"
        },
        {
          "label": "C",
          "text": "A · B"
        },
        {
          "label": "D",
          "text": "A + B"
        }
      ],
      "correctIndex": 1,
      "explanation": "De Morgan's second theorem: (A + B)' = A' · B'."
    },
    {
      "id": "dld-mcq-30",
      "number": 30,
      "topic": "Boolean Algebra",
      "question": "What is the dual of the Boolean expression F = AB + C?",
      "options": [
        {
          "label": "A",
          "text": "(A' + B') · C'"
        },
        {
          "label": "B",
          "text": "(A + B) · C"
        },
        {
          "label": "C",
          "text": "A + BC'"
        },
        {
          "label": "D",
          "text": "AB + C'"
        }
      ],
      "correctIndex": 1,
      "explanation": "To take the dual, swap · ↔ + and 0 ↔ 1: AB + C becomes (A + B) · C."
    },
    {
      "id": "dld-mcq-31",
      "number": 31,
      "topic": "Boolean Algebra",
      "question": "Which Boolean expression is equal to A + AB?",
      "options": [
        {
          "label": "A",
          "text": "A"
        },
        {
          "label": "B",
          "text": "B"
        },
        {
          "label": "C",
          "text": "A + B"
        },
        {
          "label": "D",
          "text": "AB"
        }
      ],
      "correctIndex": 0,
      "explanation": "Absorption law: A + AB = A(1 + B) = A."
    },
    {
      "id": "dld-mcq-32",
      "number": 32,
      "topic": "Boolean Algebra",
      "question": "According to Boolean algebra, A · 0 equals:",
      "options": [
        {
          "label": "A",
          "text": "A"
        },
        {
          "label": "B",
          "text": "A'"
        },
        {
          "label": "C",
          "text": "0"
        },
        {
          "label": "D",
          "text": "1"
        }
      ],
      "correctIndex": 2,
      "explanation": "Null law: A · 0 = 0."
    },
    {
      "id": "dld-mcq-33",
      "number": 33,
      "topic": "Boolean Algebra",
      "question": "According to Boolean algebra, (A')' equals:",
      "options": [
        {
          "label": "A",
          "text": "A"
        },
        {
          "label": "B",
          "text": "0"
        },
        {
          "label": "C",
          "text": "1"
        },
        {
          "label": "D",
          "text": "A'"
        }
      ],
      "correctIndex": 0,
      "explanation": "Involution (double negation) law: (A')' = A."
    },
    {
      "id": "dld-mcq-34",
      "number": 34,
      "topic": "Boolean Algebra",
      "question": "Which law is represented by A(B + C) = AB + AC?",
      "options": [
        {
          "label": "A",
          "text": "Associative law"
        },
        {
          "label": "B",
          "text": "Distributive law"
        },
        {
          "label": "C",
          "text": "Commutative law"
        },
        {
          "label": "D",
          "text": "Absorption law"
        }
      ],
      "correctIndex": 1,
      "explanation": "A(B + C) = AB + AC is the Distributive law."
    },
    {
      "id": "dld-mcq-35",
      "number": 35,
      "topic": "Boolean Algebra",
      "question": "What is the dual of the Boolean expression F = A + B?",
      "options": [
        {
          "label": "A",
          "text": "A + B"
        },
        {
          "label": "B",
          "text": "A' · B'"
        },
        {
          "label": "C",
          "text": "A ⊕ B"
        },
        {
          "label": "D",
          "text": "A · B"
        }
      ],
      "correctIndex": 3,
      "explanation": "Swap + to ·: dual of A + B is A · B."
    },
    {
      "id": "dld-mcq-36",
      "number": 36,
      "topic": "Boolean Algebra",
      "question": "What is the simplified form of AB + AB'?",
      "options": [
        {
          "label": "A",
          "text": "AB"
        },
        {
          "label": "B",
          "text": "B"
        },
        {
          "label": "C",
          "text": "A"
        },
        {
          "label": "D",
          "text": "A + B"
        }
      ],
      "correctIndex": 2,
      "explanation": "AB + AB' = A(B + B') = A · 1 = A."
    },
    {
      "id": "dld-mcq-37",
      "number": 37,
      "topic": "Canonical Forms (SOP and POS)",
      "question": "What does POS stand for in Boolean algebra?",
      "options": [
        {
          "label": "A",
          "text": "Product of Switches"
        },
        {
          "label": "B",
          "text": "Product of Sums"
        },
        {
          "label": "C",
          "text": "Sequence of Sums"
        },
        {
          "label": "D",
          "text": "Sum of Products"
        }
      ],
      "correctIndex": 1,
      "explanation": "POS stands for Product of Sums."
    },
    {
      "id": "dld-mcq-38",
      "number": 38,
      "topic": "Canonical Forms (SOP and POS)",
      "question": "How many minterms are possible for a Boolean function of 3 variables?",
      "options": [
        {
          "label": "A",
          "text": "9"
        },
        {
          "label": "B",
          "text": "8"
        },
        {
          "label": "C",
          "text": "6"
        },
        {
          "label": "D",
          "text": "3"
        }
      ],
      "correctIndex": 1,
      "explanation": "With 3 variables, 2³ = 8 minterms are possible (m0 to m7)."
    },
    {
      "id": "dld-mcq-39",
      "number": 39,
      "topic": "Canonical Forms (SOP and POS)",
      "question": "Which minterm corresponds to A = 1, B = 0, C = 1 for three variables?",
      "options": [
        {
          "label": "A",
          "text": "AB'C"
        },
        {
          "label": "B",
          "text": "A'BC"
        },
        {
          "label": "C",
          "text": "A'B'C"
        },
        {
          "label": "D",
          "text": "ABC'"
        }
      ],
      "correctIndex": 0,
      "explanation": "For A=1, B=0, C=1, normal for 1 and complemented for 0 ⇒ AB'C."
    },
    {
      "id": "dld-mcq-40",
      "number": 40,
      "topic": "Canonical Forms (SOP and POS)",
      "question": "Which maxterm is M₂ for three variables A, B and C?",
      "options": [
        {
          "label": "A",
          "text": "A + B + C'"
        },
        {
          "label": "B",
          "text": "A + B' + C"
        },
        {
          "label": "C",
          "text": "A' + B + C'"
        },
        {
          "label": "D",
          "text": "A' + B' + C"
        }
      ],
      "correctIndex": 1,
      "explanation": "M₂ = 010₂: in maxterms 0→normal, 1→complement ⇒ A + B' + C."
    },
    {
      "id": "dld-mcq-41",
      "number": 41,
      "topic": "Canonical Forms (SOP and POS)",
      "question": "The canonical POS form is the product (AND) of:",
      "options": [
        {
          "label": "A",
          "text": "Maxterms"
        },
        {
          "label": "B",
          "text": "K-map groups"
        },
        {
          "label": "C",
          "text": "Don't-care terms"
        },
        {
          "label": "D",
          "text": "Minterms"
        }
      ],
      "correctIndex": 0,
      "explanation": "Canonical POS is a product (AND) of Maxterms."
    },
    {
      "id": "dld-mcq-42",
      "number": 42,
      "topic": "Canonical Forms (SOP and POS)",
      "question": "The canonical SOP form is the sum (OR) of:",
      "options": [
        {
          "label": "A",
          "text": "Don't-care terms"
        },
        {
          "label": "B",
          "text": "Maxterms"
        },
        {
          "label": "C",
          "text": "Minterms"
        },
        {
          "label": "D",
          "text": "K-map groups"
        }
      ],
      "correctIndex": 2,
      "explanation": "Canonical SOP is a sum (OR) of Minterms."
    },
    {
      "id": "dld-mcq-43",
      "number": 43,
      "topic": "Canonical Forms (SOP and POS)",
      "question": "Which maxterm is equal to 0 for A = 0 and B = 1?",
      "options": [
        {
          "label": "A",
          "text": "A' + B"
        },
        {
          "label": "B",
          "text": "A' + B'"
        },
        {
          "label": "C",
          "text": "A + B"
        },
        {
          "label": "D",
          "text": "A + B'"
        }
      ],
      "correctIndex": 3,
      "explanation": "For A=0, B=1 to make sum 0, A=0 stays A and B=1 becomes B' ⇒ A + B'."
    },
    {
      "id": "dld-mcq-44",
      "number": 44,
      "topic": "Canonical Forms (SOP and POS)",
      "question": "Which of the following expressions is in Product of Sums (POS) form?",
      "options": [
        {
          "label": "A",
          "text": "AB + C"
        },
        {
          "label": "B",
          "text": "AB + AC"
        },
        {
          "label": "C",
          "text": "A + BC"
        },
        {
          "label": "D",
          "text": "(A + B)(A + C)"
        }
      ],
      "correctIndex": 3,
      "explanation": "(A + B)(A + C) is an AND (product) of OR (sum) terms ⇒ POS form."
    },
    {
      "id": "dld-mcq-45",
      "number": 45,
      "topic": "Canonical Forms (SOP and POS)",
      "question": "How many rows are there in a truth table for 4 input variables?",
      "options": [
        {
          "label": "A",
          "text": "12"
        },
        {
          "label": "B",
          "text": "16"
        },
        {
          "label": "C",
          "text": "4"
        },
        {
          "label": "D",
          "text": "8"
        }
      ],
      "correctIndex": 1,
      "explanation": "A truth table with 4 inputs has 2⁴ = 16 rows."
    },
    {
      "id": "dld-mcq-46",
      "number": 46,
      "topic": "Logic Gates and Universal Gates",
      "question": "Which gate produces output 1 only when all inputs are 1?",
      "options": [
        {
          "label": "A",
          "text": "AND"
        },
        {
          "label": "B",
          "text": "OR"
        },
        {
          "label": "C",
          "text": "NOR"
        },
        {
          "label": "D",
          "text": "XOR"
        }
      ],
      "correctIndex": 0,
      "explanation": "AND outputs 1 only when all inputs are 1."
    },
    {
      "id": "dld-mcq-47",
      "number": 47,
      "topic": "Logic Gates and Universal Gates",
      "question": "Which input combination gives output 1 in a 2-input XOR gate?",
      "options": [
        {
          "label": "A",
          "text": "A = 0, B = 0"
        },
        {
          "label": "B",
          "text": "A = 1, B = 0"
        },
        {
          "label": "C",
          "text": "None of these"
        },
        {
          "label": "D",
          "text": "A = 1, B = 1"
        }
      ],
      "correctIndex": 1,
      "explanation": "XOR outputs 1 when inputs are different (e.g., A=1, B=0)."
    },
    {
      "id": "dld-mcq-48",
      "number": 48,
      "topic": "Logic Gates and Universal Gates",
      "question": "Which pair contains only universal gates?",
      "options": [
        {
          "label": "A",
          "text": "AND and OR"
        },
        {
          "label": "B",
          "text": "XOR and XNOR"
        },
        {
          "label": "C",
          "text": "NAND and NOR"
        },
        {
          "label": "D",
          "text": "NOT and XOR"
        }
      ],
      "correctIndex": 2,
      "explanation": "NAND and NOR are the two universal gates."
    },
    {
      "id": "dld-mcq-49",
      "number": 49,
      "topic": "Logic Gates and Universal Gates",
      "question": "A NOR gate is equivalent to:",
      "options": [
        {
          "label": "A",
          "text": "An OR gate followed by a NOT gate"
        },
        {
          "label": "B",
          "text": "An AND gate followed by a NOT gate"
        },
        {
          "label": "C",
          "text": "Two NOT gates in series"
        },
        {
          "label": "D",
          "text": "An XOR gate followed by a NOT gate"
        }
      ],
      "correctIndex": 0,
      "explanation": "NOR = NOT(OR) = OR gate followed by a NOT gate."
    },
    {
      "id": "dld-mcq-50",
      "number": 50,
      "topic": "Logic Gates and Universal Gates",
      "question": "Which gate gives output 0 only when all of its inputs are 0?",
      "options": [
        {
          "label": "A",
          "text": "NOR"
        },
        {
          "label": "B",
          "text": "AND"
        },
        {
          "label": "C",
          "text": "OR"
        },
        {
          "label": "D",
          "text": "XNOR"
        }
      ],
      "correctIndex": 2,
      "explanation": "OR outputs 0 only when all inputs are 0."
    },
    {
      "id": "dld-mcq-51",
      "number": 51,
      "topic": "Logic Gates and Universal Gates",
      "question": "What is the output of a 2-input NAND gate when A = 1 and B = 1?",
      "options": [
        {
          "label": "A",
          "text": "B"
        },
        {
          "label": "B",
          "text": "0"
        },
        {
          "label": "C",
          "text": "1"
        },
        {
          "label": "D",
          "text": "A"
        }
      ],
      "correctIndex": 1,
      "explanation": "NAND = (1 · 1)' = 1' = 0."
    },
    {
      "id": "dld-mcq-52",
      "number": 52,
      "topic": "Logic Gates and Universal Gates",
      "question": "Which of the following logic gates has only one input?",
      "options": [
        {
          "label": "A",
          "text": "NOT"
        },
        {
          "label": "B",
          "text": "OR"
        },
        {
          "label": "C",
          "text": "AND"
        },
        {
          "label": "D",
          "text": "XOR"
        }
      ],
      "correctIndex": 0,
      "explanation": "NOT (inverter) is a single-input gate."
    },
    {
      "id": "dld-mcq-53",
      "number": 53,
      "topic": "Logic Gates and Universal Gates",
      "question": "Which gate outputs 1 when its inputs are different?",
      "options": [
        {
          "label": "A",
          "text": "XNOR"
        },
        {
          "label": "B",
          "text": "XOR"
        },
        {
          "label": "C",
          "text": "NOR"
        },
        {
          "label": "D",
          "text": "AND"
        }
      ],
      "correctIndex": 1,
      "explanation": "XOR outputs 1 when inputs differ."
    },
    {
      "id": "dld-mcq-54",
      "number": 54,
      "topic": "Logic Gates and Universal Gates",
      "question": "Which gate is obtained by connecting a NOT gate at the output of an AND gate?",
      "options": [
        {
          "label": "A",
          "text": "NOR"
        },
        {
          "label": "B",
          "text": "OR"
        },
        {
          "label": "C",
          "text": "XNOR"
        },
        {
          "label": "D",
          "text": "NAND"
        }
      ],
      "correctIndex": 3,
      "explanation": "AND followed by NOT produces NAND."
    },
    {
      "id": "dld-mcq-55",
      "number": 55,
      "topic": "Logic Gates and Universal Gates",
      "question": "Which gate produces output 1 only when all of its inputs are 0?",
      "options": [
        {
          "label": "A",
          "text": "XOR"
        },
        {
          "label": "B",
          "text": "NOR"
        },
        {
          "label": "C",
          "text": "OR"
        },
        {
          "label": "D",
          "text": "AND"
        }
      ],
      "correctIndex": 1,
      "explanation": "NOR outputs 1 only when all inputs are 0."
    },
    {
      "id": "dld-mcq-56",
      "number": 56,
      "topic": "Logic Gates and Universal Gates",
      "question": "Which gate is known as the equality detector?",
      "options": [
        {
          "label": "A",
          "text": "XOR"
        },
        {
          "label": "B",
          "text": "OR"
        },
        {
          "label": "C",
          "text": "AND"
        },
        {
          "label": "D",
          "text": "XNOR"
        }
      ],
      "correctIndex": 3,
      "explanation": "XNOR outputs 1 when both inputs are equal, so it is an equality detector."
    },
    {
      "id": "dld-mcq-57",
      "number": 57,
      "topic": "Karnaugh Maps",
      "question": "The rows and columns of a K-map are labelled using which code?",
      "options": [
        {
          "label": "A",
          "text": "BCD code"
        },
        {
          "label": "B",
          "text": "Binary code"
        },
        {
          "label": "C",
          "text": "Gray code"
        },
        {
          "label": "D",
          "text": "ASCII code"
        }
      ],
      "correctIndex": 2,
      "explanation": "K-map rows/columns use Gray code (00, 01, 11, 10) so adjacent cells differ by 1 bit."
    },
    {
      "id": "dld-mcq-58",
      "number": 58,
      "topic": "Karnaugh Maps",
      "question": "F(A,B) = Σm(0,1). What is its simplified expression?",
      "options": [
        {
          "label": "A",
          "text": "A'"
        },
        {
          "label": "B",
          "text": "B"
        },
        {
          "label": "C",
          "text": "B'"
        },
        {
          "label": "D",
          "text": "A"
        }
      ],
      "correctIndex": 0,
      "explanation": "m0 (00) and m1 (01) share A = 0 ⇒ A'."
    },
    {
      "id": "dld-mcq-59",
      "number": 59,
      "topic": "Karnaugh Maps",
      "question": "A Boolean function is given by F(A,B,C) = Σm(1,3,5,7). What is its simplified expression?",
      "options": [
        {
          "label": "A",
          "text": "A"
        },
        {
          "label": "B",
          "text": "B"
        },
        {
          "label": "C",
          "text": "C"
        },
        {
          "label": "D",
          "text": "C'"
        }
      ],
      "correctIndex": 2,
      "explanation": "m1(001), m3(011), m5(101), m7(111) all have C = 1 ⇒ C."
    },
    {
      "id": "dld-mcq-60",
      "number": 60,
      "topic": "Karnaugh Maps",
      "question": "How many cells are there in a K-map of 3 variables?",
      "options": [
        {
          "label": "A",
          "text": "8"
        },
        {
          "label": "B",
          "text": "4"
        },
        {
          "label": "C",
          "text": "16"
        },
        {
          "label": "D",
          "text": "6"
        }
      ],
      "correctIndex": 0,
      "explanation": "A 3-variable K-map has 2³ = 8 cells."
    },
    {
      "id": "dld-mcq-61",
      "number": 61,
      "topic": "Karnaugh Maps",
      "question": "In a K-map, a group of 4 adjacent 1s (3 variables) eliminates how many variables?",
      "options": [
        {
          "label": "A",
          "text": "1"
        },
        {
          "label": "B",
          "text": "3"
        },
        {
          "label": "C",
          "text": "2"
        },
        {
          "label": "D",
          "text": "4"
        }
      ],
      "correctIndex": 2,
      "explanation": "A group of 4 = 2² eliminates 2 variables."
    },
    {
      "id": "dld-mcq-62",
      "number": 62,
      "topic": "Karnaugh Maps",
      "question": "A 4-variable K-map contains how many cells?",
      "options": [
        {
          "label": "A",
          "text": "8"
        },
        {
          "label": "B",
          "text": "12"
        },
        {
          "label": "C",
          "text": "16"
        },
        {
          "label": "D",
          "text": "32"
        }
      ],
      "correctIndex": 2,
      "explanation": "A 4-variable K-map has 2⁴ = 16 cells."
    },
    {
      "id": "dld-mcq-63",
      "number": 63,
      "topic": "Karnaugh Maps",
      "question": "In a K-map, a don't-care (X) cell can be treated as:",
      "options": [
        {
          "label": "A",
          "text": "It must be removed from the map"
        },
        {
          "label": "B",
          "text": "Always 0"
        },
        {
          "label": "C",
          "text": "Either 0 or 1, whichever helps simplification"
        },
        {
          "label": "D",
          "text": "Always 1"
        }
      ],
      "correctIndex": 2,
      "explanation": "Don't-care (X) can be treated as 1 or 0—whichever gives bigger K-map groups."
    },
    {
      "id": "dld-mcq-64",
      "number": 64,
      "topic": "Karnaugh Maps",
      "question": "Which group size is NOT allowed in a K-map?",
      "options": [
        {
          "label": "A",
          "text": "8"
        },
        {
          "label": "B",
          "text": "2"
        },
        {
          "label": "C",
          "text": "3"
        },
        {
          "label": "D",
          "text": "4"
        }
      ],
      "correctIndex": 2,
      "explanation": "K-map groups must be powers of 2 (1, 2, 4, 8, 16); 3 is invalid."
    },
    {
      "id": "dld-mcq-65",
      "number": 65,
      "topic": "Karnaugh Maps",
      "question": "In a K-map, adjacent cells differ in:",
      "options": [
        {
          "label": "A",
          "text": "Exactly one variable"
        },
        {
          "label": "B",
          "text": "All variables"
        },
        {
          "label": "C",
          "text": "No variable"
        },
        {
          "label": "D",
          "text": "Two variables"
        }
      ],
      "correctIndex": 0,
      "explanation": "Adjacent K-map cells differ in exactly 1 variable."
    },
    {
      "id": "dld-mcq-66",
      "number": 66,
      "topic": "Karnaugh Maps",
      "question": "F(A,B,C) = Σm(0,1,2,3). What is its simplified expression?",
      "options": [
        {
          "label": "A",
          "text": "C"
        },
        {
          "label": "B",
          "text": "A"
        },
        {
          "label": "C",
          "text": "B'"
        },
        {
          "label": "D",
          "text": "A'"
        }
      ],
      "correctIndex": 3,
      "explanation": "m0(000), m1(001), m2(010), m3(011) fill row A = 0 ⇒ A'."
    },
    {
      "id": "dld-mcq-67",
      "number": 67,
      "topic": "Adders and Subtractors",
      "question": "A full adder has inputs A=1, B=1 and Cin=1. What are its Sum and Carry outputs?",
      "options": [
        {
          "label": "A",
          "text": "Sum = 0, Carry = 1"
        },
        {
          "label": "B",
          "text": "Sum = 1, Carry = 0"
        },
        {
          "label": "C",
          "text": "Sum = 1, Carry = 1"
        },
        {
          "label": "D",
          "text": "Sum = 0, Carry = 0"
        }
      ],
      "correctIndex": 2,
      "explanation": "1 + 1 + 1 = 3₁₀ = 11₂ ⇒ Sum = 1, Carry = 1."
    },
    {
      "id": "dld-mcq-68",
      "number": 68,
      "topic": "Adders and Subtractors",
      "question": "How many inputs and outputs does a full adder have?",
      "options": [
        {
          "label": "A",
          "text": "3 inputs and 3 outputs"
        },
        {
          "label": "B",
          "text": "3 inputs and 2 outputs"
        },
        {
          "label": "C",
          "text": "2 inputs and 3 outputs"
        },
        {
          "label": "D",
          "text": "2 inputs and 2 outputs"
        }
      ],
      "correctIndex": 1,
      "explanation": "Full adder has 3 inputs (A, B, Cin) and 2 outputs (Sum, Cout)."
    },
    {
      "id": "dld-mcq-69",
      "number": 69,
      "topic": "Adders and Subtractors",
      "question": "Which combination of logic gates is required to implement a half adder?",
      "options": [
        {
          "label": "A",
          "text": "One AND gate and one OR gate"
        },
        {
          "label": "B",
          "text": "One XOR gate and one AND gate"
        },
        {
          "label": "C",
          "text": "One XOR gate and one NOR gate"
        },
        {
          "label": "D",
          "text": "One NAND gate and one NOT gate"
        }
      ],
      "correctIndex": 1,
      "explanation": "Half adder uses 1 XOR gate (Sum = A ⊕ B) and 1 AND gate (Carry = AB)."
    },
    {
      "id": "dld-mcq-70",
      "number": 70,
      "topic": "Adders and Subtractors",
      "question": "Which expression represents the Sum output of a half adder?",
      "options": [
        {
          "label": "A",
          "text": "A' · B'"
        },
        {
          "label": "B",
          "text": "A · B"
        },
        {
          "label": "C",
          "text": "A + B"
        },
        {
          "label": "D",
          "text": "A ⊕ B"
        }
      ],
      "correctIndex": 3,
      "explanation": "Half adder Sum = A ⊕ B."
    },
    {
      "id": "dld-mcq-71",
      "number": 71,
      "topic": "Adders and Subtractors",
      "question": "A full adder has inputs A = 0, B = 1 and Cin = 1. What are its Sum and Carry outputs?",
      "options": [
        {
          "label": "A",
          "text": "Sum = 0, Carry = 0"
        },
        {
          "label": "B",
          "text": "Sum = 1, Carry = 1"
        },
        {
          "label": "C",
          "text": "Sum = 0, Carry = 1"
        },
        {
          "label": "D",
          "text": "Sum = 1, Carry = 0"
        }
      ],
      "correctIndex": 2,
      "explanation": "0 + 1 + 1 = 2₁₀ = 10₂ ⇒ Sum = 0, Carry = 1."
    },
    {
      "id": "dld-mcq-72",
      "number": 72,
      "topic": "Adders and Subtractors",
      "question": "A full adder can be constructed using:",
      "options": [
        {
          "label": "A",
          "text": "2 half adders and 1 OR gate"
        },
        {
          "label": "B",
          "text": "2 half adders and 1 AND gate"
        },
        {
          "label": "C",
          "text": "3 half adders"
        },
        {
          "label": "D",
          "text": "1 half adder and 1 XOR gate"
        }
      ],
      "correctIndex": 0,
      "explanation": "Full adder = 2 half adders + 1 OR gate."
    },
    {
      "id": "dld-mcq-73",
      "number": 73,
      "topic": "Adders and Subtractors",
      "question": "Which expression represents the Carry output of a full adder?",
      "options": [
        {
          "label": "A",
          "text": "A ⊕ B ⊕ Cin"
        },
        {
          "label": "B",
          "text": "A · B · Cin"
        },
        {
          "label": "C",
          "text": "A + B + Cin"
        },
        {
          "label": "D",
          "text": "AB + ACin + BCin"
        }
      ],
      "correctIndex": 3,
      "explanation": "Full adder Carry = AB + ACin + BCin."
    },
    {
      "id": "dld-mcq-74",
      "number": 74,
      "topic": "Adders and Subtractors",
      "question": "Which expression represents the Carry output of a half adder?",
      "options": [
        {
          "label": "A",
          "text": "A ⊕ B"
        },
        {
          "label": "B",
          "text": "A + B"
        },
        {
          "label": "C",
          "text": "A · B"
        },
        {
          "label": "D",
          "text": "A' · B'"
        }
      ],
      "correctIndex": 2,
      "explanation": "Half adder Carry = A · B."
    },
    {
      "id": "dld-mcq-75",
      "number": 75,
      "topic": "Adders and Subtractors",
      "question": "A full adder has inputs A = 1, B = 0 and Cin = 1. What are its Sum and Carry outputs?",
      "options": [
        {
          "label": "A",
          "text": "Sum = 0, Carry = 0"
        },
        {
          "label": "B",
          "text": "Sum = 1, Carry = 1"
        },
        {
          "label": "C",
          "text": "Sum = 1, Carry = 0"
        },
        {
          "label": "D",
          "text": "Sum = 0, Carry = 1"
        }
      ],
      "correctIndex": 3,
      "explanation": "1 + 0 + 1 = 2₁₀ = 10₂ ⇒ Sum = 0, Carry = 1."
    },
    {
      "id": "dld-mcq-76",
      "number": 76,
      "topic": "Multiplexers and Demultiplexers",
      "question": "How many select lines does an 8:1 MUX have?",
      "options": [
        {
          "label": "A",
          "text": "2"
        },
        {
          "label": "B",
          "text": "3"
        },
        {
          "label": "C",
          "text": "4"
        },
        {
          "label": "D",
          "text": "8"
        }
      ],
      "correctIndex": 1,
      "explanation": "2ⁿ = 8 ⇒ n = 3 select lines."
    },
    {
      "id": "dld-mcq-77",
      "number": 77,
      "topic": "Multiplexers and Demultiplexers",
      "question": "A multiplexer is also called a:",
      "options": [
        {
          "label": "A",
          "text": "Data distributor"
        },
        {
          "label": "B",
          "text": "Data selector"
        },
        {
          "label": "C",
          "text": "Encoder"
        },
        {
          "label": "D",
          "text": "Decoder"
        }
      ],
      "correctIndex": 1,
      "explanation": "A multiplexer selects one of many data inputs ⇒ data selector."
    },
    {
      "id": "dld-mcq-78",
      "number": 78,
      "topic": "Multiplexers and Demultiplexers",
      "question": "How many select lines does a 1:4 DEMUX have?",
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
          "text": "3"
        },
        {
          "label": "D",
          "text": "4"
        }
      ],
      "correctIndex": 1,
      "explanation": "1:4 DEMUX has 4 outputs (2²) ⇒ 2 select lines."
    },
    {
      "id": "dld-mcq-79",
      "number": 79,
      "topic": "Multiplexers and Demultiplexers",
      "question": "How many 2:1 MUXes are needed to build a 4:1 MUX?",
      "options": [
        {
          "label": "A",
          "text": "2"
        },
        {
          "label": "B",
          "text": "3"
        },
        {
          "label": "C",
          "text": "4"
        },
        {
          "label": "D",
          "text": "5"
        }
      ],
      "correctIndex": 1,
      "explanation": "Two 2:1 MUXes + one 2:1 MUX = 3."
    },
    {
      "id": "dld-mcq-80",
      "number": 80,
      "topic": "Multiplexers and Demultiplexers",
      "question": "In a 4:1 MUX, if S1S0 = 10, the output is:",
      "options": [
        {
          "label": "A",
          "text": "I0"
        },
        {
          "label": "B",
          "text": "I1"
        },
        {
          "label": "C",
          "text": "I2"
        },
        {
          "label": "D",
          "text": "I3"
        }
      ],
      "correctIndex": 2,
      "explanation": "S1S0 = 10₂ = 2 ⇒ selects input I2."
    },
    {
      "id": "dld-mcq-81",
      "number": 81,
      "topic": "Encoders and Decoders",
      "question": "In a 3-to-8 decoder, if A2A1A0 = 101, which output is active?",
      "options": [
        {
          "label": "A",
          "text": "Y3"
        },
        {
          "label": "B",
          "text": "Y4"
        },
        {
          "label": "C",
          "text": "Y5"
        },
        {
          "label": "D",
          "text": "Y6"
        }
      ],
      "correctIndex": 2,
      "explanation": "A2A1A0 = 101₂ = 5 ⇒ output Y5 is active."
    },
    {
      "id": "dld-mcq-82",
      "number": 82,
      "topic": "Encoders and Decoders",
      "question": "In a 2-to-4 decoder, if A1A0 = 10, which output is active?",
      "options": [
        {
          "label": "A",
          "text": "Y0"
        },
        {
          "label": "B",
          "text": "Y1"
        },
        {
          "label": "C",
          "text": "Y2"
        },
        {
          "label": "D",
          "text": "Y3"
        }
      ],
      "correctIndex": 2,
      "explanation": "A1A0 = 10₂ = 2 ⇒ output Y2 is active."
    },
    {
      "id": "dld-mcq-83",
      "number": 83,
      "topic": "Encoders and Decoders",
      "question": "In an 8-to-3 encoder, if D6 = 1, the output Y2Y1Y0 is:",
      "options": [
        {
          "label": "A",
          "text": "011"
        },
        {
          "label": "B",
          "text": "101"
        },
        {
          "label": "C",
          "text": "110"
        },
        {
          "label": "D",
          "text": "111"
        }
      ],
      "correctIndex": 2,
      "explanation": "D6 = 1 encodes 6 in binary ⇒ 110."
    },
    {
      "id": "dld-mcq-84",
      "number": 84,
      "topic": "Encoders and Decoders",
      "question": "Encoders and decoders are:",
      "options": [
        {
          "label": "A",
          "text": "Sequential circuits"
        },
        {
          "label": "B",
          "text": "Combinational circuits"
        },
        {
          "label": "C",
          "text": "Memory elements"
        },
        {
          "label": "D",
          "text": "Counters"
        }
      ],
      "correctIndex": 1,
      "explanation": "Encoders and decoders have no memory/clock ⇒ combinational circuits."
    },
    {
      "id": "dld-mcq-85",
      "number": 85,
      "topic": "Latches and Flip-Flops",
      "question": "When J = K = 1, a JK flip-flop:",
      "options": [
        {
          "label": "A",
          "text": "Resets"
        },
        {
          "label": "B",
          "text": "Sets"
        },
        {
          "label": "C",
          "text": "Toggles"
        },
        {
          "label": "D",
          "text": "Enters an invalid state"
        }
      ],
      "correctIndex": 2,
      "explanation": "J = K = 1 makes a JK flip-flop toggle (Qnext = Q')."
    },
    {
      "id": "dld-mcq-86",
      "number": 86,
      "topic": "Latches and Flip-Flops",
      "question": "The characteristic equation of a T flip-flop is:",
      "options": [
        {
          "label": "A",
          "text": "Q(next) = T"
        },
        {
          "label": "B",
          "text": "Q(next) = T ⊕ Q"
        },
        {
          "label": "C",
          "text": "Q(next) = TQ"
        },
        {
          "label": "D",
          "text": "Q(next) = T + Q"
        }
      ],
      "correctIndex": 1,
      "explanation": "T flip-flop toggles when T = 1 ⇒ Q(next) = T ⊕ Q."
    },
    {
      "id": "dld-mcq-87",
      "number": 87,
      "topic": "Latches and Flip-Flops",
      "question": "Which condition is forbidden in a NOR-based SR latch?",
      "options": [
        {
          "label": "A",
          "text": "S=0, R=0"
        },
        {
          "label": "B",
          "text": "S=0, R=1"
        },
        {
          "label": "C",
          "text": "S=1, R=0"
        },
        {
          "label": "D",
          "text": "S=1, R=1"
        }
      ],
      "correctIndex": 3,
      "explanation": "In a NOR-based SR latch, S = 1, R = 1 forces Q = Q' = 0 (forbidden)."
    },
    {
      "id": "dld-mcq-88",
      "number": 88,
      "topic": "Latches and Flip-Flops",
      "question": "The output of a sequential circuit depends on:",
      "options": [
        {
          "label": "A",
          "text": "Present input only"
        },
        {
          "label": "B",
          "text": "Present input and previous state"
        },
        {
          "label": "C",
          "text": "Previous state only"
        },
        {
          "label": "D",
          "text": "Clock only"
        }
      ],
      "correctIndex": 1,
      "explanation": "Sequential circuit output depends on both present input and previous state."
    },
    {
      "id": "dld-mcq-89",
      "number": 89,
      "topic": "Latches and Flip-Flops",
      "question": "A latch is:",
      "options": [
        {
          "label": "A",
          "text": "Edge-triggered"
        },
        {
          "label": "B",
          "text": "Level-triggered"
        },
        {
          "label": "C",
          "text": "Not affected by its inputs"
        },
        {
          "label": "D",
          "text": "A combinational circuit"
        }
      ],
      "correctIndex": 1,
      "explanation": "A latch is level-triggered (responds while enable is HIGH)."
    },
    {
      "id": "dld-mcq-90",
      "number": 90,
      "topic": "Latches and Flip-Flops",
      "question": "In the JK excitation table, for the transition Q = 0 → Q(next) = 1, the inputs J and K are:",
      "options": [
        {
          "label": "A",
          "text": "1, X"
        },
        {
          "label": "B",
          "text": "0, X"
        },
        {
          "label": "C",
          "text": "X, 1"
        },
        {
          "label": "D",
          "text": "X, 0"
        }
      ],
      "correctIndex": 0,
      "explanation": "0 → 1 transition in JK FF requires J = 1, K = X."
    },
    {
      "id": "dld-mcq-91",
      "number": 91,
      "topic": "Latches and Flip-Flops",
      "question": "The characteristic equation of a D flip-flop is:",
      "options": [
        {
          "label": "A",
          "text": "Q(next) = D"
        },
        {
          "label": "B",
          "text": "Q(next) = D'"
        },
        {
          "label": "C",
          "text": "Q(next) = D ⊕ Q"
        },
        {
          "label": "D",
          "text": "Q(next) = DQ"
        }
      ],
      "correctIndex": 0,
      "explanation": "D flip-flop copies input D: Q(next) = D."
    },
    {
      "id": "dld-mcq-92",
      "number": 92,
      "topic": "Counters and Shift Registers",
      "question": "The minimum number of flip-flops needed for a MOD-10 counter is:",
      "options": [
        {
          "label": "A",
          "text": "3"
        },
        {
          "label": "B",
          "text": "4"
        },
        {
          "label": "C",
          "text": "5"
        },
        {
          "label": "D",
          "text": "10"
        }
      ],
      "correctIndex": 1,
      "explanation": "2ⁿ ≥ 10 ⇒ n = 4 flip-flops."
    },
    {
      "id": "dld-mcq-93",
      "number": 93,
      "topic": "Counters and Shift Registers",
      "question": "An asynchronous counter is also called a:",
      "options": [
        {
          "label": "A",
          "text": "Ring counter"
        },
        {
          "label": "B",
          "text": "Ripple counter"
        },
        {
          "label": "C",
          "text": "Decade counter"
        },
        {
          "label": "D",
          "text": "Up counter"
        }
      ],
      "correctIndex": 1,
      "explanation": "Asynchronous counters are also called ripple counters."
    },
    {
      "id": "dld-mcq-94",
      "number": 94,
      "topic": "Counters and Shift Registers",
      "question": "A decade counter is a:",
      "options": [
        {
          "label": "A",
          "text": "MOD-8 counter"
        },
        {
          "label": "B",
          "text": "MOD-10 counter"
        },
        {
          "label": "C",
          "text": "MOD-12 counter"
        },
        {
          "label": "D",
          "text": "MOD-16 counter"
        }
      ],
      "correctIndex": 1,
      "explanation": "A decade counter counts 10 states (0–9) ⇒ MOD-10."
    },
    {
      "id": "dld-mcq-95",
      "number": 95,
      "topic": "Counters and Shift Registers",
      "question": "Which shift register accepts data one bit at a time and gives all bits at once?",
      "options": [
        {
          "label": "A",
          "text": "SISO"
        },
        {
          "label": "B",
          "text": "SIPO"
        },
        {
          "label": "C",
          "text": "PISO"
        },
        {
          "label": "D",
          "text": "PIPO"
        }
      ],
      "correctIndex": 1,
      "explanation": "SIPO (Serial-In Parallel-Out) takes bits one by one and outputs all bits simultaneously."
    },
    {
      "id": "dld-mcq-96",
      "number": 96,
      "topic": "State Diagrams and Finite State Machines",
      "question": "In a state diagram, a circle represents a:",
      "options": [
        {
          "label": "A",
          "text": "Transition"
        },
        {
          "label": "B",
          "text": "State"
        },
        {
          "label": "C",
          "text": "Input"
        },
        {
          "label": "D",
          "text": "Output"
        }
      ],
      "correctIndex": 1,
      "explanation": "In a state diagram, a circle represents a State."
    },
    {
      "id": "dld-mcq-97",
      "number": 97,
      "topic": "State Diagrams and Finite State Machines",
      "question": "In a Moore machine, the output depends on:",
      "options": [
        {
          "label": "A",
          "text": "Present input only"
        },
        {
          "label": "B",
          "text": "Present state only"
        },
        {
          "label": "C",
          "text": "Present state and input"
        },
        {
          "label": "D",
          "text": "Next state only"
        }
      ],
      "correctIndex": 1,
      "explanation": "In a Moore machine, output depends only on Present State."
    },
    {
      "id": "dld-mcq-98",
      "number": 98,
      "topic": "State Diagrams and Finite State Machines",
      "question": "In a Mealy machine state diagram, the output is shown on the:",
      "options": [
        {
          "label": "A",
          "text": "States"
        },
        {
          "label": "B",
          "text": "Transitions"
        },
        {
          "label": "C",
          "text": "Clock"
        },
        {
          "label": "D",
          "text": "Registers"
        }
      ],
      "correctIndex": 1,
      "explanation": "In a Mealy machine, outputs are drawn on the transition arrows."
    },
    {
      "id": "dld-mcq-99",
      "number": 99,
      "topic": "State Diagrams and Finite State Machines",
      "question": "A 4-bit register is made of:",
      "options": [
        {
          "label": "A",
          "text": "2 flip-flops"
        },
        {
          "label": "B",
          "text": "4 flip-flops"
        },
        {
          "label": "C",
          "text": "8 flip-flops"
        },
        {
          "label": "D",
          "text": "16 flip-flops"
        }
      ],
      "correctIndex": 1,
      "explanation": "1 flip-flop stores 1 bit, so a 4-bit register uses 4 flip-flops."
    },
    {
      "id": "dld-mcq-100",
      "number": 100,
      "topic": "State Diagrams and Finite State Machines",
      "question": "A timing diagram shows:",
      "options": [
        {
          "label": "A",
          "text": "Signal changes with respect to time"
        },
        {
          "label": "B",
          "text": "The number of gates used"
        },
        {
          "label": "C",
          "text": "Only the truth table"
        },
        {
          "label": "D",
          "text": "Only the next states"
        }
      ],
      "correctIndex": 0,
      "explanation": "A timing diagram shows signal logic changes over time."
    }
  ],
  "threeMarks": [
    {
      "id": "dld-3m-1",
      "number": 1,
      "marks": 3,
      "topic": "DLD Core",
      "question": "Differentiate between analog and digital signals.",
      "answer": "| Feature | Analog Signal | Digital Signal |\n|---|---|---|\n| **Nature** | Continuous in time and value | Discrete (only fixed levels) |\n| **Values** | Infinite possible values | Only two values: `0` and `1` |\n| **Noise Effect** | Easily distorted by noise | Highly immune to noise |\n| **Examples** | Sound wave, temperature | Computer data, switch ON/OFF |"
    },
    {
      "id": "dld-3m-2",
      "number": 2,
      "marks": 3,
      "topic": "Number System Conversions",
      "question": "Convert (2FA)₁₆ to decimal.",
      "answer": "Multiply each digit by powers of `16` (`F = 15, A = 10`):\n\n`(2FA)₁₆ = (2 × 16²) + (15 × 16¹) + (10 × 16⁰)`\n`= 512 + 240 + 10 = 762`\n\n**Answer:** `(2FA)₁₆ = (762)₁₀`"
    },
    {
      "id": "dld-3m-3",
      "number": 3,
      "marks": 3,
      "topic": "DLD Core",
      "question": "Find the 2's complement of 11001100.",
      "answer": "To find the **2's complement**, take the 1's complement and add `1`:\n\n1. **1's complement** of `11001100` = `00110011`\n2. **Add 1:** `00110011 + 1 = 00110100`\n\n**Answer:** `00110100`"
    },
    {
      "id": "dld-3m-4",
      "number": 4,
      "marks": 3,
      "topic": "Boolean Algebra",
      "question": "State the absorption laws and prove that A + AB = A.",
      "answer": "**Absorption Laws:**\n1. `A + AB = A`\n2. `A(A + B) = A`\n\n**Proof of `A + AB = A`:**\n- `LHS = A + AB`\n- `= A·1 + AB` *(Identity law)*\n- `= A(1 + B)` *(Distributive law)*\n- `= A · 1` *(Null law: `1 + B = 1`)*\n- `= A = RHS` *(Identity law)*"
    },
    {
      "id": "dld-3m-5",
      "number": 5,
      "marks": 3,
      "topic": "DLD Core",
      "question": "Define minterm and maxterm.",
      "answer": "- **Minterm (`m`):** A standard **product (AND)** term that contains every variable of the function (either in normal or complemented form). It equals `1` for only one input row (e.g., for `A=1, B=0`, minterm `m2 = A·B'`).\n- **Maxterm (`M`):** A standard **sum (OR)** term that contains every variable of the function. It equals `0` for only one input row (e.g., for `A=1, B=0`, maxterm `M2 = A' + B`)."
    },
    {
      "id": "dld-3m-6",
      "number": 6,
      "marks": 3,
      "topic": "DLD Core",
      "question": "Why are NAND and NOR called universal gates?",
      "answer": "**NAND** and **NOR** are called **universal gates** because:\n\n- Using **only NAND gates** (or **only NOR gates**), we can build all three basic gates: **NOT, AND, and OR**.\n- Since every digital logic circuit can be built from NOT, AND, and OR, any circuit can be implemented using only NAND or only NOR gates.\n- This lowers manufacturing cost by using a single standard gate type."
    },
    {
      "id": "dld-3m-7",
      "number": 7,
      "marks": 3,
      "topic": "DLD Core",
      "question": "State the grouping rules for K-map cells (group sizes and adjacency).",
      "answer": "- **Group Sizes:** Only groups of size `2ⁿ` are allowed — i.e., **1, 2, 4, 8, or 16** cells (never 3, 5, 6, etc.). Always make the **largest** possible group.\n- **Adjacency:** Cells must be adjacent **horizontally or vertically** (never diagonally). Edges wrap around (top wraps to bottom, left wraps to right, and all 4 corners form a valid group of 4).\n- **Overlapping & Redundancy:** Overlapping groups are allowed to make bigger groups, but avoid any redundant group whose 1s are already covered."
    },
    {
      "id": "dld-3m-8",
      "number": 8,
      "marks": 3,
      "topic": "Adders and Subtractors",
      "question": "Write the Boolean expressions for Sum and Cout of a full adder.",
      "answer": "For a **Full Adder** with inputs `A, B, Cin`:\n\n- **Sum:** `Sum = A ⊕ B ⊕ Cin`\n- **Carry Out:** `Cout = AB + BCin + ACin` *(or `AB + Cin(A ⊕ B)`)*"
    },
    {
      "id": "dld-3m-9",
      "number": 9,
      "marks": 3,
      "topic": "DLD Core",
      "question": "Write the Boolean expression for a 2:1 MUX.",
      "answer": "A **2:1 Multiplexer** has data inputs `I0, I1`, select line `S`, and output `Y`:\n\n`Y = S'·I0 + S·I1`\n\n- When `S = 0`, `Y = I0`.\n- When `S = 1`, `Y = I1`."
    },
    {
      "id": "dld-3m-10",
      "number": 10,
      "marks": 3,
      "topic": "Encoders and Decoders",
      "question": "Differentiate between an encoder and a decoder.",
      "answer": "| Feature | Encoder | Decoder |\n|---|---|---|\n| **Function** | Converts `2ⁿ` active input lines into `n`-bit binary code | Converts `n`-bit binary code into `2ⁿ` output lines |\n| **Inputs / Outputs** | More inputs, fewer outputs (e.g., 4-to-2) | Fewer inputs, more outputs (e.g., 2-to-4) |\n| **Basic Gates Used** | OR gates | AND gates (+ NOT gates) |"
    },
    {
      "id": "dld-3m-11",
      "number": 11,
      "marks": 3,
      "topic": "DLD Core",
      "question": "Differentiate between a latch and a flip-flop.",
      "answer": "| Feature | Latch | Flip-Flop |\n|---|---|---|\n| **Triggering** | Level-triggered (uses Enable) | Edge-triggered (uses Clock edge) |\n| **Sensitivity** | Output changes continuously while Enable = 1 | Output changes only at rising/falling clock edge |\n| **Speed & Cost** | Faster, uses fewer gates | Slightly slower, more gates |\n| **Use** | Temporary buffers, registers | Counters, synchronous FSMs |"
    },
    {
      "id": "dld-3m-12",
      "number": 12,
      "marks": 3,
      "topic": "Counters and Shift Registers",
      "question": "Find the minimum number of flip-flops required for a MOD-6 counter and a MOD-20 counter.",
      "answer": "Formula: Find smallest `n` such that `2ⁿ ≥ MOD`.\n\n- **MOD-6 counter:** `2² = 4 < 6`, `2³ = 8 ≥ 6` ⇒ **3 flip-flops**.\n- **MOD-20 counter:** `2⁴ = 16 < 20`, `2⁵ = 32 ≥ 20` ⇒ **5 flip-flops**."
    },
    {
      "id": "dld-3m-13",
      "number": 13,
      "marks": 3,
      "topic": "State Diagrams and State Tables",
      "question": "Define state table and state diagram.",
      "answer": "- **State Table:** A tabular representation of a sequential circuit/FSM listing **Present State, Input, Next State, and Output**.\n- **State Diagram:** A graphical representation of an FSM where **circles** show states and **labeled arrows** show transitions between states."
    },
    {
      "id": "dld-3m-14",
      "number": 14,
      "marks": 3,
      "topic": "State Diagrams and State Tables",
      "question": "Write the state table of a MOD-4 counter.",
      "answer": "A **MOD-4 counter** cycles through 4 states (`00 → 01 → 10 → 11 → 00`):\n\n| Present State | Next State |\n|---|---|\n| `00` | `01` |\n| `01` | `10` |\n| `10` | `11` |\n| `11` | `00` |"
    },
    {
      "id": "dld-3m-15",
      "number": 15,
      "marks": 3,
      "topic": "Finite State Machines and Revision",
      "question": "Differentiate between the Moore and Mealy models.",
      "answer": "| Feature | Moore Model | Mealy Model |\n|---|---|---|\n| **Output depends on** | Present State only | Present State + Present Input |\n| **Output changes** | Only on clock/state change | Immediately if input changes |\n| **Diagram label** | Output written inside state circle | Output written on transition arrow |"
    }
  ],
  "sixMarks": [
    {
      "id": "dld-6m-1",
      "number": 1,
      "marks": 6,
      "topic": "DLD Core",
      "question": "Explain positional notation with examples for binary, octal and hexadecimal. Convert 101.101₂ to decimal.",
      "answer": "### Positional Notation\n\nIn a **positional number system** with base (radix) `r`, each digit's value depends on both the digit itself and its position:\n\n`Value = Σ (digit × rⁱ)` where `i ≥ 0` for integer positions (right to left) and `i < 0` for fractional positions (left to right after the point).\n\n| System | Base (`r`) | Symbols | Example Weights (3 integer, 2 fractional) |\n|---|---|---|---|\n| **Binary** | `2` | `0, 1` | `2²  2¹  2⁰  .  2⁻¹  2⁻²` (`4, 2, 1 . 0.5, 0.25`) |\n| **Octal** | `8` | `0–7` | `8²  8¹  8⁰  .  8⁻¹  8⁻²` (`64, 8, 1 . 1/8, 1/64`) |\n| **Hexadecimal** | `16` | `0–9, A–F` | `16² 16¹ 16⁰ . 16⁻¹ 16⁻²` (`256, 16, 1 . 1/16, 1/256`) |\n\n- **Binary example:** `(110)₂ = 1×2² + 1×2¹ + 0×2⁰ = 4 + 2 + 0 = 6₁₀`\n- **Octal example:** `(25)₈ = 2×8¹ + 5×8⁰ = 16 + 5 = 21₁₀`\n- **Hex example:** `(1A)₁₆ = 1×16¹ + 10×16⁰ = 16 + 10 = 26₁₀`\n\n### Convert `(101.101)₂` to Decimal\n\n| Position | `2²` | `2¹` | `2⁰` | `.` | `2⁻¹` | `2⁻²` | `2⁻³` |\n|---|---|---|---|---|---|---|---|\n| **Bit** | `1` | `0` | `1` | `.` | `1` | `0` | `1` |\n| **Weight** | `4` | `2` | `1` | | `0.5` | `0.25` | `0.125` |\n| **Value** | `4` | `0` | `1` | | `0.5` | `0` | `0.125` |\n\n- **Integer part:** `4 + 0 + 1 = 5`\n- **Fractional part:** `0.5 + 0 + 0.125 = 0.625`\n\n**Answer:** `(101.101)₂ = (5.625)₁₀`"
    },
    {
      "id": "dld-6m-2",
      "number": 2,
      "marks": 6,
      "topic": "Number System Conversions",
      "question": "Convert (725)₈ to decimal and then to binary. Also convert (3AF)₁₆ to decimal and then to binary.",
      "answer": "### 1. Convert `(725)₈` to Decimal and Binary\n\n- **Octal → Decimal:**\n  `(725)₈ = 7×8² + 2×8¹ + 5×8⁰ = 7×64 + 16 + 5 = 448 + 21 = (469)₁₀`\n- **To Binary (3-bit per octal digit):**\n  `7 = 111`, `2 = 010`, `5 = 101` ⇒ `(111010101)₂`\n  *(Check: `256 + 128 + 64 + 16 + 4 + 1 = 469`)*\n\n---\n\n### 2. Convert `(3AF)₁₆` to Decimal and Binary\n\n- **Hex → Decimal (`A = 10, F = 15`):**\n  `(3AF)₁₆ = 3×16² + 10×16¹ + 15×16⁰ = 3×256 + 160 + 15 = 768 + 175 = (943)₁₀`\n- **To Binary (4-bit per hex digit):**\n  `3 = 0011`, `A = 1010`, `F = 1111` ⇒ `(001110101111)₂` (or `1110101111₂`)\n  *(Check: `512 + 256 + 128 + 32 + 8 + 4 + 2 + 1 = 943`)*"
    },
    {
      "id": "dld-6m-3",
      "number": 3,
      "marks": 6,
      "topic": "Binary Arithmetic and Complements",
      "question": "Perform 10110 − 00111 using 2's complement and verify the result in decimal. Then perform 0010 − 0111 using 4-bit 2's complement and interpret the result.",
      "answer": "### Part 1: `10110 − 00111` using 5-bit 2's Complement\n\n- `A = 10110₂` (`22₁₀`), `B = 00111₂` (`7₁₀`)\n- **2's complement of `00111`:** `11000 + 1 = 11001`\n- **Add:**\n```text\n      1 0 1 1 0   (22)\n    + 1 1 0 0 1   (−7)\n    -----------\n  (1) 0 1 1 1 1   (Carry = 1 → discard)\n```\n- **Result:** `01111₂ = 15₁₀`\n- **Decimal Verification:** `22 − 7 = 15`. Verified!\n\n---\n\n### Part 2: `0010 − 0111` using 4-bit 2's Complement\n\n- `A = 0010₂` (`2₁₀`), `B = 0111₂` (`7₁₀`)\n- **2's complement of `0111`:** `1000 + 1 = 1001`\n- **Add:**\n```text\n      0 0 1 0   (2)\n    + 1 0 0 1   (−7)\n    ---------\n  (0) 1 0 1 1   (Carry = 0 → negative result)\n```\n- **Interpretation:** Since carry-out is `0`, `1011` is negative in 2's complement.\n  - Take 2's complement of `1011`: `0100 + 1 = 0101₂ = 5`.\n  - So `1011` represents **`−5₁₀`**, matching `2 − 7 = −5`."
    },
    {
      "id": "dld-6m-4",
      "number": 4,
      "marks": 6,
      "topic": "Boolean Algebra",
      "question": "State and verify both De Morgan's theorems using truth tables. Extend both theorems to three variables.",
      "answer": "### De Morgan's Theorems\n\n1. **First Theorem:** `(A · B)' = A' + B'` *(NAND = Bubbled OR)*\n2. **Second Theorem:** `(A + B)' = A' · B'` *(NOR = Bubbled AND)*\n\n### Truth Table Verification (2 Variables)\n\n| A | B | `(A·B)'` | `A'+B'` | `(A+B)'` | `A'·B'` |\n|---|---|---|---|---|---|\n| 0 | 0 | **1** | **1** | **1** | **1** |\n| 0 | 1 | **1** | **1** | **0** | **0** |\n| 1 | 0 | **1** | **1** | **0** | **0** |\n| 1 | 1 | **0** | **0** | **0** | **0** |\n\nSince `(A·B)' ≡ A'+B'` and `(A+B)' ≡ A'·B'` in all 4 rows, both theorems are verified.\n\n### Extension to Three Variables (`A, B, C`)\n- **First Theorem:** `(A · B · C)' = A' + B' + C'`\n- **Second Theorem:** `(A + B + C)' = A' · B' · C'`"
    },
    {
      "id": "dld-6m-5",
      "number": 5,
      "marks": 6,
      "topic": "Canonical Forms and Boolean Simplification",
      "question": "For F(A,B,C) = Σm(0,1,4,5,6,7), write the canonical SOP and canonical POS expressions, and simplify the function.",
      "answer": "Given `F(A,B,C) = Σm(0, 1, 4, 5, 6, 7)`:\n\n### 1. Canonical SOP (`Σm`)\nWrite each minterm (`1 → A`, `0 → A'`):\n`F = A'B'C' + A'B'C + AB'C' + AB'C + ABC' + ABC`\n\n### 2. Canonical POS (`ΠM`)\nRemaining indices from `{0..7}` are `2 (010)` and `3 (011)` ⇒ `ΠM(2, 3)`:\n`F = (A + B' + C)(A + B' + C')`\n\n### 3. Simplification via K-Map\n```text\n      BC\nA \\   00   01   11   10\n0  |  1 |  1 |  0 |  0 |   (m0, m1)\n1  |  1 |  1 |  1 |  1 |   (m4, m5, m7, m6)\n```\n- **Quad 1 `(m0, m1, m4, m5)`:** Left 2 columns (`B = 0`) ⇒ `B'`\n- **Quad 2 `(m4, m5, m6, m7)`:** Bottom row (`A = 1`) ⇒ `A`\n\n**Simplified Expression:** `F(A,B,C) = A + B'`"
    },
    {
      "id": "dld-6m-6",
      "number": 6,
      "marks": 6,
      "topic": "DLD Core",
      "question": "Implement AND, OR and NOT gates using only NAND gates. Draw the circuits.",
      "answer": "**NAND** is a universal gate (`Y = (A·B)'`). All three basic gates are built using only NAND gates:\n\n### 1. NOT Gate using 1 NAND Gate\nTie both inputs together: `Y = (A·A)' = A'`\n```text\nA ──┬──[ NAND ]o── Y = A'\n    └──┘\n```\n\n### 2. AND Gate using 2 NAND Gates\nFirst NAND gives `(AB)'`; second NAND inverts it to `((AB)')' = AB`:\n```text\nA ──┐\n    [ NAND ]o──(AB)'──┬──[ NAND ]o── Y = AB\nB ──┘                 └──┘\n```\n\n### 3. OR Gate using 3 NAND Gates\nInvert `A` and `B` using two NANDs, then feed `A'` and `B'` into a third NAND (`(A'·B')' = A + B` by De Morgan's law):\n```text\nA ─┬─[ NAND ]o── A' ─┐\n   └─┘               ├─[ NAND ]o── Y = (A'·B')' = A + B\nB ─┬─[ NAND ]o── B' ─┘\n   └─┘\n```"
    },
    {
      "id": "dld-6m-7",
      "number": 7,
      "marks": 6,
      "topic": "DLD Core",
      "question": "Simplify F(A,B,C) = Σm(3,5,6,7) using a K-map.",
      "answer": "### Simplify `F(A,B,C) = Σm(3, 5, 6, 7)` using a 3-Variable K-Map\n\n**Step 1: Identify Minterm Positions**\n- `m3 = 011`, `m5 = 101`, `m6 = 110`, `m7 = 111`\n\n**Step 2: Plot the 3-Variable K-Map**\n```text\n      BC\nA \\   00   01   11   10\n0  |  0 |  0 |  1 |  0 |   (m3)\n1  |  0 |  1 |  1 |  1 |   (m5, m7, m6)\n```\n\n**Step 3: Form Maximum Valid Groups (Pairs)**\n1. **Pair 1 `(m3, m7)`:** Column `BC = 11`; `A` changes (`0→1`), `B=1, C=1` stay constant ⇒ **`BC`**\n2. **Pair 2 `(m5, m7)`:** Row `A = 1`, cols `01` & `11`; `B` changes, `A=1, C=1` stay constant ⇒ **`AC`**\n3. **Pair 3 `(m6, m7)`:** Row `A = 1`, cols `11` & `10`; `C` changes, `A=1, B=1` stay constant ⇒ **`AB`**\n\n**Step 4: Final Simplified Expression**\n`F(A,B,C) = AB + BC + AC` *(Majority function: outputs 1 when at least 2 inputs are 1)*"
    },
    {
      "id": "dld-6m-8",
      "number": 8,
      "marks": 6,
      "topic": "Adders and Subtractors",
      "question": "Explain the half adder with truth table, Boolean expressions and logic circuit. Explain how a full adder is built using two half adders and one OR gate.",
      "answer": "### Half Adder\nA **Half Adder** adds two 1-bit binary numbers (`A` and `B`) and outputs `Sum (S)` and `Carry (C)`.\n\n| A | B | Sum (`A ⊕ B`) | Carry (`A · B`) |\n|---|---|---|---|\n| 0 | 0 | 0 | 0 |\n| 0 | 1 | 1 | 0 |\n| 1 | 0 | 1 | 0 |\n| 1 | 1 | 0 | 1 |\n\n```text\nA ──┬──[ XOR ]──► Sum = A ⊕ B\nB ──┼──[ AND ]──► Carry = A · B\n```\n\n---\n\n### Full Adder Using 2 Half Adders and 1 OR Gate\nA Full Adder adds three bits (`A, B, Cin`):\n- **HA1** adds `A` and `B` → `S1 = A ⊕ B`, `C1 = AB`\n- **HA2** adds `S1` and `Cin` → `Sum = S1 ⊕ Cin = A ⊕ B ⊕ Cin`, `C2 = Cin · (A ⊕ B)`\n- **OR gate** combines carries → `Cout = C1 + C2 = AB + Cin(A ⊕ B)`\n\n```text\nA ──►[ HA 1 ]── S1 ──►[ HA 2 ]──────────► Sum\nB ──►[      ]── C1 ─┐ [      ]── C2 ─┐\n                    │                ├─►[ OR ]──► Cout\nCin ────────────────┴────────────────┘\n```"
    },
    {
      "id": "dld-6m-9",
      "number": 9,
      "marks": 6,
      "topic": "DLD Core",
      "question": "Explain the 4:1 MUX with truth table, Boolean expression and working. How can it be built using 2:1 MUXes?",
      "answer": "### 4:1 Multiplexer (MUX)\n\nA **4:1 MUX** has **4 data inputs** (`I0, I1, I2, I3`), **2 select lines** (`S1, S0`), and **1 output** (`Y`).\n\n```text\nI0 ──┐\nI1 ──┤  4:1   │\nI2 ──┤  MUX   ├──► Y\nI3 ──┘        │\n       ▲   ▲\n       S1  S0\n```\n\n**Truth Table:**\n\n| S1 | S0 | Output `Y` |\n|---|---|---|\n| 0 | 0 | `I0` |\n| 0 | 1 | `I1` |\n| 1 | 0 | `I2` |\n| 1 | 1 | `I3` |\n\n**Boolean Expression:**\n`Y = S1'S0'·I0 + S1'S0·I1 + S1S0'·I2 + S1S0·I3`\n\n**Working:** The 2-bit code on `S1S0` selects exactly one AND gate to pass its input `Ii` through the final OR gate to `Y`.\n\n---\n\n### Building a 4:1 MUX using Three 2:1 MUXes\n\n```text\nI0 ──►[ 2:1 ]\nI1 ──►[ MUX1]──► M1 ──┐\n        ▲ S0          ├──►[ 2:1 ]──► Y\nI2 ──►[ 2:1 ]         │   [ MUX3]\nI3 ──►[ MUX2]──► M2 ──┘     ▲\n        ▲ S0                S1\n```\n- **Stage 1 (`S0`):** MUX1 selects between `I0, I1`; MUX2 selects between `I2, I3`.\n- **Stage 2 (`S1`):** MUX3 selects between `M1` (`S1=0`) and `M2` (`S1=1`)."
    },
    {
      "id": "dld-6m-10",
      "number": 10,
      "marks": 6,
      "topic": "Encoders and Decoders",
      "question": "Explain the 4-to-2 encoder with truth table, Boolean expressions and logic circuit. Then explain the 2-to-4 decoder with truth table and Boolean expressions.",
      "answer": "### 1. 4-to-2 Encoder\nConverts 4 input lines (`D0–D3`) into a 2-bit binary code (`Y1, Y0`).\n\n| Active Input | Y1 | Y0 |\n|---|---|---|\n| `D0` | 0 | 0 |\n| `D1` | 0 | 1 |\n| `D2` | 1 | 0 |\n| `D3` | 1 | 1 |\n\n**Expressions:** `Y1 = D2 + D3`, `Y0 = D1 + D3`\n```text\nD2 ──┐\n     [ OR ]──► Y1\nD3 ──┼────┐\nD1 ───────┼──[ OR ]──► Y0\n```\n\n---\n\n### 2. 2-to-4 Decoder\nConverts 2-bit binary input (`A1, A0`) into 4 separate output lines (`Y0–Y3`).\n\n| A1 | A0 | Y0 | Y1 | Y2 | Y3 |\n|---|---|---|---|---|---|\n| 0 | 0 | **1** | 0 | 0 | 0 |\n| 0 | 1 | 0 | **1** | 0 | 0 |\n| 1 | 0 | 0 | 0 | **1** | 0 |\n| 1 | 1 | 0 | 0 | 0 | **1** |\n\n**Expressions:** `Y0 = A1'A0'`, `Y1 = A1'A0`, `Y2 = A1A0'`, `Y3 = A1A0`"
    },
    {
      "id": "dld-6m-11",
      "number": 11,
      "marks": 6,
      "topic": "DLD Core",
      "question": "Explain SR, JK, D and T flip-flops with characteristic tables and characteristic equations.",
      "answer": "### 1. SR Flip-Flop (`Set–Reset`)\n**Characteristic Equation:** `Q(next) = S + R'Q` *(with `S·R = 0`)*\n\n| S | R | Q(next) | Action |\n|---|---|---|---|\n| 0 | 0 | `Q` | Hold |\n| 0 | 1 | `0` | Reset |\n| 1 | 0 | `1` | Set |\n| 1 | 1 | `Invalid` | Forbidden |\n\n### 2. JK Flip-Flop (Fixes SR invalid state)\n**Characteristic Equation:** `Q(next) = JQ' + K'Q`\n\n| J | K | Q(next) | Action |\n|---|---|---|---|\n| 0 | 0 | `Q` | Hold |\n| 0 | 1 | `0` | Reset |\n| 1 | 0 | `1` | Set |\n| 1 | 1 | `Q'` | **Toggle** |\n\n### 3. D Flip-Flop (`Data / Delay`)\n**Characteristic Equation:** `Q(next) = D`\n\n| D | Q(next) | Action |\n|---|---|---|\n| 0 | `0` | Store `0` |\n| 1 | `1` | Store `1` |\n\n### 4. T Flip-Flop (`Toggle`)\n**Characteristic Equation:** `Q(next) = T ⊕ Q = TQ' + T'Q`\n\n| T | Q(next) | Action |\n|---|---|---|\n| 0 | `Q` | Hold |\n| 1 | `Q'` | Toggle |"
    },
    {
      "id": "dld-6m-12",
      "number": 12,
      "marks": 6,
      "topic": "Counters and Shift Registers",
      "question": "Explain the SISO, SIPO, PISO and PIPO shift registers with block diagrams. Explain the operations of a universal shift register.",
      "answer": "### Four Basic Shift Registers\n\n1. **SISO (Serial-In Serial-Out):** Data enters 1 bit per clock and exits 1 bit per clock (used for time delay).\n```text\nSerial In ──► [FF] ─► [FF] ─► [FF] ─► [FF] ──► Serial Out\n```\n\n2. **SIPO (Serial-In Parallel-Out):** Data enters serially; all bits are read together in parallel (serial-to-parallel conversion).\n```text\nSerial In ──► [FF] ─► [FF] ─► [FF] ─► [FF]\n                │       │       │       │\n                ▼       ▼       ▼       ▼\n               Q3      Q2      Q1      Q0\n```\n\n3. **PISO (Parallel-In Serial-Out):** All bits load at once, then shift out 1 bit per clock (parallel-to-serial conversion).\n```text\n               D3      D2      D1      D0\n                ▼       ▼       ▼       ▼\n              [FF] ─► [FF] ─► [FF] ─► [FF] ──► Serial Out\n```\n\n4. **PIPO (Parallel-In Parallel-Out):** All bits load and output simultaneously in one clock cycle (buffer register).\n```text\n               D3      D2      D1      D0\n                ▼       ▼       ▼       ▼\n              [FF]    [FF]    [FF]    [FF]\n                ▼       ▼       ▼       ▼\n               Q3      Q2      Q1      Q0\n```\n\n### Universal Shift Register Operations\nControlled by mode select lines `(S1, S0)`:\n- `00` → **Hold** (no change)\n- `01` → **Shift Right**\n- `10` → **Shift Left**\n- `11` → **Parallel Load**"
    },
    {
      "id": "dld-6m-13",
      "number": 13,
      "marks": 6,
      "topic": "Counters and Shift Registers",
      "question": "Explain up, down and up/down counters with 3-bit count sequences. Find the number of flip-flops needed for MOD-5, MOD-12 and MOD-32 counters, and the output frequency of a 4-bit counter driven by a 32 kHz clock.",
      "answer": "### Up, Down, and Up/Down Counters (3-Bit Sequences)\n\n1. **Up Counter:** Increments by `1` on every clock pulse.\n   - *3-bit sequence:* `000 → 001 → 010 → 011 → 100 → 101 → 110 → 111 → 000` (`0..7`)\n2. **Down Counter:** Decrements by `1` on every clock pulse.\n   - *3-bit sequence:* `111 → 110 → 101 → 100 → 011 → 010 → 001 → 000 → 111` (`7..0`)\n3. **Up/Down Counter:** Has a control input `M` (`M=0` counts Up; `M=1` counts Down).\n\n---\n\n### Flip-Flops Needed (`2ⁿ ≥ MOD`)\n- **MOD-5:** `2² = 4 < 5`, `2³ = 8 ≥ 5` ⇒ **`3` flip-flops**\n- **MOD-12:** `2³ = 8 < 12`, `2⁴ = 16 ≥ 12` ⇒ **`4` flip-flops**\n- **MOD-32:** `2⁵ = 32 ≥ 32` ⇒ **`5` flip-flops**\n\n### Output Frequency of a 4-Bit Counter (`32 kHz` Clock)\n- Division factor = `2⁴ = 16`\n- `f_out = 32 kHz / 16 = 2 kHz`"
    },
    {
      "id": "dld-6m-14",
      "number": 14,
      "marks": 6,
      "topic": "State Diagrams and State Tables",
      "question": "Draw the state diagram for the state table below. Starting in state A, find the sequence of states and outputs for the input sequence 1, 1, 0, 1.\n\n| Present State | Input | Next State | Output |\n|---|---|---|---|\n| A | 0 | A | 0 |\n| A | 1 | B | 1 |\n| B | 0 | A | 0 |\n| B | 1 | B | 1 |",
      "answer": "### State Diagram\n\n- When input is `0`, both states go to `A` with output `0`.\n- When input is `1`, both states go to `B` with output `1`.\n\n```text\n     0/0                 1/1\n   ┌─────┐             ┌─────┐\n   ▼     │   1/1       ▼     │\n ( A ) ──────────► ( B ) ────┘\n   ▲                 │\n   └─────────────────┘\n           0/0\n```\n*(Arrow label format: `Input / Output`)*\n\n### Trace for Input Sequence `1, 1, 0, 1` (Starting in `A`)\n\n| Step | Present State | Input | Next State | Output |\n|---|---|---|---|---|\n| 1 | `A` | `1` | **`B`** | **`1`** |\n| 2 | `B` | `1` | **`B`** | **`1`** |\n| 3 | `B` | `0` | **`A`** | **`0`** |\n| 4 | `A` | `1` | **`B`** | **`1`** |\n\n- **Sequence of States:** `A → B → B → A → B`\n- **Output Sequence:** `1, 1, 0, 1`"
    },
    {
      "id": "dld-6m-15",
      "number": 15,
      "marks": 6,
      "topic": "Finite State Machines and Revision",
      "question": "Explain the Moore and Mealy models of a finite state machine with output formulas and a comparison table.",
      "answer": "### 1. Moore Machine\n- Output depends **only on Present State**:\n  `Output = f(Present State)`\n- Output changes only when the FSM transitions to a new state on a clock edge.\n\n```text\nInputs ──►[ Next State Logic ]──►[ Memory (FFs) ]──►[ Output Logic ]──► Outputs\n```\n\n### 2. Mealy Machine\n- Output depends on **Present State AND Present Input**:\n  `Output = f(Present State, Input)`\n- Output can change immediately when input changes, even before the next clock edge.\n\n```text\nInputs ──┬──►[ Next State Logic ]──►[ Memory (FFs) ]──┐\n         │                                            ├──►[ Output Logic ]──► Outputs\n         └────────────────────────────────────────────┘\n```\n\n### Comparison Table\n\n| Feature | Moore Model | Mealy Model |\n|---|---|---|\n| **Output Formula** | `f(Present State)` | `f(Present State, Input)` |\n| **Output Label Location** | Inside state circles | On transition arrows |\n| **Response Time** | Next clock cycle | Immediate (faster response) |\n| **Number of States** | Usually more states | Usually fewer states |\n| **Design Complexity** | Simpler, glitch-free | Slightly more sensitive to input glitches |"
    }
  ],
  "samplePapers": [
    {
      "id": "dld-sp-1",
      "title": "DLD Sample Paper 1",
      "totalMarks": 60,
      "subtitle": "Full 60-Mark Theory Examination Paper (with solutions)",
      "instructions": [
        "Attempt all questions.",
        "Make suitable assumptions wherever necessary.",
        "Figures to the right indicate full marks.",
        "Q.3, Q.4 and Q.5 have an internal choice (OR) in part (c).",
        "Draw neat truth tables, logic circuits, K-maps and diagrams wherever required, and show all steps in conversions and simplifications.",
        "Expected answer length: about **1 page** for a 3-mark question and about **2 pages** for a 6-mark question.",
        "A' (prime) means the complement (NOT) of A."
      ],
      "sections": [
        {
          "title": "Q.1 Multiple Choice Questions (1 mark each) — [12]",
          "mcqs": [
            {
              "id": "dld-sp-1-q1-1",
              "number": 1,
              "topic": "General",
              "question": "The base of the hexadecimal number system is:",
              "options": [
                {
                  "label": "A",
                  "text": "8"
                },
                {
                  "label": "B",
                  "text": "10"
                },
                {
                  "label": "C",
                  "text": "12"
                },
                {
                  "label": "D",
                  "text": "16"
                }
              ],
              "correctIndex": 3,
              "explanation": "Hexadecimal is a base-16 number system (digits 0–9 and A–F)."
            },
            {
              "id": "dld-sp-1-q1-2",
              "number": 2,
              "topic": "Number Systems",
              "question": "Which digit is not valid in the octal number system?",
              "options": [
                {
                  "label": "A",
                  "text": "5"
                },
                {
                  "label": "B",
                  "text": "0"
                },
                {
                  "label": "C",
                  "text": "7"
                },
                {
                  "label": "D",
                  "text": "8"
                }
              ],
              "correctIndex": 3,
              "explanation": "Octal uses digits 0 to 7 only; 8 is invalid."
            },
            {
              "id": "dld-sp-1-q1-3",
              "number": 3,
              "topic": "General",
              "question": "The 2's complement of 0011 is:",
              "options": [
                {
                  "label": "A",
                  "text": "1100"
                },
                {
                  "label": "B",
                  "text": "0100"
                },
                {
                  "label": "C",
                  "text": "1110"
                },
                {
                  "label": "D",
                  "text": "1101"
                }
              ],
              "correctIndex": 3,
              "explanation": "1's complement of 0011 is 1100; adding 1 gives 1101."
            },
            {
              "id": "dld-sp-1-q1-4",
              "number": 4,
              "topic": "Boolean Algebra",
              "question": "According to the null (dominance) law, A + 1 equals:",
              "options": [
                {
                  "label": "A",
                  "text": "0"
                },
                {
                  "label": "B",
                  "text": "A'"
                },
                {
                  "label": "C",
                  "text": "A"
                },
                {
                  "label": "D",
                  "text": "1"
                }
              ],
              "correctIndex": 3,
              "explanation": "Null (dominance) law: A + 1 = 1."
            },
            {
              "id": "dld-sp-1-q1-5",
              "number": 5,
              "topic": "General",
              "question": "Which gate outputs 1 when its inputs are different?",
              "options": [
                {
                  "label": "A",
                  "text": "XOR"
                },
                {
                  "label": "B",
                  "text": "AND"
                },
                {
                  "label": "C",
                  "text": "XNOR"
                },
                {
                  "label": "D",
                  "text": "NOR"
                }
              ],
              "correctIndex": 0,
              "explanation": "XOR outputs 1 when inputs are different (0,1 or 1,0)."
            },
            {
              "id": "dld-sp-1-q1-6",
              "number": 6,
              "topic": "Karnaugh Maps",
              "question": "F(A,B,C) = Σm(1,3,5,7) simplifies to:",
              "options": [
                {
                  "label": "A",
                  "text": "C'"
                },
                {
                  "label": "B",
                  "text": "B"
                },
                {
                  "label": "C",
                  "text": "C"
                },
                {
                  "label": "D",
                  "text": "A"
                }
              ],
              "correctIndex": 2,
              "explanation": "Minterms 1(001), 3(011), 5(101), 7(111) all have C = 1 ⇒ simplifies to C."
            },
            {
              "id": "dld-sp-1-q1-7",
              "number": 7,
              "topic": "General",
              "question": "How many select lines does an 8:1 MUX have?",
              "options": [
                {
                  "label": "A",
                  "text": "3"
                },
                {
                  "label": "B",
                  "text": "2"
                },
                {
                  "label": "C",
                  "text": "4"
                },
                {
                  "label": "D",
                  "text": "8"
                }
              ],
              "correctIndex": 0,
              "explanation": "2ⁿ = 8 ⇒ n = 3 select lines."
            },
            {
              "id": "dld-sp-1-q1-8",
              "number": 8,
              "topic": "Adders and Subtractors",
              "question": "A full adder can be constructed using:",
              "options": [
                {
                  "label": "A",
                  "text": "2 half adders and 1 AND gate"
                },
                {
                  "label": "B",
                  "text": "1 half adder and 1 XOR gate"
                },
                {
                  "label": "C",
                  "text": "3 half adders"
                },
                {
                  "label": "D",
                  "text": "2 half adders and 1 OR gate"
                }
              ],
              "correctIndex": 3,
              "explanation": "A full adder uses 2 half adders and 1 OR gate."
            },
            {
              "id": "dld-sp-1-q1-9",
              "number": 9,
              "topic": "General",
              "question": "In a 3-to-8 decoder, if A2A1A0 = 101, which output is active?",
              "options": [
                {
                  "label": "A",
                  "text": "Y4"
                },
                {
                  "label": "B",
                  "text": "Y5"
                },
                {
                  "label": "C",
                  "text": "Y6"
                },
                {
                  "label": "D",
                  "text": "Y3"
                }
              ],
              "correctIndex": 1,
              "explanation": "Binary 101 equals decimal 5, so output Y5 is active."
            },
            {
              "id": "dld-sp-1-q1-10",
              "number": 10,
              "topic": "Sequential Logic Circuits (Latches and Flip-Flops)",
              "question": "When J = K = 1, a JK flip-flop:",
              "options": [
                {
                  "label": "A",
                  "text": "Enters an invalid state"
                },
                {
                  "label": "B",
                  "text": "Resets"
                },
                {
                  "label": "C",
                  "text": "Toggles"
                },
                {
                  "label": "D",
                  "text": "Sets"
                }
              ],
              "correctIndex": 2,
              "explanation": "In a JK flip-flop, J = K = 1 toggles the output (Qnext = Q')."
            },
            {
              "id": "dld-sp-1-q1-11",
              "number": 11,
              "topic": "Counters and Shift Registers",
              "question": "A decade counter is a:",
              "options": [
                {
                  "label": "A",
                  "text": "MOD-8 counter"
                },
                {
                  "label": "B",
                  "text": "MOD-12 counter"
                },
                {
                  "label": "C",
                  "text": "MOD-10 counter"
                },
                {
                  "label": "D",
                  "text": "MOD-16 counter"
                }
              ],
              "correctIndex": 2,
              "explanation": "A decade counter counts 10 states (0–9) ⇒ MOD-10 counter."
            },
            {
              "id": "dld-sp-1-q1-12",
              "number": 12,
              "topic": "Finite State Machines and Revision",
              "question": "In a Mealy machine state diagram, the output is shown on the:",
              "options": [
                {
                  "label": "A",
                  "text": "Registers"
                },
                {
                  "label": "B",
                  "text": "States"
                },
                {
                  "label": "C",
                  "text": "Clock"
                },
                {
                  "label": "D",
                  "text": "Transitions"
                }
              ],
              "correctIndex": 3,
              "explanation": "In a Mealy machine, outputs are written on the transition arrows (input/output)."
            }
          ]
        },
        {
          "title": "Q.2 — [12]",
          "questions": [
            {
              "id": "dld-sp-1-Q.2-a",
              "label": "Q.2 (a)",
              "marks": 3,
              "question": "Differentiate between analog and digital signals.",
              "answer": "| Feature | Analog Signal | Digital Signal |\n|---|---|---|\n| **Nature** | Continuous in time and value | Discrete (only fixed levels) |\n| **Values** | Infinite possible values | Only two values: `0` and `1` |\n| **Noise Effect** | Easily distorted by noise | Highly immune to noise |\n| **Examples** | Sound wave, temperature | Computer data, switch ON/OFF |",
              "isOrOption": false
            },
            {
              "id": "dld-sp-1-Q.2-b",
              "label": "Q.2 (b)",
              "marks": 3,
              "question": "Convert (72)₁₀ to binary.",
              "answer": "Divide `(72)₁₀` repeatedly by `2`:\n\n- `72 ÷ 2 = 36`, R = **`0`**\n- `36 ÷ 2 = 18`, R = **`0`**\n- `18 ÷ 2 = 9`, R = **`0`**\n- `9 ÷ 2 = 4`, R = **`1`**\n- `4 ÷ 2 = 2`, R = **`0`**\n- `2 ÷ 2 = 1`, R = **`0`**\n- `1 ÷ 2 = 0`, R = **`1`**\n\n**Answer:** `(72)₁₀ = (1001000)₂`",
              "isOrOption": false
            },
            {
              "id": "dld-sp-1-Q.2-c",
              "label": "Q.2 (c)",
              "marks": 6,
              "question": "Perform 10110 − 00111 using 2's complement and verify the result in decimal. Then perform 0010 − 0111 using 4-bit 2's complement and interpret the result.",
              "answer": "### Part 1: `10110 − 00111` using 5-bit 2's Complement\n\n- `A = 10110₂` (`22₁₀`), `B = 00111₂` (`7₁₀`)\n- **2's complement of `00111`:** `11000 + 1 = 11001`\n- **Add:**\n```text\n      1 0 1 1 0   (22)\n    + 1 1 0 0 1   (−7)\n    -----------\n  (1) 0 1 1 1 1   (Carry = 1 → discard)\n```\n- **Result:** `01111₂ = 15₁₀`\n- **Decimal Verification:** `22 − 7 = 15`. Verified!\n\n---\n\n### Part 2: `0010 − 0111` using 4-bit 2's Complement\n\n- `A = 0010₂` (`2₁₀`), `B = 0111₂` (`7₁₀`)\n- **2's complement of `0111`:** `1000 + 1 = 1001`\n- **Add:**\n```text\n      0 0 1 0   (2)\n    + 1 0 0 1   (−7)\n    ---------\n  (0) 1 0 1 1   (Carry = 0 → negative result)\n```\n- **Interpretation:** Since carry-out is `0`, `1011` is negative in 2's complement.\n  - Take 2's complement of `1011`: `0100 + 1 = 0101₂ = 5`.\n  - So `1011` represents **`−5₁₀`**, matching `2 − 7 = −5`.",
              "isOrOption": false
            }
          ]
        },
        {
          "title": "Q.3 — [12]",
          "questions": [
            {
              "id": "dld-sp-1-Q.3-a",
              "label": "Q.3 (a)",
              "marks": 3,
              "question": "Why are NAND and NOR called universal gates?",
              "answer": "**NAND** and **NOR** are called **universal gates** because:\n\n- Using **only NAND gates** (or **only NOR gates**), we can build all three basic gates: **NOT, AND, and OR**.\n- Since every digital logic circuit can be built from NOT, AND, and OR, any circuit can be implemented using only NAND or only NOR gates.\n- This lowers manufacturing cost by using a single standard gate type.",
              "isOrOption": false
            },
            {
              "id": "dld-sp-1-Q.3-b",
              "label": "Q.3 (b)",
              "marks": 3,
              "question": "State the absorption laws and prove that A + AB = A.",
              "answer": "**Absorption Laws:**\n1. `A + AB = A`\n2. `A(A + B) = A`\n\n**Proof of `A + AB = A`:**\n- `LHS = A + AB`\n- `= A·1 + AB` *(Identity law)*\n- `= A(1 + B)` *(Distributive law)*\n- `= A · 1` *(Null law: `1 + B = 1`)*\n- `= A = RHS` *(Identity law)*",
              "isOrOption": false
            },
            {
              "id": "dld-sp-1-Q.3-c",
              "label": "Q.3 (c)",
              "marks": 6,
              "question": "Simplify F(A,B,C) = Σm(3,5,6,7) using a K-map.",
              "answer": "### Simplify `F(A,B,C) = Σm(3, 5, 6, 7)` using a 3-Variable K-Map\n\n**Step 1: Identify Minterm Positions**\n- `m3 = 011`, `m5 = 101`, `m6 = 110`, `m7 = 111`\n\n**Step 2: Plot the 3-Variable K-Map**\n```text\n      BC\nA \\   00   01   11   10\n0  |  0 |  0 |  1 |  0 |   (m3)\n1  |  0 |  1 |  1 |  1 |   (m5, m7, m6)\n```\n\n**Step 3: Form Maximum Valid Groups (Pairs)**\n1. **Pair 1 `(m3, m7)`:** Column `BC = 11`; `A` changes (`0→1`), `B=1, C=1` stay constant ⇒ **`BC`**\n2. **Pair 2 `(m5, m7)`:** Row `A = 1`, cols `01` & `11`; `B` changes, `A=1, C=1` stay constant ⇒ **`AC`**\n3. **Pair 3 `(m6, m7)`:** Row `A = 1`, cols `11` & `10`; `C` changes, `A=1, B=1` stay constant ⇒ **`AB`**\n\n**Step 4: Final Simplified Expression**\n`F(A,B,C) = AB + BC + AC` *(Majority function: outputs 1 when at least 2 inputs are 1)*",
              "isOrOption": false
            },
            {
              "id": "dld-sp-1-Q.3-c-or",
              "label": "Q.3 (c) [OR]",
              "marks": 6,
              "question": "Explain the half adder with truth table, Boolean expressions and logic circuit. Explain how a full adder is built using two half adders and one OR gate.",
              "answer": "### Half Adder\nA **Half Adder** adds two 1-bit binary numbers (`A` and `B`) and outputs `Sum (S)` and `Carry (C)`.\n\n| A | B | Sum (`A ⊕ B`) | Carry (`A · B`) |\n|---|---|---|---|\n| 0 | 0 | 0 | 0 |\n| 0 | 1 | 1 | 0 |\n| 1 | 0 | 1 | 0 |\n| 1 | 1 | 0 | 1 |\n\n```text\nA ──┬──[ XOR ]──► Sum = A ⊕ B\nB ──┼──[ AND ]──► Carry = A · B\n```\n\n---\n\n### Full Adder Using 2 Half Adders and 1 OR Gate\nA Full Adder adds three bits (`A, B, Cin`):\n- **HA1** adds `A` and `B` → `S1 = A ⊕ B`, `C1 = AB`\n- **HA2** adds `S1` and `Cin` → `Sum = S1 ⊕ Cin = A ⊕ B ⊕ Cin`, `C2 = Cin · (A ⊕ B)`\n- **OR gate** combines carries → `Cout = C1 + C2 = AB + Cin(A ⊕ B)`\n\n```text\nA ──►[ HA 1 ]── S1 ──►[ HA 2 ]──────────► Sum\nB ──►[      ]── C1 ─┐ [      ]── C2 ─┐\n                    │                ├─►[ OR ]──► Cout\nCin ────────────────┴────────────────┘\n```",
              "isOrOption": true
            }
          ]
        },
        {
          "title": "Q.4 — [12]",
          "questions": [
            {
              "id": "dld-sp-1-Q.4-a",
              "label": "Q.4 (a)",
              "marks": 3,
              "question": "Differentiate between an encoder and a decoder.",
              "answer": "| Feature | Encoder | Decoder |\n|---|---|---|\n| **Function** | Converts `2ⁿ` active input lines into `n`-bit binary code | Converts `n`-bit binary code into `2ⁿ` output lines |\n| **Inputs / Outputs** | More inputs, fewer outputs (e.g., 4-to-2) | Fewer inputs, more outputs (e.g., 2-to-4) |\n| **Basic Gates Used** | OR gates | AND gates (+ NOT gates) |",
              "isOrOption": false
            },
            {
              "id": "dld-sp-1-Q.4-b",
              "label": "Q.4 (b)",
              "marks": 3,
              "question": "Write the truth table of a half subtractor.",
              "answer": "A **Half Subtractor** calculates `A − B` with outputs `Difference (D = A ⊕ B)` and `Borrow (Bout = A'B)`:\n\n| A | B | Difference (`D`) | Borrow (`Bout`) |\n|---|---|---|---|\n| 0 | 0 | 0 | 0 |\n| 0 | 1 | **1** | **1** |\n| 1 | 0 | **1** | **0** |\n| 1 | 1 | 0 | 0 |",
              "isOrOption": false
            },
            {
              "id": "dld-sp-1-Q.4-c",
              "label": "Q.4 (c)",
              "marks": 6,
              "question": "Explain the 2:1 MUX with truth table, Boolean expression and logic circuit using basic gates. Explain the 1:2 DEMUX in the same way.",
              "answer": "### 1. 2:1 Multiplexer (MUX)\nSelects one of two inputs (`I0, I1`) using select line `S`.\n\n| S | Output `Y` |\n|---|---|\n| 0 | `I0` |\n| 1 | `I1` |\n\n**Expression:** `Y = S'·I0 + S·I1`\n\n```text\nI0 ─────────[ AND ]──┐\nS ──┬─[NOT]─[     ]  ├──[ OR ]──► Y\n    └───────[ AND ]──┘\nI1 ─────────[     ]\n```\n\n---\n\n### 2. 1:2 Demultiplexer (DEMUX)\nRoutes single data input `D` to one of two outputs (`Y0, Y1`) using `S`.\n\n| S | Y0 | Y1 |\n|---|---|---|\n| 0 | `D` | `0` |\n| 1 | `0` | `D` |\n\n**Expressions:** `Y0 = S'·D`, `Y1 = S·D`\n\n```text\nD ──┬───────[ AND ]──► Y0 = S'·D\n    │  ┌[NOT]\nS ──┼──┘\n    └───────[ AND ]──► Y1 = S·D\nD ──────────[     ]\n```",
              "isOrOption": false
            },
            {
              "id": "dld-sp-1-Q.4-c-or",
              "label": "Q.4 (c) [OR]",
              "marks": 6,
              "question": "Explain the SISO, SIPO, PISO and PIPO shift registers with block diagrams. Explain the operations of a universal shift register.",
              "answer": "### Four Basic Shift Registers\n\n1. **SISO (Serial-In Serial-Out):** Data enters 1 bit per clock and exits 1 bit per clock (used for time delay).\n```text\nSerial In ──► [FF] ─► [FF] ─► [FF] ─► [FF] ──► Serial Out\n```\n\n2. **SIPO (Serial-In Parallel-Out):** Data enters serially; all bits are read together in parallel (serial-to-parallel conversion).\n```text\nSerial In ──► [FF] ─► [FF] ─► [FF] ─► [FF]\n                │       │       │       │\n                ▼       ▼       ▼       ▼\n               Q3      Q2      Q1      Q0\n```\n\n3. **PISO (Parallel-In Serial-Out):** All bits load at once, then shift out 1 bit per clock (parallel-to-serial conversion).\n```text\n               D3      D2      D1      D0\n                ▼       ▼       ▼       ▼\n              [FF] ─► [FF] ─► [FF] ─► [FF] ──► Serial Out\n```\n\n4. **PIPO (Parallel-In Parallel-Out):** All bits load and output simultaneously in one clock cycle (buffer register).\n```text\n               D3      D2      D1      D0\n                ▼       ▼       ▼       ▼\n              [FF]    [FF]    [FF]    [FF]\n                ▼       ▼       ▼       ▼\n               Q3      Q2      Q1      Q0\n```\n\n### Universal Shift Register Operations\nControlled by mode select lines `(S1, S0)`:\n- `00` → **Hold** (no change)\n- `01` → **Shift Right**\n- `10` → **Shift Left**\n- `11` → **Parallel Load**",
              "isOrOption": true
            }
          ]
        },
        {
          "title": "Q.5 — [12]",
          "questions": [
            {
              "id": "dld-sp-1-Q.5-a",
              "label": "Q.5 (a)",
              "marks": 3,
              "question": "Find the minimum number of flip-flops required for a MOD-6 counter and a MOD-20 counter.",
              "answer": "Formula: Find smallest `n` such that `2ⁿ ≥ MOD`.\n\n- **MOD-6 counter:** `2² = 4 < 6`, `2³ = 8 ≥ 6` ⇒ **3 flip-flops**.\n- **MOD-20 counter:** `2⁴ = 16 < 20`, `2⁵ = 32 ≥ 20` ⇒ **5 flip-flops**.",
              "isOrOption": false
            },
            {
              "id": "dld-sp-1-Q.5-b",
              "label": "Q.5 (b)",
              "marks": 3,
              "question": "What is a finite state machine (FSM)? List its main elements.",
              "answer": "A **Finite State Machine (FSM)** is a sequential digital system with a finite number of states that remembers its current condition and moves to a next state based on inputs.\n\n**Main Elements:**\n1. **States** (stored in flip-flops)\n2. **Inputs**\n3. **Transitions** (Next State logic)\n4. **Outputs** (and Clock signal)",
              "isOrOption": false
            },
            {
              "id": "dld-sp-1-Q.5-c",
              "label": "Q.5 (c)",
              "marks": 6,
              "question": "Explain SR, JK, D and T flip-flops with characteristic tables and characteristic equations.",
              "answer": "### 1. SR Flip-Flop (`Set–Reset`)\n**Characteristic Equation:** `Q(next) = S + R'Q` *(with `S·R = 0`)*\n\n| S | R | Q(next) | Action |\n|---|---|---|---|\n| 0 | 0 | `Q` | Hold |\n| 0 | 1 | `0` | Reset |\n| 1 | 0 | `1` | Set |\n| 1 | 1 | `Invalid` | Forbidden |\n\n### 2. JK Flip-Flop (Fixes SR invalid state)\n**Characteristic Equation:** `Q(next) = JQ' + K'Q`\n\n| J | K | Q(next) | Action |\n|---|---|---|---|\n| 0 | 0 | `Q` | Hold |\n| 0 | 1 | `0` | Reset |\n| 1 | 0 | `1` | Set |\n| 1 | 1 | `Q'` | **Toggle** |\n\n### 3. D Flip-Flop (`Data / Delay`)\n**Characteristic Equation:** `Q(next) = D`\n\n| D | Q(next) | Action |\n|---|---|---|\n| 0 | `0` | Store `0` |\n| 1 | `1` | Store `1` |\n\n### 4. T Flip-Flop (`Toggle`)\n**Characteristic Equation:** `Q(next) = T ⊕ Q = TQ' + T'Q`\n\n| T | Q(next) | Action |\n|---|---|---|\n| 0 | `Q` | Hold |\n| 1 | `Q'` | Toggle |",
              "isOrOption": false
            },
            {
              "id": "dld-sp-1-Q.5-c-or",
              "label": "Q.5 (c) [OR]",
              "marks": 6,
              "question": "Explain the Moore and Mealy models of a finite state machine with output formulas and a comparison table.",
              "answer": "### 1. Moore Machine\n- Output depends **only on Present State**:\n  `Output = f(Present State)`\n- Output changes only when the FSM transitions to a new state on a clock edge.\n\n```text\nInputs ──►[ Next State Logic ]──►[ Memory (FFs) ]──►[ Output Logic ]──► Outputs\n```\n\n### 2. Mealy Machine\n- Output depends on **Present State AND Present Input**:\n  `Output = f(Present State, Input)`\n- Output can change immediately when input changes, even before the next clock edge.\n\n```text\nInputs ──┬──►[ Next State Logic ]──►[ Memory (FFs) ]──┐\n         │                                            ├──►[ Output Logic ]──► Outputs\n         └────────────────────────────────────────────┘\n```\n\n### Comparison Table\n\n| Feature | Moore Model | Mealy Model |\n|---|---|---|\n| **Output Formula** | `f(Present State)` | `f(Present State, Input)` |\n| **Output Label Location** | Inside state circles | On transition arrows |\n| **Response Time** | Next clock cycle | Immediate (faster response) |\n| **Number of States** | Usually more states | Usually fewer states |\n| **Design Complexity** | Simpler, glitch-free | Slightly more sensitive to input glitches |",
              "isOrOption": true
            }
          ]
        }
      ]
    },
    {
      "id": "dld-sp-2",
      "title": "DLD Sample Paper 2",
      "totalMarks": 60,
      "subtitle": "Full 60-Mark Theory Examination Paper (with solutions)",
      "instructions": [
        "Attempt all questions.",
        "Make suitable assumptions wherever necessary.",
        "Figures to the right indicate full marks.",
        "Q.3, Q.4 and Q.5 have an internal choice (OR) in part (c).",
        "Draw neat truth tables, logic circuits, K-maps and diagrams wherever required, and show all steps in conversions and simplifications.",
        "Expected answer length: about **1 page** for a 3-mark question and about **2 pages** for a 6-mark question.",
        "A' (prime) means the complement (NOT) of A."
      ],
      "sections": [
        {
          "title": "Q.1 Multiple Choice Questions (1 mark each) — [12]",
          "mcqs": [
            {
              "id": "dld-sp-2-q1-1",
              "number": 1,
              "topic": "General",
              "question": "Which of the following is an analog signal?",
              "options": [
                {
                  "label": "A",
                  "text": "Switch ON/OFF"
                },
                {
                  "label": "B",
                  "text": "Logic 1"
                },
                {
                  "label": "C",
                  "text": "Binary data"
                },
                {
                  "label": "D",
                  "text": "Sound wave"
                }
              ],
              "correctIndex": 3,
              "explanation": "A sound wave varies continuously over time, so it is an analog signal."
            },
            {
              "id": "dld-sp-2-q1-2",
              "number": 2,
              "topic": "Number Systems",
              "question": "The decimal value of the hexadecimal digit D is:",
              "options": [
                {
                  "label": "A",
                  "text": "11"
                },
                {
                  "label": "B",
                  "text": "14"
                },
                {
                  "label": "C",
                  "text": "12"
                },
                {
                  "label": "D",
                  "text": "13"
                }
              ],
              "correctIndex": 3,
              "explanation": "In hexadecimal: A=10, B=11, C=12, D=13, E=14, F=15."
            },
            {
              "id": "dld-sp-2-q1-3",
              "number": 3,
              "topic": "General",
              "question": "(255)₁₀ in hexadecimal is:",
              "options": [
                {
                  "label": "A",
                  "text": "FF"
                },
                {
                  "label": "B",
                  "text": "1F"
                },
                {
                  "label": "C",
                  "text": "EF"
                },
                {
                  "label": "D",
                  "text": "FE"
                }
              ],
              "correctIndex": 0,
              "explanation": "255 ÷ 16 = 15 (F) remainder 15 (F) ⇒ FF₁₆."
            },
            {
              "id": "dld-sp-2-q1-4",
              "number": 4,
              "topic": "Binary Arithmetic and Complements",
              "question": "In subtraction using 2's complement, the final carry is:",
              "options": [
                {
                  "label": "A",
                  "text": "Shifted left"
                },
                {
                  "label": "B",
                  "text": "Added to the result"
                },
                {
                  "label": "C",
                  "text": "Ignored"
                },
                {
                  "label": "D",
                  "text": "Complemented"
                }
              ],
              "correctIndex": 2,
              "explanation": "In 2's complement subtraction, any final carry-out is ignored/discarded."
            },
            {
              "id": "dld-sp-2-q1-5",
              "number": 5,
              "topic": "Boolean Algebra",
              "question": "(AB)' is equal to:",
              "options": [
                {
                  "label": "A",
                  "text": "A'B'"
                },
                {
                  "label": "B",
                  "text": "AB"
                },
                {
                  "label": "C",
                  "text": "A + B"
                },
                {
                  "label": "D",
                  "text": "A' + B'"
                }
              ],
              "correctIndex": 3,
              "explanation": "De Morgan's theorem: (AB)' = A' + B'."
            },
            {
              "id": "dld-sp-2-q1-6",
              "number": 6,
              "topic": "Logic Gates and Universal Gates",
              "question": "How many NAND gates are needed to build an AND gate?",
              "options": [
                {
                  "label": "A",
                  "text": "2"
                },
                {
                  "label": "B",
                  "text": "3"
                },
                {
                  "label": "C",
                  "text": "4"
                },
                {
                  "label": "D",
                  "text": "1"
                }
              ],
              "correctIndex": 0,
              "explanation": "AND using NAND takes 2 NAND gates: one NAND followed by a NAND inverter."
            },
            {
              "id": "dld-sp-2-q1-7",
              "number": 7,
              "topic": "Karnaugh Maps",
              "question": "A 4-variable K-map contains how many cells?",
              "options": [
                {
                  "label": "A",
                  "text": "16"
                },
                {
                  "label": "B",
                  "text": "8"
                },
                {
                  "label": "C",
                  "text": "12"
                },
                {
                  "label": "D",
                  "text": "32"
                }
              ],
              "correctIndex": 0,
              "explanation": "A 4-variable K-map has 2⁴ = 16 cells."
            },
            {
              "id": "dld-sp-2-q1-8",
              "number": 8,
              "topic": "General",
              "question": "How many select lines does an 8:1 MUX have?",
              "options": [
                {
                  "label": "A",
                  "text": "4"
                },
                {
                  "label": "B",
                  "text": "2"
                },
                {
                  "label": "C",
                  "text": "3"
                },
                {
                  "label": "D",
                  "text": "8"
                }
              ],
              "correctIndex": 2,
              "explanation": "2ⁿ = 8 ⇒ n = 3 select lines."
            },
            {
              "id": "dld-sp-2-q1-9",
              "number": 9,
              "topic": "Multiplexers and Demultiplexers",
              "question": "How many select lines does a 1:4 DEMUX have?",
              "options": [
                {
                  "label": "A",
                  "text": "3"
                },
                {
                  "label": "B",
                  "text": "4"
                },
                {
                  "label": "C",
                  "text": "1"
                },
                {
                  "label": "D",
                  "text": "2"
                }
              ],
              "correctIndex": 3,
              "explanation": "1:4 DEMUX has 4 outputs = 2², so it needs 2 select lines."
            },
            {
              "id": "dld-sp-2-q1-10",
              "number": 10,
              "topic": "Counters and Shift Registers",
              "question": "Which shift register accepts data one bit at a time and gives all bits at once?",
              "options": [
                {
                  "label": "A",
                  "text": "PIPO"
                },
                {
                  "label": "B",
                  "text": "SISO"
                },
                {
                  "label": "C",
                  "text": "PISO"
                },
                {
                  "label": "D",
                  "text": "SIPO"
                }
              ],
              "correctIndex": 3,
              "explanation": "Serial-In Parallel-Out (SIPO) receives bits serially and outputs all bits simultaneously."
            },
            {
              "id": "dld-sp-2-q1-11",
              "number": 11,
              "topic": "Finite State Machines and Revision",
              "question": "In a Moore machine, the output depends on:",
              "options": [
                {
                  "label": "A",
                  "text": "Present input only"
                },
                {
                  "label": "B",
                  "text": "Present state only"
                },
                {
                  "label": "C",
                  "text": "Next state only"
                },
                {
                  "label": "D",
                  "text": "Present state and input"
                }
              ],
              "correctIndex": 1,
              "explanation": "In a Moore machine, output depends on Present State only."
            },
            {
              "id": "dld-sp-2-q1-12",
              "number": 12,
              "topic": "State Diagrams and State Tables",
              "question": "In a state diagram, a circle represents a:",
              "options": [
                {
                  "label": "A",
                  "text": "Transition"
                },
                {
                  "label": "B",
                  "text": "State"
                },
                {
                  "label": "C",
                  "text": "Output"
                },
                {
                  "label": "D",
                  "text": "Input"
                }
              ],
              "correctIndex": 1,
              "explanation": "In a state diagram, circles represent states and arrows represent transitions."
            }
          ]
        },
        {
          "title": "Q.2 — [12]",
          "questions": [
            {
              "id": "dld-sp-2-Q.2-a",
              "label": "Q.2 (a)",
              "marks": 3,
              "question": "Convert (2FA)₁₆ to decimal.",
              "answer": "Multiply each digit by powers of `16` (`F = 15, A = 10`):\n\n`(2FA)₁₆ = (2 × 16²) + (15 × 16¹) + (10 × 16⁰)`\n`= 512 + 240 + 10 = 762`\n\n**Answer:** `(2FA)₁₆ = (762)₁₀`",
              "isOrOption": false
            },
            {
              "id": "dld-sp-2-Q.2-b",
              "label": "Q.2 (b)",
              "marks": 3,
              "question": "Find the 2's complement of 11001100.",
              "answer": "To find the **2's complement**, take the 1's complement and add `1`:\n\n1. **1's complement** of `11001100` = `00110011`\n2. **Add 1:** `00110011 + 1 = 00110100`\n\n**Answer:** `00110100`",
              "isOrOption": false
            },
            {
              "id": "dld-sp-2-Q.2-c",
              "label": "Q.2 (c)",
              "marks": 6,
              "question": "Convert (725)₈ to decimal and then to binary. Also convert (3AF)₁₆ to decimal and then to binary.",
              "answer": "### 1. Convert `(725)₈` to Decimal and Binary\n\n- **Octal → Decimal:**\n  `(725)₈ = 7×8² + 2×8¹ + 5×8⁰ = 7×64 + 16 + 5 = 448 + 21 = (469)₁₀`\n- **To Binary (3-bit per octal digit):**\n  `7 = 111`, `2 = 010`, `5 = 101` ⇒ `(111010101)₂`\n  *(Check: `256 + 128 + 64 + 16 + 4 + 1 = 469`)*\n\n---\n\n### 2. Convert `(3AF)₁₆` to Decimal and Binary\n\n- **Hex → Decimal (`A = 10, F = 15`):**\n  `(3AF)₁₆ = 3×16² + 10×16¹ + 15×16⁰ = 3×256 + 160 + 15 = 768 + 175 = (943)₁₀`\n- **To Binary (4-bit per hex digit):**\n  `3 = 0011`, `A = 1010`, `F = 1111` ⇒ `(001110101111)₂` (or `1110101111₂`)\n  *(Check: `512 + 256 + 128 + 32 + 8 + 4 + 2 + 1 = 943`)*",
              "isOrOption": false
            }
          ]
        },
        {
          "title": "Q.3 — [12]",
          "questions": [
            {
              "id": "dld-sp-2-Q.3-a",
              "label": "Q.3 (a)",
              "marks": 3,
              "question": "Write the Boolean expressions and truth tables of the NAND and NOR gates.",
              "answer": "**NAND Gate:** `Y = (A · B)'` | **NOR Gate:** `Y = (A + B)'`\n\n| A | B | NAND `(A·B)'` | NOR `(A+B)'` |\n|---|---|---|---|\n| 0 | 0 | **1** | **1** |\n| 0 | 1 | **1** | **0** |\n| 1 | 0 | **1** | **0** |\n| 1 | 1 | **0** | **0** |",
              "isOrOption": false
            },
            {
              "id": "dld-sp-2-Q.3-b",
              "label": "Q.3 (b)",
              "marks": 3,
              "question": "Convert (110101101)₂ to octal.",
              "answer": "Group binary digits into sets of **3 bits** from right to left:\n\n- `110` = `6`\n- `101` = `5`\n- `101` = `5`\n\n**Answer:** `(110101101)₂ = (655)₈`",
              "isOrOption": false
            },
            {
              "id": "dld-sp-2-Q.3-c",
              "label": "Q.3 (c)",
              "marks": 6,
              "question": "State and verify both De Morgan's theorems using truth tables. Extend both theorems to three variables.",
              "answer": "### De Morgan's Theorems\n\n1. **First Theorem:** `(A · B)' = A' + B'` *(NAND = Bubbled OR)*\n2. **Second Theorem:** `(A + B)' = A' · B'` *(NOR = Bubbled AND)*\n\n### Truth Table Verification (2 Variables)\n\n| A | B | `(A·B)'` | `A'+B'` | `(A+B)'` | `A'·B'` |\n|---|---|---|---|---|---|\n| 0 | 0 | **1** | **1** | **1** | **1** |\n| 0 | 1 | **1** | **1** | **0** | **0** |\n| 1 | 0 | **1** | **1** | **0** | **0** |\n| 1 | 1 | **0** | **0** | **0** | **0** |\n\nSince `(A·B)' ≡ A'+B'` and `(A+B)' ≡ A'·B'` in all 4 rows, both theorems are verified.\n\n### Extension to Three Variables (`A, B, C`)\n- **First Theorem:** `(A · B · C)' = A' + B' + C'`\n- **Second Theorem:** `(A + B + C)' = A' · B' · C'`",
              "isOrOption": false
            },
            {
              "id": "dld-sp-2-Q.3-c-or",
              "label": "Q.3 (c) [OR]",
              "marks": 6,
              "question": "Explain positional notation with examples for binary, octal and hexadecimal. Convert 101.101₂ to decimal.",
              "answer": "### Positional Notation\n\nIn a **positional number system** with base (radix) `r`, each digit's value depends on both the digit itself and its position:\n\n`Value = Σ (digit × rⁱ)` where `i ≥ 0` for integer positions (right to left) and `i < 0` for fractional positions (left to right after the point).\n\n| System | Base (`r`) | Symbols | Example Weights (3 integer, 2 fractional) |\n|---|---|---|---|\n| **Binary** | `2` | `0, 1` | `2²  2¹  2⁰  .  2⁻¹  2⁻²` (`4, 2, 1 . 0.5, 0.25`) |\n| **Octal** | `8` | `0–7` | `8²  8¹  8⁰  .  8⁻¹  8⁻²` (`64, 8, 1 . 1/8, 1/64`) |\n| **Hexadecimal** | `16` | `0–9, A–F` | `16² 16¹ 16⁰ . 16⁻¹ 16⁻²` (`256, 16, 1 . 1/16, 1/256`) |\n\n- **Binary example:** `(110)₂ = 1×2² + 1×2¹ + 0×2⁰ = 4 + 2 + 0 = 6₁₀`\n- **Octal example:** `(25)₈ = 2×8¹ + 5×8⁰ = 16 + 5 = 21₁₀`\n- **Hex example:** `(1A)₁₆ = 1×16¹ + 10×16⁰ = 16 + 10 = 26₁₀`\n\n### Convert `(101.101)₂` to Decimal\n\n| Position | `2²` | `2¹` | `2⁰` | `.` | `2⁻¹` | `2⁻²` | `2⁻³` |\n|---|---|---|---|---|---|---|---|\n| **Bit** | `1` | `0` | `1` | `.` | `1` | `0` | `1` |\n| **Weight** | `4` | `2` | `1` | | `0.5` | `0.25` | `0.125` |\n| **Value** | `4` | `0` | `1` | | `0.5` | `0` | `0.125` |\n\n- **Integer part:** `4 + 0 + 1 = 5`\n- **Fractional part:** `0.5 + 0 + 0.125 = 0.625`\n\n**Answer:** `(101.101)₂ = (5.625)₁₀`",
              "isOrOption": true
            }
          ]
        },
        {
          "title": "Q.4 — [12]",
          "questions": [
            {
              "id": "dld-sp-2-Q.4-a",
              "label": "Q.4 (a)",
              "marks": 3,
              "question": "Write the Boolean expressions for Sum and Cout of a full adder.",
              "answer": "For a **Full Adder** with inputs `A, B, Cin`:\n\n- **Sum:** `Sum = A ⊕ B ⊕ Cin`\n- **Carry Out:** `Cout = AB + BCin + ACin` *(or `AB + Cin(A ⊕ B)`)*",
              "isOrOption": false
            },
            {
              "id": "dld-sp-2-Q.4-b",
              "label": "Q.4 (b)",
              "marks": 3,
              "question": "Differentiate between a latch and a flip-flop.",
              "answer": "| Feature | Latch | Flip-Flop |\n|---|---|---|\n| **Triggering** | Level-triggered (uses Enable) | Edge-triggered (uses Clock edge) |\n| **Sensitivity** | Output changes continuously while Enable = 1 | Output changes only at rising/falling clock edge |\n| **Speed & Cost** | Faster, uses fewer gates | Slightly slower, more gates |\n| **Use** | Temporary buffers, registers | Counters, synchronous FSMs |",
              "isOrOption": false
            },
            {
              "id": "dld-sp-2-Q.4-c",
              "label": "Q.4 (c)",
              "marks": 6,
              "question": "Explain the 4:1 MUX with truth table, Boolean expression and working. How can it be built using 2:1 MUXes?",
              "answer": "### 4:1 Multiplexer (MUX)\n\nA **4:1 MUX** has **4 data inputs** (`I0, I1, I2, I3`), **2 select lines** (`S1, S0`), and **1 output** (`Y`).\n\n```text\nI0 ──┐\nI1 ──┤  4:1   │\nI2 ──┤  MUX   ├──► Y\nI3 ──┘        │\n       ▲   ▲\n       S1  S0\n```\n\n**Truth Table:**\n\n| S1 | S0 | Output `Y` |\n|---|---|---|\n| 0 | 0 | `I0` |\n| 0 | 1 | `I1` |\n| 1 | 0 | `I2` |\n| 1 | 1 | `I3` |\n\n**Boolean Expression:**\n`Y = S1'S0'·I0 + S1'S0·I1 + S1S0'·I2 + S1S0·I3`\n\n**Working:** The 2-bit code on `S1S0` selects exactly one AND gate to pass its input `Ii` through the final OR gate to `Y`.\n\n---\n\n### Building a 4:1 MUX using Three 2:1 MUXes\n\n```text\nI0 ──►[ 2:1 ]\nI1 ──►[ MUX1]──► M1 ──┐\n        ▲ S0          ├──►[ 2:1 ]──► Y\nI2 ──►[ 2:1 ]         │   [ MUX3]\nI3 ──►[ MUX2]──► M2 ──┘     ▲\n        ▲ S0                S1\n```\n- **Stage 1 (`S0`):** MUX1 selects between `I0, I1`; MUX2 selects between `I2, I3`.\n- **Stage 2 (`S1`):** MUX3 selects between `M1` (`S1=0`) and `M2` (`S1=1`).",
              "isOrOption": false
            },
            {
              "id": "dld-sp-2-Q.4-c-or",
              "label": "Q.4 (c) [OR]",
              "marks": 6,
              "question": "Explain the 4-to-2 encoder with truth table, Boolean expressions and logic circuit. Then explain the 2-to-4 decoder with truth table and Boolean expressions.",
              "answer": "### 1. 4-to-2 Encoder\nConverts 4 input lines (`D0–D3`) into a 2-bit binary code (`Y1, Y0`).\n\n| Active Input | Y1 | Y0 |\n|---|---|---|\n| `D0` | 0 | 0 |\n| `D1` | 0 | 1 |\n| `D2` | 1 | 0 |\n| `D3` | 1 | 1 |\n\n**Expressions:** `Y1 = D2 + D3`, `Y0 = D1 + D3`\n```text\nD2 ──┐\n     [ OR ]──► Y1\nD3 ──┼────┐\nD1 ───────┼──[ OR ]──► Y0\n```\n\n---\n\n### 2. 2-to-4 Decoder\nConverts 2-bit binary input (`A1, A0`) into 4 separate output lines (`Y0–Y3`).\n\n| A1 | A0 | Y0 | Y1 | Y2 | Y3 |\n|---|---|---|---|---|---|\n| 0 | 0 | **1** | 0 | 0 | 0 |\n| 0 | 1 | 0 | **1** | 0 | 0 |\n| 1 | 0 | 0 | 0 | **1** | 0 |\n| 1 | 1 | 0 | 0 | 0 | **1** |\n\n**Expressions:** `Y0 = A1'A0'`, `Y1 = A1'A0`, `Y2 = A1A0'`, `Y3 = A1A0`",
              "isOrOption": true
            }
          ]
        },
        {
          "title": "Q.5 — [12]",
          "questions": [
            {
              "id": "dld-sp-2-Q.5-a",
              "label": "Q.5 (a)",
              "marks": 3,
              "question": "How is a T flip-flop obtained from a JK flip-flop?",
              "answer": "Connect both `J` and `K` inputs of a **JK flip-flop** together to a single input `T` (`J = K = T`):\n\n- When `T = 0` (`J=0, K=0`): Output **holds** (`Qnext = Q`).\n- When `T = 1` (`J=1, K=1`): Output **toggles** (`Qnext = Q'`).\n\n```text\nT ──┬──► J   Q\n    │    JK-FF\n    └──► K   Q'\n```",
              "isOrOption": false
            },
            {
              "id": "dld-sp-2-Q.5-b",
              "label": "Q.5 (b)",
              "marks": 3,
              "question": "Define state table and state diagram.",
              "answer": "- **State Table:** A tabular representation of a sequential circuit/FSM listing **Present State, Input, Next State, and Output**.\n- **State Diagram:** A graphical representation of an FSM where **circles** show states and **labeled arrows** show transitions between states.",
              "isOrOption": false
            },
            {
              "id": "dld-sp-2-Q.5-c",
              "label": "Q.5 (c)",
              "marks": 6,
              "question": "Write the excitation tables of the SR, JK, D and T flip-flops. Show that D = Q(next) and T = Q ⊕ Q(next).",
              "answer": "### Excitation Tables (All 4 Flip-Flops)\n\n| `Q` | `Q(next)` | **SR** (`S, R`) | **JK** (`J, K`) | **D** (`D`) | **T** (`T`) |\n|---|---|---|---|---|---|\n| `0` | `0` | `0, X` | `0, X` | `0` | `0` |\n| `0` | `1` | `1, 0` | `1, X` | `1` | `1` |\n| `1` | `0` | `0, 1` | `X, 1` | `0` | `1` |\n| `1` | `1` | `X, 0` | `X, 0` | `1` | `0` |\n\n### Proof: `D = Q(next)`\nLook at the `Q(next)` and `D` columns above:\n- Whenever `Q(next) = 0`, `D = 0`.\n- Whenever `Q(next) = 1`, `D = 1`.\nTherefore, **`D = Q(next)`** in all cases.\n\n### Proof: `T = Q ⊕ Q(next)`\nLook at `T` compared with `Q` and `Q(next)`:\n- When `Q = Q(next)` (`0→0` or `1→1`, no toggle): `T = 0`, and `Q ⊕ Q(next) = 0`.\n- When `Q ≠ Q(next)` (`0→1` or `1→0`, toggle): `T = 1`, and `Q ⊕ Q(next) = 1`.\nTherefore, **`T = Q ⊕ Q(next)`**.",
              "isOrOption": false
            },
            {
              "id": "dld-sp-2-Q.5-c-or",
              "label": "Q.5 (c) [OR]",
              "marks": 6,
              "question": "Explain up, down and up/down counters with 3-bit count sequences. Find the number of flip-flops needed for MOD-5, MOD-12 and MOD-32 counters, and the output frequency of a 4-bit counter driven by a 32 kHz clock.",
              "answer": "### Up, Down, and Up/Down Counters (3-Bit Sequences)\n\n1. **Up Counter:** Increments by `1` on every clock pulse.\n   - *3-bit sequence:* `000 → 001 → 010 → 011 → 100 → 101 → 110 → 111 → 000` (`0..7`)\n2. **Down Counter:** Decrements by `1` on every clock pulse.\n   - *3-bit sequence:* `111 → 110 → 101 → 100 → 011 → 010 → 001 → 000 → 111` (`7..0`)\n3. **Up/Down Counter:** Has a control input `M` (`M=0` counts Up; `M=1` counts Down).\n\n---\n\n### Flip-Flops Needed (`2ⁿ ≥ MOD`)\n- **MOD-5:** `2² = 4 < 5`, `2³ = 8 ≥ 5` ⇒ **`3` flip-flops**\n- **MOD-12:** `2³ = 8 < 12`, `2⁴ = 16 ≥ 12` ⇒ **`4` flip-flops**\n- **MOD-32:** `2⁵ = 32 ≥ 32` ⇒ **`5` flip-flops**\n\n### Output Frequency of a 4-Bit Counter (`32 kHz` Clock)\n- Division factor = `2⁴ = 16`\n- `f_out = 32 kHz / 16 = 2 kHz`",
              "isOrOption": true
            }
          ]
        }
      ]
    }
  ]
};
