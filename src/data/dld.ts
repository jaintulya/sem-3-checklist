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
      "explanation": "A sound wave varies continuously in amplitude over time, making it an analog signal; binary data, switches, and logic 1 are discrete digital values.",
      "memoryTip": "Analog = continuous wave (sound, temperature, voltage); Digital = discrete steps (0/1, ON/OFF)."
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
      "explanation": "Hexadecimal uses base (radix) 16 with 16 symbols: 0–9 and A–F (representing 10–15).",
      "memoryTip": "Hexa (6) + Deca (10) = Base 16; each hex digit maps cleanly to 4 binary bits (1 nibble)."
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
      "explanation": "The octal number system has base (radix) 8 and uses only the eight digits 0 through 7.",
      "memoryTip": "Oct = 8 (digits 0–7 only; 8 and 9 are illegal in octal); each octal digit = 3 binary bits."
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
      "explanation": "An n-bit unsigned binary number spans 0 to 2ⁿ − 1; for n = 4, range is 0000₂ (0) to 1111₂ (2⁴ − 1 = 15).",
      "memoryTip": "Unsigned n-bit max is always 2ⁿ − 1 (not 2ⁿ) because 0 takes the first of the 2ⁿ states."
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
      "explanation": "255 ÷ 16 = 15 (F) with remainder 15 (F), so (255)₁₀ = (FF)₁₆; check: 15×16 + 15 = 255.",
      "memoryTip": "255 = 2⁸ − 1 = 1111 1111₂ = FF₁₆ (max 8-bit unsigned byte value)."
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
      "explanation": "Using 4-2-1 positional weights for 3 bits: 5 = 4 + 0 + 1 = (101)₂.",
      "memoryTip": "Convert any octal digit (0–7) to 3 bits using weights 4-2-1: 5 = 4+1 → 101."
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
      "explanation": "(101101)₂ = 1×32 + 0×16 + 1×8 + 1×4 + 0×2 + 1×1 = 32 + 8 + 4 + 1 = 45.",
      "memoryTip": "Write powers of 2 right-to-left (1, 2, 4, 8, 16, 32) and sum only where the bit is 1."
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
      "explanation": "13 = 8 + 4 + 0 + 1 = 1×2³ + 1×2² + 0×2¹ + 1×2⁰ = (1101)₂.",
      "memoryTip": "8-4-2-1 shortcut: 13 = 8 + 4 + 1 → 1101 (also equals hex digit D)."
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
      "explanation": "(1010)₂ = 1×8 + 0×4 + 1×2 + 0×1 = 8 + 2 = 10.",
      "memoryTip": "1010₂ = 10₁₀ = A₁₆ — one of the most frequent nibbles in hex-binary conversions."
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
      "explanation": "Group (111010)₂ into 3-bit chunks from right to left: 111 = 7 and 010 = 2, giving (72)₈.",
      "memoryTip": "Binary ↔ Octal: always group in 3s from the binary point (8 = 2³)."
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
      "explanation": "Group (11110000)₂ into 4-bit nibbles from right to left: 1111 = 15 (F) and 0000 = 0, giving (F0)₁₆.",
      "memoryTip": "Binary ↔ Hex: always group in 4s from the right (16 = 2⁴); 1111 is always F."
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
      "explanation": "Expand each hex digit to 4 bits: A = 10 = 1010 and 5 = 0101, yielding (10100101)₂.",
      "memoryTip": "Keep leading zeros in every 4-bit group (5 is 0101, not 101) or the bit positions shift."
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
      "explanation": "Octal → Binary (3-bit groups): 1(001) 5(101) 7(111) 2(010) = 001101111010₂; regroup in 4s: 0011(3) 0111(7) 1010(A) = (37A)₁₆.",
      "memoryTip": "Octal ↔ Hex: never convert through decimal—use Binary as the bridge (3-bit → regroup in 4-bit)."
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
      "explanation": "(1F)₁₆ = 1×16¹ + 15×16⁰ = 16 + 15 = 31.",
      "memoryTip": "Shortcut: 1F₁₆ is one less than 20₁₆ (32), so 32 − 1 = 31."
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
      "explanation": "26 ÷ 16 = 1 with remainder 10 (A), so (26)₁₀ = (1A)₁₆; check: 1×16 + 10 = 26.",
      "memoryTip": "Read remainders bottom-to-top (MSB first) and replace 10–15 with A–F (10 → A)."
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
      "explanation": "Split (10101111)₂ into two 4-bit nibbles: 1010 = 10 (A) and 1111 = 15 (F), giving (AF)₁₆.",
      "memoryTip": "Memorize anchor nibbles: A = 1010, C = 1100, E = 1110, F = 1111."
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
      "explanation": "The 1's complement inverts every bit (0 ↔ 1): 10110010 becomes 01001101.",
      "memoryTip": "1's complement = bitwise NOT only; do NOT add 1 (adding 1 gives 2's complement)."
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
      "explanation": "+45 = 32+8+4+1 = 00101101₂; invert bits to get 1's complement 11010010; add 1 to obtain 11010011₂.",
      "memoryTip": "Quick check for −N in 8-bit 2's complement: MSB = −128, so −128 + 64 + 16 + 2 + 1 = −45."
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
      "explanation": "Invert 0101 to get 1's complement 1010, then add 1: 1010 + 1 = 1011.",
      "memoryTip": "Fast 2's complement shortcut: copy bits from right up to the first '1' (1), flip all bits to its left (010 → 101) → 1011."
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
      "explanation": "101₂ (5) + 011₂ (3) = 8₁₀ = 1000₂ (1+1=10, 0+1+1=10, 1+0+1=10).",
      "memoryTip": "Always cross-check small binary additions in decimal (5 + 3 = 8 = 1000₂)."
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
      "explanation": "110₂ (6) − 010₂ (2) = 4₁₀ = 100₂ (column-by-column: 0−0=0, 1−1=0, 1−0=1).",
      "memoryTip": "Verify binary subtraction via decimal (6 − 2 = 4) and confirm Answer + Subtrahend = Minuend."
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
      "explanation": "1's complement of 0011 is 1100; adding 1 gives 1100 + 1 = 1101.",
      "memoryTip": "Copy from right through first '1' (1), flip the rest (001 → 110) ⇒ 1101."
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
      "explanation": "1000₂ (8) − 0001₂ (1) = 7₁₀ = 0111₂ (borrowing across three zeros turns 1000 into 0111 + 1).",
      "memoryTip": "2ⁿ − 1 is always n consecutive 1s: 1000₂ − 1 = 0111₂."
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
      "explanation": "1101₂ (13) + 0011₂ (3) = 16₁₀ = 10000₂ (carry ripples through all 4 bit positions).",
      "memoryTip": "Adding two 4-bit numbers can produce a 5-bit carry-out (13 + 3 = 16 = 2⁴ = 10000₂)."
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
      "explanation": "1's complement of 00000001 is 11111110; adding 1 produces 11111111 (which represents −1 in 8-bit 2's complement).",
      "memoryTip": "All 1s (1111...1) is ALWAYS −1 in 2's complement, regardless of bit width."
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
      "explanation": "In signed binary representations (sign-magnitude, 1's, and 2's complement), the leftmost MSB indicates the sign (0 = positive, 1 = negative).",
      "memoryTip": "MSB = Sign bit (0 → '+', 1 → '−'); LSB only tells whether an integer is even (0) or odd (1)."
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
      "explanation": "By the Complement law of Boolean algebra, A + A' = 1 because one of A or A' must always be 1.",
      "memoryTip": "Complement pair: A + A' = 1 (OR always wins a 1), while A · A' = 0 (AND always loses to a 0)."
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
      "explanation": "De Morgan's first theorem states (A · B)' = A' + B' (a NAND gate is equivalent to a bubbled-input OR gate).",
      "memoryTip": "De Morgan rule: 'Break the line (bar), change the sign (· ↔ +)'."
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
      "explanation": "De Morgan's second theorem states (A + B)' = A' · B' (a NOR gate is equivalent to a bubbled-input AND gate).",
      "memoryTip": "Break the bar over (A + B) and flip + to · ⇒ A' · B'."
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
      "explanation": "The dual swaps · ↔ + and 0 ↔ 1 without complementing variables while preserving operator precedence: (A·B) + C → (A + B) · C.",
      "memoryTip": "Trap: Dual NEVER complements letters (that's Complement, which also swaps operators AND inverts literals)."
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
      "explanation": "By the Absorption law: A + AB = A(1 + B) = A · 1 = A.",
      "memoryTip": "Absorption: whenever a standalone term A is ORed with any multiple AB, the standalone term absorbs it."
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
      "explanation": "By the Null (Dominance) law, ANDing any variable with 0 forces the output to 0: A · 0 = 0.",
      "memoryTip": "Dominance laws: 0 dominates AND (A·0 = 0); 1 dominates OR (A+1 = 1)."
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
      "explanation": "By the Involution (double complement) law, complementing a variable twice restores it: (A')' = A.",
      "memoryTip": "Two NOT bubbles in series cancel out: (A')' = A."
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
      "explanation": "A(B + C) = AB + AC shows AND distributing over OR, which is the Distributive law.",
      "memoryTip": "Boolean algebra has TWO distributive laws: A(B+C) = AB+AC and its dual A + BC = (A+B)(A+C)."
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
      "explanation": "Replacing + with · (and keeping literals uncomplemented) turns F = A + B into its dual A · B.",
      "memoryTip": "Dual of OR is AND, and dual of AND is OR — leave variable primes untouched."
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
      "explanation": "Factor out A: AB + AB' = A(B + B') = A · 1 = A (Uniting / Combining theorem).",
      "memoryTip": "K-map principle in algebra: two terms differing in only one literal (B vs B') merge and drop that variable."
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
      "explanation": "POS stands for Product of Sums — an AND (product) of OR (sum) clauses, e.g., (A + B)(A' + C).",
      "memoryTip": "SOP = Sum (OR) of Products (AND) → minterms (1s); POS = Product (AND) of Sums (OR) → maxterms (0s)."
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
      "explanation": "An n-variable Boolean function has 2ⁿ possible input combinations and thus 2ⁿ minterms; for n = 3, 2³ = 8 (m0 to m7).",
      "memoryTip": "n variables ⇒ 2ⁿ truth-table rows = 2ⁿ minterms = 2ⁿ maxterms."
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
      "explanation": "In a minterm, a 1 maps to the uncomplemented variable and a 0 maps to the complemented variable: (A=1, B=0, C=1) → AB'C (m5).",
      "memoryTip": "Minterms make the product = 1: keep 1s normal, prime the 0s (101 → AB'C)."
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
      "explanation": "Index 2 in 3-bit binary is 010 (A=0, B=1, C=0). In a maxterm, 0 stays normal and 1 is complemented, giving M₂ = A + B' + C.",
      "memoryTip": "Maxterms are opposite of minterms: to make an OR sum = 0, prime the 1s and leave 0s normal (010 → A + B' + C)."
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
      "explanation": "Canonical POS expresses a function as the AND (product) of maxterms corresponding to every truth-table row where F = 0.",
      "memoryTip": "POS = ΠM (Product of Maxterms → 0 rows); SOP = Σm (Sum of Minterms → 1 rows)."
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
      "explanation": "Canonical SOP expresses a function as the OR (sum) of minterms corresponding to every truth-table row where F = 1.",
      "memoryTip": "S-O-P = Sum of Products = Σm (lowercase m for Minterms)."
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
      "explanation": "Substituting A = 0, B = 1 into A + B' gives 0 + 1' = 0 + 0 = 0, so A + B' is maxterm M₁.",
      "memoryTip": "Plug the given bits directly into each option; the valid maxterm is the unique sum that evaluates to 0."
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
      "explanation": "(A + B)(A + C) multiplies (ANDs) two sum (OR) terms, matching the Product of Sums (POS) structure.",
      "memoryTip": "Spot POS instantly: parentheses joined by multiplication — (sum)(sum)."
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
      "explanation": "Each of the 4 binary inputs can be 0 or 1 independently, producing 2⁴ = 16 distinct rows.",
      "memoryTip": "Rows in truth table = 2ⁿ (2→4, 3→8, 4→16, 5→32)."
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
      "explanation": "An AND gate outputs 1 if and only if every input is 1; any 0 input forces the output to 0.",
      "memoryTip": "AND = all-1s detector; NOR = all-0s detector."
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
      "explanation": "A 2-input XOR gate outputs 1 when its inputs are unequal (0,1 or 1,0); for A = 1, B = 0, 1 ⊕ 0 = 1.",
      "memoryTip": "XOR = 'Different → 1, Same → 0' (odd-1s / inequality detector)."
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
      "explanation": "NAND and NOR are the two universal gates because every basic gate (NOT, AND, OR) and thus any logic circuit can be built using only NAND or only NOR.",
      "memoryTip": "Universal pair = NAND & NOR (basic gates = AND, OR, NOT; derived = XOR, XNOR)."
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
      "explanation": "NOR stands for NOT-OR: Y = (A + B)', which is physically an OR gate followed by a NOT gate (inverter).",
      "memoryTip": "N-OR = NOT after OR; N-AND = NOT after AND (the bubble at the output IS the NOT gate)."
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
      "explanation": "An OR gate outputs 1 if at least one input is 1, so its output is 0 only when every input is 0.",
      "memoryTip": "Watch the wording: '0 only when all inputs are 0' = OR; '1 only when all inputs are 0' = NOR."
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
      "explanation": "For a NAND gate, Y = (A · B)'; when A = 1 and B = 1, Y = (1 · 1)' = 1' = 0.",
      "memoryTip": "NAND outputs 0 ONLY when all inputs are 1; for all other combinations it outputs 1."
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
      "explanation": "The NOT gate (inverter) is a unary logic gate taking a single input A and producing its complement A'.",
      "memoryTip": "Only NOT (and Buffer) are single-input gates; all other standard gates take 2 or more inputs."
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
      "explanation": "XOR (Exclusive-OR) outputs 1 when its two inputs differ (A ≠ B) and 0 when they match.",
      "memoryTip": "XOR = inequality detector (diff → 1); XNOR = equality detector (same → 1)."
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
      "explanation": "Placing a NOT gate at the output of an AND gate yields Y = (A · B)', which defines a NAND gate.",
      "memoryTip": "AND + NOT = NAND; OR + NOT = NOR."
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
      "explanation": "A NOR gate computes (A + B)', which equals 1 if and only if A + B = 0, i.e., all inputs are 0.",
      "memoryTip": "NOR is an 'all-zeros detector' (1 iff every input is 0)."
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
      "explanation": "A 2-input XNOR gate computes AB + A'B', outputting 1 whenever A = B (0,0 or 1,1), acting as an equality detector.",
      "memoryTip": "XNOR = Equivalence / Equality gate (1 when inputs match; also used in bit comparators)."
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
      "explanation": "K-map headers use Gray code (00, 01, 11, 10) so that physically adjacent cells always differ in exactly one variable.",
      "memoryTip": "Always write K-map order as 00, 01, 11, 10 — NEVER binary 10 before 11!"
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
      "explanation": "m0 = A'B' and m1 = A'B; combining them gives A'B' + A'B = A'(B' + B) = A'.",
      "memoryTip": "In a 2-variable K-map, a pair (2 cells) eliminates 1 variable and leaves 1 literal."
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
      "explanation": "Minterms m1(001), m3(011), m5(101), m7(111) form a quad where A and B vary while C stays 1, simplifying directly to C.",
      "memoryTip": "All odd minterms (1, 3, 5, 7) always have LSB = 1 ⇒ simply C; all even minterms (0, 2, 4, 6) ⇒ C'."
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
      "explanation": "An n-variable K-map has one cell per minterm, i.e., 2ⁿ cells; for n = 3, 2³ = 8 cells (arranged as 2 × 4).",
      "memoryTip": "K-map cell count = 2ⁿ: 2-var → 4, 3-var → 8, 4-var → 16."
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
      "explanation": "A K-map group of 2ᵏ adjacent cells eliminates k variables; for a quad (4 = 2²), k = 2 variables are eliminated (leaving 3 − 2 = 1 literal).",
      "memoryTip": "Group of 2ᵏ cells drops k variables: Pair (2) drops 1, Quad (4) drops 2, Octet (8) drops 3."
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
      "explanation": "A 4-variable K-map has 2⁴ = 16 cells arranged in a 4 × 4 Gray-coded grid.",
      "memoryTip": "4 variables → 4 × 4 grid = 16 cells (m0 through m15)."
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
      "explanation": "A don't-care (X) condition never occurs (or its output doesn't matter), so it can be assigned 1 to enlarge a group or 0 to ignore it.",
      "memoryTip": "Use X ONLY to make larger power-of-2 groups with real 1s—never create a group containing only Xs."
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
      "explanation": "K-map groups must have sizes that are powers of 2 (1, 2, 4, 8, 16) so that each doubling eliminates one variable; 3 is not a power of 2.",
      "memoryTip": "Valid K-map sizes = powers of 2 ONLY (1, 2, 4, 8, 16); 3, 6, 12 are always illegal."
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
      "explanation": "Because K-map axes follow Gray code, any two horizontally or vertically adjacent (including wrap-around) cells differ in exactly 1 bit/variable.",
      "memoryTip": "Unit-distance (1-bit difference) lets adjacent cells combine via XY + XY' = X."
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
      "explanation": "Minterms m0(000), m1(001), m2(010), m3(011) occupy the entire top row where A = 0 while B and C take all values, simplifying to A'.",
      "memoryTip": "First half of minterms (0..3 in 3-var) ⇒ MSB is 0 (A'); second half (4..7) ⇒ MSB is 1 (A)."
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
      "explanation": "Adding A + B + Cin = 1 + 1 + 1 = 3₁₀ = 11₂, so Sum = 1 (LSB) and Carry = 1 (MSB).",
      "memoryTip": "Count the 1s in Full Adder inputs: 0→00, 1→01, 2→10, 3→11 (MSB = Carry, LSB = Sum)."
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
      "explanation": "A full adder takes 3 binary inputs (A, B, and Carry-in Cin) and generates 2 outputs (Sum and Carry-out Cout).",
      "memoryTip": "Half Adder = 2 in, 2 out; Full Adder = 3 in (adds Cin), 2 out."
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
      "explanation": "A half adder computes Sum = A ⊕ B (one XOR gate) and Carry = A · B (one AND gate).",
      "memoryTip": "Half Adder hardware: 1 XOR (Sum) + 1 AND (Carry); Half Subtractor swaps AND input A to A' (adds 1 NOT)."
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
      "explanation": "Binary addition of two bits without carry-in produces Sum = 1 when inputs differ (0+1 or 1+0), which is A ⊕ B.",
      "memoryTip": "Sum of 1-bit addition is ALWAYS XOR (A ⊕ B for HA; A ⊕ B ⊕ Cin for FA)."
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
      "explanation": "A + B + Cin = 0 + 1 + 1 = 2₁₀ = 10₂, yielding Carry = 1 and Sum = 0.",
      "memoryTip": "Two 1s at Full Adder input = decimal 2 = binary 10 ⇒ Carry = 1, Sum = 0."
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
      "explanation": "HA1 computes S1 = A ⊕ B and C1 = AB; HA2 adds S1 + Cin for Sum and C2 = Cin(A ⊕ B); 1 OR gate combines Cout = C1 + C2.",
      "memoryTip": "Full Adder = 2 Half Adders + 1 OR gate (same structure builds a Full Subtractor from 2 Half Subtractors + 1 OR)."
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
      "explanation": "A carry is generated whenever at least two of A, B, Cin are 1, giving Cout = AB + ACin + BCin (also writable as AB + Cin(A ⊕ B)).",
      "memoryTip": "Full Adder Cout is the 3-input majority function: AB + BCin + ACin."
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
      "explanation": "Adding two bits produces a carry of 1 only when both A = 1 and B = 1 (1 + 1 = 10₂), so Carry = A · B.",
      "memoryTip": "Half Adder: Sum = XOR (A ⊕ B), Carry = AND (A · B)."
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
      "explanation": "A + B + Cin = 1 + 0 + 1 = 2₁₀ = 10₂, so Carry = 1 and Sum = 0.",
      "memoryTip": "Full Adder is symmetric across A, B, Cin — any two 1s always give Sum = 0, Carry = 1."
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
      "explanation": "An N:1 multiplexer requires n = log₂(N) select lines; for 8:1 MUX, 2ⁿ = 8 ⇒ n = 3 select lines.",
      "memoryTip": "Select lines = log₂(N): 2:1→1, 4:1→2, 8:1→3, 16:1→4."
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
      "explanation": "A multiplexer (MUX) selects one of 2ⁿ input lines and routes it to a single output, so it is called a data selector.",
      "memoryTip": "MUX = Many-to-1 = Data Selector; DEMUX = 1-to-Many = Data Distributor."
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
      "explanation": "A 1:N demultiplexer requires n = log₂(N) select lines to address N outputs; for 1:4 DEMUX, 2² = 4 ⇒ 2 select lines.",
      "memoryTip": "Both N:1 MUX and 1:N DEMUX need the exact same number of select lines: log₂(N)."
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
      "explanation": "Using the MUX-tree formula (N − 1)/(M − 1) = (4 − 1)/(2 − 1) = 3: two 2:1 MUXes in stage 1 feed one 2:1 MUX in stage 2.",
      "memoryTip": "To build an N:1 MUX from 2:1 MUXes, you ALWAYS need N − 1 of them (4:1→3, 8:1→7, 16:1→15)."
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
      "explanation": "The select binary code S1S0 = 10₂ equals decimal 2, so the 4:1 MUX routes data input I2 to output Y.",
      "memoryTip": "Read S1S0 as a binary index (00→I0, 01→I1, 10→I2, 11→I3) with S1 as MSB."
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
      "explanation": "In an active-HIGH 3-to-8 decoder, input A2A1A0 = 101₂ = 5₁₀ activates the corresponding output line Y5.",
      "memoryTip": "Decoder maps binary input value k directly to output Yk (101₂ = 5 → Y5)."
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
      "explanation": "Input A1A0 = 10₂ = 2₁₀ enables the minterm A1·A0', activating output line Y2.",
      "memoryTip": "A 2-to-4 decoder is simply a minterm generator: 00→Y0, 01→Y1, 10→Y2, 11→Y3."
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
      "explanation": "An 8-to-3 binary encoder outputs the 3-bit binary code of the active input line; D6 = 1 produces 6₁₀ = 110₂.",
      "memoryTip": "Encoder = decimal line index → binary code (D6 → 6 → 110₂)."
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
      "explanation": "Encoders and decoders produce outputs purely from current inputs using AND/OR/NOT gates with no memory or clock, so they are combinational circuits.",
      "memoryTip": "No flip-flops / no clock / no feedback = Combinational (Adders, MUX, DEMUX, Encoders, Decoders)."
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
      "explanation": "From the JK characteristic equation Q(next) = JQ' + K'Q, setting J = K = 1 gives Q(next) = Q' + 0 = Q' (toggle).",
      "memoryTip": "JK fixes SR's forbidden 1,1 state by turning J=K=1 into Toggle (Q → Q')."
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
      "explanation": "A T flip-flop holds Q when T = 0 and complements Q when T = 1, matching the XOR operation Q(next) = T ⊕ Q = TQ' + T'Q.",
      "memoryTip": "T = Toggle = XOR with current state: Q(next) = T ⊕ Q."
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
      "explanation": "In an active-HIGH NOR-based SR latch, S = 1, R = 1 forces both Q = 0 and Q' = 0, violating Q' = NOT(Q) and causing an unpredictable race on release.",
      "memoryTip": "NOR SR latch: S=R=1 is forbidden (0,0 is hold); NAND S'R' latch is opposite (0,0 forbidden, 1,1 hold)."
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
      "explanation": "Sequential circuits contain memory elements (flip-flops), so their outputs depend on present inputs as well as previous state (history).",
      "memoryTip": "Combinational = present inputs only; Sequential = present inputs + stored past state."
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
      "explanation": "A latch is level-triggered (transparent whenever its enable/control input is at its active level), whereas a flip-flop is edge-triggered.",
      "memoryTip": "L-atch = L-evel-triggered; Flip-Flop = Edge-triggered (↑ rising or ↓ falling clock edge)."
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
      "explanation": "To transition from Q = 0 to Q(next) = 1, the JK FF can either Set (J=1, K=0) or Toggle (J=1, K=1); hence J = 1 and K = X (don't care).",
      "memoryTip": "JK excitation shortcut: 0→0 (0,X), 0→1 (1,X), 1→0 (X,1), 1→1 (X,0) — J controls 0→*, K controls 1→*."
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
      "explanation": "A D (Data/Delay) flip-flop transfers the logic level on D directly to Q on the active clock edge, giving Q(next) = D.",
      "memoryTip": "D = Data/Delay: whatever is at D appears at Q on the next clock edge → Q(next) = D."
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
      "explanation": "A MOD-M counter needs the smallest integer n with 2ⁿ ≥ M: 2³ = 8 < 10 ≤ 16 = 2⁴, so n = 4 flip-flops are required.",
      "memoryTip": "Counter FFs = ⌈log₂(MOD)⌉: 3 FFs cap at MOD-8, so MOD-9 to MOD-16 all need 4 FFs."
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
      "explanation": "In an asynchronous counter, only the first flip-flop receives the external clock and each subsequent FF is clocked by the previous output, so changes ripple through.",
      "memoryTip": "Asynchronous = Ripple counter (serial clocking, cumulative delay); Synchronous = parallel common clock."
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
      "explanation": "A decade counter counts through 10 unique states (0000 to 1001, i.e., 0 to 9) before resetting, making it a MOD-10 (BCD) counter.",
      "memoryTip": "Decade = 10 years ⇒ Decade counter = MOD-10 (uses 4 FFs with 6 skipped states: 1010–1111)."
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
      "explanation": "SIPO (Serial-In Parallel-Out) shifts data in 1 bit per clock cycle and presents all stored bits simultaneously on parallel output pins.",
      "memoryTip": "Read the acronym literally: SI (1 bit at a time in) + PO (all bits at once out) = SIPO."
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
      "explanation": "In a state diagram, each circle (node) denotes a distinct state of the sequential machine, while directed arrows represent transitions.",
      "memoryTip": "Circle = State; Arrow = Transition (Input/Output for Mealy, Input only for Moore)."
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
      "explanation": "In a Moore FSM, output logic is a function solely of the present state: Output = f(Present State), independent of immediate input changes.",
      "memoryTip": "MOOre has two O's like 'state circle' — Output depends ONLY on Present State (written inside the circle)."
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
      "explanation": "Because a Mealy machine's output depends on both present state and current input, each transition arrow is labeled 'Input / Output'.",
      "memoryTip": "Mealy = Output on Arrows ('Input/Output'); Moore = Output inside Circle ('State/Output')."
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
      "explanation": "Each flip-flop stores exactly 1 bit of binary information, so an n-bit register requires n flip-flops (4 bits ⇒ 4 flip-flops).",
      "memoryTip": "1 Flip-Flop = 1 Bit of storage ⇒ an n-bit register ALWAYS needs n flip-flops."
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
      "explanation": "A timing diagram plots the HIGH (1) and LOW (0) voltage/logic waveforms of clock, inputs, and outputs along a horizontal time axis.",
      "memoryTip": "Timing diagram = logic waveforms vs. time (reveals clock edges, propagation delays, and glitches)."
    }
  ],
  "threeMarks": [
    {
      "id": "dld-3m-1",
      "number": 1,
      "marks": 3,
      "topic": "DLD Core",
      "question": "Differentiate between analog and digital signals.",
      "answer": "Signals in electronic systems are classified into **analog** (continuous) and **digital** (discrete) forms:\n\n| Feature | Analog Signal | Digital Signal |\n|---|---|---|\n| **Nature** | Continuous in both time and amplitude | Discrete in time and amplitude (fixed levels) |\n| **Possible Values** | Infinite values within a range | Finite values (typically binary `0` and `1`) |\n| **Noise Immunity** | Low; noise directly distorts the waveform | High; small noise is rejected by logic thresholds |\n| **Storage & Processing** | Hard to store accurately without degradation | Easy to store, compress, encrypt, and copy exactly |\n| **Examples** | Human voice (sound wave), temperature, AC voltage | Computer binary data, clock pulses, ON/OFF switch |",
      "studyGuide": {
        "concept": "An analog signal behaves like a smooth ramp where every intermediate height is valid, so even tiny electrical interference permanently alters the value. A digital signal behaves like a staircase with only two valid steps (LOW = 0, HIGH = 1), allowing circuits to snap noisy voltages back to clean 0s and 1s. That noise regeneration is why modern computing and communication are overwhelmingly digital.",
        "memoryTrick": "Analog = All values (continuous wave); Digital = Discrete digits (0 and 1 only).",
        "relatedQuestions": [
          "Q: What are the advantages of digital systems over analog systems? — High noise immunity, easy storage, programmability, error detection/correction, and compact IC fabrication.",
          "Q: How are analog signals converted for digital processing? — Using an ADC (Analog-to-Digital Converter) via sampling, quantization, and binary encoding.",
          "Q: Which signal is a continuous-time sine wave vs. a square clock pulse? — Sine wave is analog; ideal two-level clock pulse is digital."
        ]
      }
    },
    {
      "id": "dld-3m-2",
      "number": 2,
      "marks": 3,
      "topic": "Number System Conversions",
      "question": "Convert (2FA)₁₆ to decimal.",
      "answer": "To convert a **hexadecimal** (base-16) number to **decimal** (base-10), multiply each digit by its positional weight `16ⁱ` from right (`i = 0`) to left.\n\n**Digit Values:** `2 = 2`, `F = 15`, `A = 10`\n\n| Position (`i`) | `2` | `1` | `0` |\n|---|---|---|---|\n| **Hex Digit** | `2` | `F (15)` | `A (10)` |\n| **Weight (`16ⁱ`)** | `16² = 256` | `16¹ = 16` | `16⁰ = 1` |\n| **Product** | `2 × 256 = 512` | `15 × 16 = 240` | `10 × 1 = 10` |\n\n**Sum:** `(2FA)₁₆ = 512 + 240 + 10 = 762`\n\n**Final Answer:** `(2FA)₁₆ = (762)₁₀`",
      "studyGuide": {
        "concept": "Hexadecimal uses base 16, meaning each step to the left multiplies a digit's value by 16 instead of 10. Letters A through F simply act as single-symbol placeholders for decimal values 10 through 15 so each position holds one character. Multiplying each digit's numeric value by 16⁰, 16¹, 16² and summing yields the exact decimal total.",
        "memoryTrick": "Hex weights right-to-left: 1, 16, 256, 4096; letters A=10, B=11, C=12, D=13, E=14, F=15.",
        "relatedQuestions": [
          "Q: Convert (762)₁₀ back to hexadecimal — Divide repeatedly by 16: 762÷16=47 R10(A), 47÷16=2 R15(F), 2÷16=0 R2 ⇒ (2FA)₁₆.",
          "Q: Convert (2FA)₁₆ directly to binary — Replace each digit with 4 bits: 2(0010) F(1111) A(1010) ⇒ 001011111010₂.",
          "Q: Convert (1A.8)₁₆ to decimal — 1×16 + 10×1 + 8×(1/16) = 26.5₁₀."
        ]
      }
    },
    {
      "id": "dld-3m-3",
      "number": 3,
      "marks": 3,
      "topic": "DLD Core",
      "question": "Find the 2's complement of 11001100.",
      "answer": "The **2's complement** of a binary number is obtained by finding its **1's complement** (inverting every bit) and adding **`1`** to the least significant bit (LSB).\n\n- **Given 8-bit binary number:** `11001100`\n- **Step 1 — 1's complement (invert `0 ↔ 1`):** `00110011`\n- **Step 2 — Add `1` to LSB:**\n```text\n    0 0 1 1 0 0 1 1\n  +               1\n  -----------------\n    0 0 1 1 0 1 0 0\n```\n- **Verification:** `11001100 + 00110100 = (1) 00000000` (sums to `2⁸`, confirming correctness).\n\n**Final Answer:** `00110100`",
      "studyGuide": {
        "concept": "2's complement is how computers represent negative integers so subtraction turns into ordinary addition with the same hardware adder. Adding a number and its 2's complement always wraps cleanly to 0 modulo 2ⁿ (with a discarded carry-out), eliminating the dual +0/−0 problem that plagues 1's complement.",
        "memoryTrick": "Right-to-left shortcut: keep all bits up to and including the first '1' (100), then flip every bit to its left (11001 → 00110) ⇒ 00110100.",
        "relatedQuestions": [
          "Q: What is the 2's complement of 00000000 (8-bit)? — 11111111 + 1 = (1)00000000 → 00000000 (unique zero).",
          "Q: What decimal number does 11001100 represent in 8-bit signed 2's complement? — MSB is 1 (negative); magnitude is its 2's complement 00110100 = 52, so −52.",
          "Q: Why is 2's complement preferred over 1's complement in CPUs? — Unique representation of zero and no end-around carry needed during subtraction."
        ]
      }
    },
    {
      "id": "dld-3m-4",
      "number": 4,
      "marks": 3,
      "topic": "Boolean Algebra",
      "question": "State the absorption laws and prove that A + AB = A.",
      "answer": "The **Absorption Laws** of Boolean algebra state that a single literal absorbs any redundant term containing it:\n\n1. **First Absorption Law (SOP form):** `A + A·B = A`\n2. **Second Absorption Law (POS / Dual form):** `A · (A + B) = A`\n\n**Algebraic Proof of `A + AB = A`:**\n- `LHS = A + A·B`\n- `= A·1 + A·B` *(Identity law: `A = A·1`)*\n- `= A·(1 + B)` *(Distributive law)*\n- `= A·1` *(Null / Dominance law: `1 + B = 1`)*\n- `= A = RHS` *(Identity law)*\n\n*(Truth-table check: when `A = 0`, `0 + 0·B = 0`; when `A = 1`, `1 + 1·B = 1`, so `A + AB ≡ A` for all `B`.)*",
      "studyGuide": {
        "concept": "If condition A alone already makes an OR expression true, adding the stricter condition 'A AND B' never adds any new true cases—when A is 1 the output is already 1, and when A is 0 both terms are 0. Thus B is completely irrelevant and the entire AB term disappears, saving gates in circuit simplification.",
        "memoryTrick": "Proof chain: Identity (A→A·1) → Factor out A → Dominance (1+B = 1) → Identity (A·1 = A).",
        "relatedQuestions": [
          "Q: Prove the dual absorption law A(A + B) = A — A(A + B) = A·A + AB = A + AB = A(1 + B) = A.",
          "Q: Simplify A + A'B using Boolean laws — Apply distributive law (A + A')(A + B) = 1·(A + B) = A + B (partial absorption).",
          "Q: How does absorption reduce logic hardware? — Eliminates an entire AND gate and OR input without altering the truth table."
        ]
      }
    },
    {
      "id": "dld-3m-5",
      "number": 5,
      "marks": 3,
      "topic": "DLD Core",
      "question": "Define minterm and maxterm.",
      "answer": "**Minterms** and **maxterms** are standard canonical terms containing every variable of an `n`-variable Boolean function exactly once:\n\n- **Minterm (`mᵢ`):** A **product (AND)** term equal to **`1`** for exactly one input row (`1 → normal`, `0 → complemented`).\n  - *Example (`A = 1, B = 0`, index `2`):* `m₂ = A·B'`\n- **Maxterm (`Mᵢ`):** A **sum (OR)** term equal to **`0`** for exactly one input row (`0 → normal`, `1 → complemented`).\n  - *Example (`A = 1, B = 0`, index `2`):* `M₂ = A' + B`\n\n**Key Properties:** An `n`-variable function has `2ⁿ` minterms and `2ⁿ` maxterms, with `Mᵢ = (mᵢ)'` by De Morgan's theorem.",
      "studyGuide": {
        "concept": "Think of a truth table's rows: a minterm is a pinpoint 'spotlight' that lights up 1 on exactly one row so you can OR together all the 1-rows (SOP). A maxterm is the exact opposite—a 'pinpoint blocker' that outputs 0 on exactly one row so you can AND together all the 0-rows (POS).",
        "memoryTrick": "Minterm (small m) = AND product for 1-rows (1→A, 0→A'); Maxterm (big M) = OR sum for 0-rows (0→A, 1→A').",
        "relatedQuestions": [
          "Q: How many minterms and maxterms exist for n variables? — Exactly 2ⁿ minterms and 2ⁿ maxterms.",
          "Q: Convert F(A,B,C) = Σm(0,2,5) to canonical POS — Complement the index list from {0..7}: F = ΠM(1,3,4,6,7).",
          "Q: Prove that M₂ = (m₂)' for two variables A, B — (m₂)' = (A·B')' = A' + (B')' = A' + B = M₂."
        ]
      }
    },
    {
      "id": "dld-3m-6",
      "number": 6,
      "marks": 3,
      "topic": "DLD Core",
      "question": "Why are NAND and NOR called universal gates?",
      "answer": "**NAND** (`(A·B)'`) and **NOR** (`(A + B)'`) are called **universal gates** because any Boolean function or digital circuit can be implemented using **only NAND** or **only NOR** gates:\n\n- **Functional Completeness:** Each gate alone realizes all three basic gates (**NOT, AND, OR**):\n  - *NAND-only:* `NOT` (1 gate), `AND` (2 gates), `OR` (3 gates via `(A'·B')'`).\n  - *NOR-only:* `NOT` (1 gate), `OR` (2 gates), `AND` (3 gates via `(A'+B')'`).\n- **IC Advantage:** Using one uniform gate type (e.g., IC `7400` NAND / `7402` NOR) simplifies manufacturing, cuts cost, and minimizes chip area.",
      "studyGuide": {
        "concept": "Every digital circuit—from a 1-bit adder to a CPU—breaks down into NOT, AND, and OR gates. Because both NAND and NOR combine inversion with AND/OR, tying their inputs together gives NOT, and applying De Morgan's law flips AND into OR (or vice versa), letting a single gate family build literally anything.",
        "memoryTrick": "Gate counts to build basic gates — NAND: NOT=1, AND=2, OR=3; NOR: NOT=1, OR=2, AND=3.",
        "relatedQuestions": [
          "Q: Why are AND and OR gates NOT universal on their own? — Neither can perform logical inversion (NOT), so functions like A' cannot be built.",
          "Q: How many 2-input NAND gates are needed to build an XOR gate? — Minimum 4 NAND gates (and 5 for XNOR).",
          "Q: Which two-level implementation maps naturally to SOP vs. POS? — SOP maps directly to NAND–NAND; POS maps directly to NOR–NOR."
        ]
      }
    },
    {
      "id": "dld-3m-7",
      "number": 7,
      "marks": 3,
      "topic": "DLD Core",
      "question": "State the grouping rules for K-map cells (group sizes and adjacency).",
      "answer": "K-map grouping rules ensure maximum variable elimination:\n\n1. **Power-of-2 Sizes (`2ᵏ`):** Only groups of `1, 2, 4, 8,` or `16` cells are valid (never `3, 5, 6`). A group of `2ᵏ` cells eliminates `k` variables.\n2. **Adjacency & Wrap-Around:** Grouped cells must be **horizontally or vertically adjacent** (never diagonal). Opposite edges wrap around (top↔bottom, left↔right, and all `4` corners form a valid quad).\n3. **Largest & Fewest Groups:** Form the largest valid groups first using the minimum number of groups to cover all `1`s (SOP) or `0`s (POS).\n4. **Overlap & No Redundancy:** Groups may overlap (and use don't-cares `X`), but avoid redundant groups.",
      "studyGuide": {
        "concept": "Because K-map rows and columns are ordered in Gray code, moving one cell horizontally, vertically, or across a wrapped edge flips exactly one input bit. Grouping 2, 4, or 8 such adjacent cells geometrically performs the Boolean rule XY + XY' = X repeatedly, dropping 1, 2, or 3 variables at once.",
        "memoryTrick": "P-A-L-O: Powers of 2 only, Adjacent (incl. wrap, no diagonals), Largest groups first, Overlap OK (no redundant groups).",
        "relatedQuestions": [
          "Q: Why are diagonal cells never grouped in a K-map? — Diagonal cells differ in 2 variables simultaneously, so no single variable cancels out.",
          "Q: What is an Essential Prime Implicant (EPI)? — A maximal group that covers at least one minterm not covered by any other prime implicant.",
          "Q: Can a K-map group contain only don't-care (X) cells? — No; don't-cares are optional helpers and must never form a standalone group."
        ]
      }
    },
    {
      "id": "dld-3m-8",
      "number": 8,
      "marks": 3,
      "topic": "Adders and Subtractors",
      "question": "Write the Boolean expressions for Sum and Cout of a full adder.",
      "answer": "A **Full Adder** is a combinational circuit that adds three 1-bit inputs—augend `A`, addend `B`, and carry-in `Cin`—producing two outputs: **Sum (`S`)** and **Carry-out (`Cout`)**.\n\n- **Sum Expression:**\n  `Sum = A ⊕ B ⊕ Cin`\n  *(Canonical SOP: `A'B'Cin + A'BCin' + AB'Cin' + ABCin = Σm(1, 2, 4, 7)`)*\n- **Carry-Out Expression:**\n  `Cout = A·B + B·Cin + A·Cin` *(simplified SOP: `Σm(3, 5, 6, 7)`)*\n  *(Equivalent two-half-adder form: `Cout = A·B + Cin·(A ⊕ B)`)*\n\n**Key Property:** `Sum = 1` when an **odd** number of inputs are `1`; `Cout = 1` when **at least two** inputs are `1`.",
      "studyGuide": {
        "concept": "Adding three single bits gives a decimal count of 0, 1, 2, or 3, which fits into two binary bits: Cout (the 2s place) and Sum (the 1s place). Sum is 1 for odd counts (1 or 3), which is 3-input XOR; Cout is 1 for counts ≥ 2 (2 or 3), which is the 3-input majority function AB + BCin + ACin.",
        "memoryTrick": "Sum = 3-way XOR (odd-1s); Cout = Majority of pairs (AB + BCin + ACin) or AB + Cin(A ⊕ B).",
        "relatedQuestions": [
          "Q: Write the Boolean expressions for a Full Subtractor (Diff and Bout) — Diff = A ⊕ B ⊕ Bin; Bout = A'B + A'Bin + BBin = A'B + Bin(A ⊕ B)'.",
          "Q: Verify that AB + Cin(A ⊕ B) equals AB + BCin + ACin — Expand A ⊕ B = A'B + AB' and apply X + X'Y = X + Y to simplify.",
          "Q: How many full adders are needed for a 4-bit ripple-carry adder? — 4 full adders connected in cascade (Cout of stage i feeds Cin of stage i+1)."
        ]
      }
    },
    {
      "id": "dld-3m-9",
      "number": 9,
      "marks": 3,
      "topic": "DLD Core",
      "question": "Write the Boolean expression for a 2:1 MUX.",
      "answer": "A **2:1 Multiplexer (MUX)** is a combinational data selector with **2 data inputs** (`I0, I1`), **1 select line** (`S`), and **1 output** (`Y`).\n\n**Boolean Expression:**\n`Y = S'·I0 + S·I1`\n\n**Truth Table & Operation:**\n\n| Select (`S`) | Output (`Y`) | Active Term |\n|---|---|---|\n| `0` | `I0` | `S'·I0 = 1·I0 = I0` |\n| `1` | `I1` | `S·I1 = 1·I1 = I1` |\n\n**Gate Implementation:** Requires `1` NOT gate (for `S'`), `2` AND gates (for `S'·I0` and `S·I1`), and `1` OR gate.",
      "studyGuide": {
        "concept": "A 2:1 MUX acts like a digital railway switch controlled by S. The two AND gates serve as electronic valves: when S = 0, S' = 1 opens only the I0 path and shuts off I1; when S = 1, only the I1 path opens, so the OR gate passes the chosen input straight to Y.",
        "memoryTrick": "S = 0 picks I0 (prime S → S'·I0); S = 1 picks I1 (normal S → S·I1); OR them together: Y = S'I0 + SI1.",
        "relatedQuestions": [
          "Q: Implement a NOT gate using a single 2:1 MUX — Connect I0 = 1, I1 = 0, and S = A ⇒ Y = A'·1 + A·0 = A'.",
          "Q: Implement an AND gate using a single 2:1 MUX — Connect I0 = 0, I1 = B, and S = A ⇒ Y = A'·0 + A·B = AB.",
          "Q: How many select lines does a 16:1 MUX need? — log₂(16) = 4 select lines."
        ]
      }
    },
    {
      "id": "dld-3m-10",
      "number": 10,
      "marks": 3,
      "topic": "Encoders and Decoders",
      "question": "Differentiate between an encoder and a decoder.",
      "answer": "**Encoders** and **decoders** are inverse combinational code-conversion circuits:\n\n| Feature | Encoder | Decoder |\n|---|---|---|\n| **Operation** | Converts `2ⁿ` input lines into `n`-bit binary code | Converts `n`-bit binary code into `2ⁿ` output lines |\n| **I/O Ratio** | More inputs, fewer outputs (e.g., `4-to-2`) | Fewer inputs, more outputs (e.g., `2-to-4`) |\n| **Gates Used** | Primarily **OR** gates | **AND** gates with **NOT** gates |\n| **Active Lines** | One active input yields binary code | Binary input activates one output line |\n| **Uses** | Keyboards, priority interrupts | Memory address decoding, display drivers |",
      "studyGuide": {
        "concept": "An encoder compresses many individual request lines (like pressing key #6 on a keypad) into a compact binary number (110). A decoder does the exact reverse—it expands a compact binary address (110) back into one specific wire (line Y6) to turn on a single memory chip or display segment.",
        "memoryTrick": "Encoder = Compresses (2ⁿ → n, OR gates); Decoder = Expands (n → 2ⁿ, AND gates).",
        "relatedQuestions": [
          "Q: What problem does a Priority Encoder solve over a basic encoder? — When two or more inputs are simultaneously 1, a priority encoder outputs the code of the highest-priority active input.",
          "Q: How can a 3-to-8 decoder implement any 3-variable Boolean function? — Since decoder outputs are minterms m0–m7, simply OR the active minterm outputs of the function.",
          "Q: How many outputs does a BCD-to-Decimal decoder have? — 10 outputs (Y0 to Y9) for 4-bit BCD inputs 0000–1001."
        ]
      }
    },
    {
      "id": "dld-3m-11",
      "number": 11,
      "marks": 3,
      "topic": "DLD Core",
      "question": "Differentiate between a latch and a flip-flop.",
      "answer": "Both **latches** and **flip-flops** store `1` bit of data, but differ in triggering and timing behavior:\n\n| Feature | Latch | Flip-Flop |\n|---|---|---|\n| **Triggering** | **Level-triggered** (Enable level) | **Edge-triggered** (Clock `↑` or `↓` edge) |\n| **Sensitivity** | Transparent while Enable is active | Updates strictly at clock transition |\n| **Hardware** | Fewer gates, faster, lower power | More gates (e.g., master–slave pair) |\n| **Glitch Immunity** | Lower (passes glitches when enabled) | Higher (ignores changes between edges) |\n| **Applications** | Temporary buffers, async latches | Counters, shift registers, synchronous FSMs |",
      "studyGuide": {
        "concept": "A latch is like an open window: for the entire time Enable = 1, any change outside (input) immediately shows up inside (output). A flip-flop is like a camera shutter: it ignores everything except the exact split-second flash of the clock edge, keeping complex synchronous pipelines safe from glitches.",
        "memoryTrick": "L-atch = L-evel-triggered (window open); Flip-Flop = Edge-triggered (camera snapshot at ↑ or ↓).",
        "relatedQuestions": [
          "Q: How is a master–slave flip-flop constructed from latches? — Two clocked latches in series driven by complementary clocks (CLK and CLK'), isolating input from output.",
          "Q: What are setup time and hold time in a flip-flop? — Setup time is how long input must stay stable BEFORE the clock edge; hold time is how long it must stay stable AFTER the edge.",
          "Q: Why are flip-flops preferred over latches in counters? — Edge triggering prevents signals from racing through multiple stages within a single clock pulse."
        ]
      }
    },
    {
      "id": "dld-3m-12",
      "number": 12,
      "marks": 3,
      "topic": "Counters and Shift Registers",
      "question": "Find the minimum number of flip-flops required for a MOD-6 counter and a MOD-20 counter.",
      "answer": "A counter with **`n` flip-flops** can generate at most **`2ⁿ`** distinct states. Therefore, to design a **MOD-`M`** counter (which counts `M` unique states), choose the smallest integer `n` satisfying:\n\n`2ⁿ ≥ M` *(equivalently, `n = ⌈log₂(M)⌉`)*\n\n1. **MOD-6 Counter (`M = 6`):**\n   - `2² = 4 < 6` (insufficient)\n   - `2³ = 8 ≥ 6` (sufficient; `8 − 6 = 2` unused states)\n   - **Minimum flip-flops required = `3`**\n\n2. **MOD-20 Counter (`M = 20`):**\n   - `2⁴ = 16 < 20` (insufficient)\n   - `2⁵ = 32 ≥ 20` (sufficient; `32 − 20 = 12` unused states)\n   - **Minimum flip-flops required = `5`**",
      "studyGuide": {
        "concept": "Each flip-flop stores 1 bit and doubles the total number of distinct binary combinations a counter can visit (1→2, 2→4, 3→8, 4→16, 5→32). Whenever the desired modulus M is not an exact power of 2, you pick the next higher power of 2 and use reset/clear logic to skip the leftover unused states.",
        "memoryTrick": "Powers of 2 ladder: 2, 4, 8, 16, 32, 64 → pick the first rung ≥ MOD (6→8=2³→3 FFs; 20→32=2⁵→5 FFs).",
        "relatedQuestions": [
          "Q: How many unused (skipped) states exist in a MOD-10 decade counter? — 4 FFs give 2⁴ = 16 states, so 16 − 10 = 6 unused states (1010–1111).",
          "Q: What is the maximum modulus of a 6-bit binary counter? — 2⁶ = 64 (counts 0 to 63).",
          "Q: What is the output frequency of a MOD-20 counter with a 100 kHz input clock? — f_out = f_clk / MOD = 100 kHz / 20 = 5 kHz."
        ]
      }
    },
    {
      "id": "dld-3m-13",
      "number": 13,
      "marks": 3,
      "topic": "State Diagrams and State Tables",
      "question": "Define state table and state diagram.",
      "answer": "A **state table** and a **state diagram** are two equivalent representations describing the behavior of a sequential circuit (Finite State Machine):\n\n- **State Table:** A structured tabular representation listing every **Present State** and **Input** combination alongside the resulting **Next State** and **Output**. It is directly used with flip-flop excitation tables and K-maps to derive next-state logic equations.\n- **State Diagram:** A directed-graph (visual) representation of the same information, where:\n  - Each **circle (node)** denotes a distinct **state** (also shows output in a Moore model).\n  - Each **directed arrow (edge)** represents a **state transition** labeled with the triggering `Input` (Moore) or `Input / Output` (Mealy).",
      "studyGuide": {
        "concept": "A state diagram and a state table hold the exact same logic, just in visual vs. spreadsheet form. Engineers usually sketch the state diagram first to reason about transitions intuitively, then transcribe it row-by-row into a state table so flip-flop excitation inputs and K-map equations can be computed systematically.",
        "memoryTrick": "State Table = Rows (Present State, Input → Next State, Output); State Diagram = Circles (States) + Arrows (Transitions).",
        "relatedQuestions": [
          "Q: What is the difference between a state table and a state transition (assigned) table? — A state table uses symbolic state names (A, B, C), while a transition table assigns binary flip-flop codes (00, 01, 10).",
          "Q: How do you recognize a Moore vs. Mealy state diagram at a glance? — Moore puts output inside each circle (S0/0); Mealy puts output on each arrow (1/0).",
          "Q: What is state reduction (minimization)? — Merging equivalent states that produce identical outputs and transitions to minimize the required number of flip-flops."
        ]
      }
    },
    {
      "id": "dld-3m-14",
      "number": 14,
      "marks": 3,
      "topic": "State Diagrams and State Tables",
      "question": "Write the state table of a MOD-4 counter.",
      "answer": "A **MOD-4 binary up-counter** uses **`2` flip-flops** (`Q1` as MSB, `Q0` as LSB) to cycle sequentially through `4` states (`0 → 1 → 2 → 3 → 0`) on every active clock pulse:\n\n| Decimal Count | Present State (`Q1 Q0`) | Next State (`Q1⁺ Q0⁺`) | Next Decimal |\n|---|---|---|---|\n| `0` | `00` | `01` | `1` |\n| `1` | `01` | `10` | `2` |\n| `2` | `10` | `11` | `3` |\n| `3` | `11` | `00` | `0` (recycles) |\n\n**Key Properties:** Modulus `M = 4`, unused states `= 0`, and output frequency at `Q1` is `f_clk / 4`.",
      "studyGuide": {
        "concept": "A MOD-4 counter needs 2 flip-flops (2² = 4) and has no external branching input—each clock tick simply advances the binary count by +1 and wraps from 11 (3) back to 00 (0). Notice Q0 toggles on every single clock (T0 = 1), while Q1 toggles only when Q0 = 1 (T1 = Q0).",
        "memoryTrick": "MOD-4 = 2 bits cycling 00 → 01 → 10 → 11 → 00 (for T-FF design: T0 = 1, T1 = Q0).",
        "relatedQuestions": [
          "Q: Write the state table of a MOD-4 DOWN counter — 00→11, 11→10, 10→01, 01→00 (decrements modulo 4).",
          "Q: What T flip-flop inputs design a synchronous MOD-4 up-counter? — T0 = 1 (always toggles), T1 = Q0 (toggles when LSB is 1).",
          "Q: Draw the state diagram of a MOD-4 up-counter — Four circles (00, 01, 10, 11) connected in a single clockwise loop."
        ]
      }
    },
    {
      "id": "dld-3m-15",
      "number": 15,
      "marks": 3,
      "topic": "Finite State Machines and Revision",
      "question": "Differentiate between the Moore and Mealy models.",
      "answer": "The **Moore** and **Mealy** models are the two standard Finite State Machine (FSM) architectures:\n\n| Feature | Moore Model | Mealy Model |\n|---|---|---|\n| **Output Depends On** | Present State only: `Y = g(S)` | Present State + Input: `Y = g(S, X)` |\n| **Output Change** | Synchronously on clock edge | Immediately when input changes |\n| **Diagram Label** | Inside state circles (`State/Y`) | On transition arrows (`X/Y`) |\n| **State Count** | Usually more states | Usually fewer states |\n| **Glitch Immunity** | Glitch-free outputs | Sensitive to input glitches |",
      "studyGuide": {
        "concept": "In a Moore machine, the output is wired strictly to the flip-flop state bits, so outputs stay rock-steady throughout each clock cycle and update only after the next clock edge. In a Mealy machine, the external input feeds directly into the output gates too, allowing a 1-cycle faster response with fewer states, at the cost of sensitivity to input glitches.",
        "memoryTrick": "MOOre = Output inside the 'O' (circle) = State ONLY; Mealy = Output on arrows = State + Input (faster, fewer states).",
        "relatedQuestions": [
          "Q: Which FSM model responds faster to an input change and why? — Mealy machine, because input reaches output logic directly without waiting for a clock edge.",
          "Q: Can every Mealy machine be converted into an equivalent Moore machine? — Yes, by splitting states that have incoming transitions with different outputs (usually increasing state count).",
          "Q: Why does a Moore sequence detector for '101' need 4 states while Mealy needs 3? — Moore must hold a dedicated final state to assert Output = 1, whereas Mealy asserts 1 on the transition receiving the final bit."
        ]
      }
    }
  ],
  "sixMarks": [
    {
      "id": "dld-6m-1",
      "number": 1,
      "marks": 6,
      "topic": "DLD Core",
      "question": "Explain positional notation with examples for binary, octal and hexadecimal. Convert 101.101₂ to decimal.",
      "answer": "### 1. Positional Notation\n\nIn a **positional number system** of base (radix) `r`, each digit's contribution depends on both its face value and its position relative to the radix point:\n\n`N = Σ (dᵢ × rⁱ)` — integer positions use `i = 0, 1, 2, ...` (right to left) and fractional positions use `i = −1, −2, −3, ...` (left to right after the point).\n\n| System | Base (`r`) | Valid Digits | Positional Weights (`r²  r¹  r⁰ . r⁻¹  r⁻²`) |\n|---|---|---|---|\n| **Binary** | `2` | `0, 1` | `4, 2, 1 . 0.5, 0.25` |\n| **Octal** | `8` | `0–7` | `64, 8, 1 . 0.125, 0.015625` |\n| **Hexadecimal** | `16` | `0–9, A–F` | `256, 16, 1 . 0.0625, 0.00390625` |\n\n**Examples:**\n- **Binary:** `(1101)₂ = 1×2³ + 1×2² + 0×2¹ + 1×2⁰ = 8 + 4 + 0 + 1 = (13)₁₀`\n- **Octal:** `(25)₈ = 2×8¹ + 5×8⁰ = 16 + 5 = (21)₁₀`\n- **Hexadecimal:** `(1A)₁₆ = 1×16¹ + 10×16⁰ = 16 + 10 = (26)₁₀`\n\n---\n\n### 2. Convert `(101.101)₂` to Decimal\n\nAssign powers of `2` across integer (`2²` to `2⁰`) and fractional (`2⁻¹` to `2⁻³`) places:\n\n| Position (`2ⁱ`) | `2²` | `2¹` | `2⁰` | `.` | `2⁻¹` | `2⁻²` | `2⁻³` |\n|---|---|---|---|---|---|---|---|\n| **Bit** | `1` | `0` | `1` | `.` | `1` | `0` | `1` |\n| **Weight** | `4` | `2` | `1` | | `0.5` | `0.25` | `0.125` |\n| **Contribution** | `4` | `0` | `1` | | `0.5` | `0` | `0.125` |\n\n- **Integer part:** `(101)₂ = 4 + 0 + 1 = 5`\n- **Fractional part:** `(.101)₂ = 0.5 + 0 + 0.125 = 0.625`\n- **Combined value:** `5 + 0.625 = 5.625`\n\n**Final Answer:** `(101.101)₂ = (5.625)₁₀`",
      "studyGuide": {
        "concept": "Positional notation works identically across every base: moving one slot left multiplies the place weight by the base r, and moving one slot right divides it by r. Once you cross the radix point into fractions, binary weights simply halve at every step (0.5, 0.25, 0.125, 0.0625), just as decimal weights divide by 10 (0.1, 0.01, 0.001).",
        "memoryTrick": "Binary fraction weights to memorize cold: .1 = 0.5, .01 = 0.25, .001 = 0.125, .0001 = 0.0625.",
        "relatedQuestions": [
          "Q: Convert (5.625)₁₀ back to binary — Integer 5 → 101₂; fraction: 0.625×2=1.25(1), 0.25×2=0.50(0), 0.50×2=1.00(1) ⇒ 101.101₂.",
          "Q: Why are octal and hexadecimal used heavily in digital systems? — Since 8 = 2³ and 16 = 2⁴, they compactly represent long binary strings with trivial 3-bit and 4-bit grouping.",
          "Q: Convert (12.4)₈ to decimal — 1×8 + 2×1 + 4×(1/8) = 10 + 0.5 = 10.5₁₀."
        ]
      }
    },
    {
      "id": "dld-6m-2",
      "number": 2,
      "marks": 6,
      "topic": "Number System Conversions",
      "question": "Convert (725)₈ to decimal and then to binary. Also convert (3AF)₁₆ to decimal and then to binary.",
      "answer": "### 1. Convert `(725)₈` to Decimal and Then to Binary\n\n**Step A — Octal to Decimal (multiply by powers of `8`):**\n`(725)₈ = (7 × 8²) + (2 × 8¹) + (5 × 8⁰) = (7 × 64) + (2 × 8) + (5 × 1) = 448 + 16 + 5 = (469)₁₀`\n\n**Step B — Decimal `(469)₁₀` to Binary (repeated division by `2`):**\n- `469 ÷ 2 = 234`, R = **`1`** (LSB)\n- `234 ÷ 2 = 117`, R = **`0`**\n- `117 ÷ 2 = 58`,  R = **`1`**\n- `58  ÷ 2 = 29`,  R = **`0`**\n- `29  ÷ 2 = 14`,  R = **`1`**\n- `14  ÷ 2 = 7`,   R = **`0`**\n- `7   ÷ 2 = 3`,   R = **`1`**\n- `3   ÷ 2 = 1`,   R = **`1`**\n- `1   ÷ 2 = 0`,   R = **`1`** (MSB)\n\nReading remainders bottom-to-top: **`(469)₁₀ = (111010101)₂`**\n*(3-bit Octal Verification: `7 = 111`, `2 = 010`, `5 = 101` ⇒ `111010101₂` — Verified.)*\n\n---\n\n### 2. Convert `(3AF)₁₆` to Decimal and Then to Binary\n\n**Step A — Hexadecimal to Decimal (`A = 10, F = 15`):**\n`(3AF)₁₆ = (3 × 16²) + (10 × 16¹) + (15 × 16⁰) = (3 × 256) + 160 + 15 = 768 + 175 = (943)₁₀`\n\n**Step B — Decimal `(943)₁₀` to Binary (repeated division by `2`):**\n- `943 ÷ 2 = 471` R **`1`**, `471 ÷ 2 = 235` R **`1`**, `235 ÷ 2 = 117` R **`1`**, `117 ÷ 2 = 58` R **`1`**\n- `58 ÷ 2 = 29` R **`0`**, `29 ÷ 2 = 14` R **`1`**, `14 ÷ 2 = 7` R **`0`**, `7 ÷ 2 = 3` R **`1`**, `3 ÷ 2 = 1` R **`1`**, `1 ÷ 2 = 0` R **`1`**\n\nReading remainders bottom-to-top: **`(943)₁₀ = (1110101111)₂`** *(or 12-bit `001110101111₂`)*\n*(4-bit Hex Verification: `3 = 0011`, `A = 1010`, `F = 1111` ⇒ `001110101111₂`; `512+256+128+32+8+4+2+1 = 943` — Verified.)*",
      "studyGuide": {
        "concept": "Converting from any base r to decimal expands digits by powers of r, and converting decimal to binary repeatedly divides by 2 while collecting remainders from bottom (MSB) to top (LSB). Because 8 = 2³ and 16 = 2⁴, you ALWAYS have an instant error-proof verification check: each octal digit expands to 3 bits and each hex digit expands to 4 bits.",
        "memoryTrick": "Any base → Decimal = Multiply & Sum; Decimal → Binary = Divide by 2 (read bottom-up); Cross-check via 3-bit Octal / 4-bit Hex.",
        "relatedQuestions": [
          "Q: Convert (725)₈ directly to hexadecimal — Via binary: 7(111) 2(010) 5(101) = 0001 1101 0101₂ = (1D5)₁₆.",
          "Q: Convert (3AF)₁₆ directly to octal — Via binary: 0011 1010 1111₂ → regroup in 3s: 001 110 101 111 = (1657)₈.",
          "Q: Why must remainders in repeated division be read from bottom to top? — The first division yields the 2⁰ (LSB) remainder, while the last division yields the highest power of 2 (MSB)."
        ]
      }
    },
    {
      "id": "dld-6m-3",
      "number": 3,
      "marks": 6,
      "topic": "Binary Arithmetic and Complements",
      "question": "Perform 10110 − 00111 using 2's complement and verify the result in decimal. Then perform 0010 − 0111 using 4-bit 2's complement and interpret the result.",
      "answer": "### Subtraction Rule Using 2's Complement (`A − B`)\n\nCompute `A + (2's complement of B)` in fixed `n`-bit width:\n- **If Carry-out = `1`:** Discard the carry; the remaining `n`-bit result is **positive** (true binary).\n- **If Carry-out = `0`:** The result is **negative** and in **2's complement form**; take its 2's complement to find the magnitude and attach a `−` sign.\n\n---\n\n### Part 1: `10110 − 00111` (5-Bit 2's Complement)\n\n- Minuend `A = 10110₂` (`22₁₀`), Subtrahend `B = 00111₂` (`7₁₀`)\n- **1's complement of `B` (`00111`):** `11000`\n- **2's complement of `B`:** `11000 + 1 = 11001`\n- **Add `A + (−B)`:**\n```text\n        1 0 1 1 0   (22)\n      + 1 1 0 0 1   (2's comp of 7)\n      -----------\n    (1) 0 1 1 1 1   ← Carry-out = 1 (discard)\n```\n- **Result:** `01111₂ = (15)₁₀`\n- **Decimal Verification:** `22 − 7 = 15`. Exact match.\n\n---\n\n### Part 2: `0010 − 0111` (4-Bit 2's Complement)\n\n- Minuend `A = 0010₂` (`2₁₀`), Subtrahend `B = 0111₂` (`7₁₀`)\n- **1's complement of `B` (`0111`):** `1000`\n- **2's complement of `B`:** `1000 + 1 = 1001`\n- **Add `A + (−B)`:**\n```text\n        0 0 1 0     (+2)\n      + 1 0 0 1     (−7 in 4-bit 2's comp)\n      ---------\n    (0) 1 0 1 1     ← Carry-out = 0 (negative result)\n```\n- **Interpretation:** Since Carry-out is `0` (and MSB = `1`), `1011` is a **negative** number in 2's complement form.\n  - Magnitude = 2's complement of `1011` = `0100 + 1 = 0101₂ = 5₁₀`.\n  - Therefore, `1011₂` represents **`−5₁₀`** (valid within 4-bit signed range `−8` to `+7`, no overflow), matching `2 − 7 = −5`.",
      "studyGuide": {
        "concept": "Digital ALUs avoid building a separate subtractor circuit by turning A − B into A + (2ⁿ − B). When A ≥ B, the sum exceeds 2ⁿ so a carry-out of 1 pops out and dropping that 2ⁿ leaves the exact positive answer A − B. When A < B, no carry pops out and the leftover bits already sit in 2's complement negative form, so taking 2's complement once more reveals the negative magnitude.",
        "memoryTrick": "Carry = 1 → Discard & Positive (read directly); Carry = 0 → Negative (take 2's comp again & add '−').",
        "relatedQuestions": [
          "Q: How is subtraction performed using 1's complement instead? — Add 1's comp of B; if Carry = 1, add end-around carry to LSB; if Carry = 0, result is negative in 1's comp.",
          "Q: What is the signed 2's complement range for 4 bits vs. 8 bits? — −2ⁿ⁻¹ to +(2ⁿ⁻¹ − 1): 4-bit is −8 to +7; 8-bit is −128 to +127.",
          "Q: When does signed 2's complement overflow occur? — When adding two numbers of the same sign produces a result with the opposite sign (equivalently, C_in(MSB) ≠ C_out(MSB))."
        ]
      }
    },
    {
      "id": "dld-6m-4",
      "number": 4,
      "marks": 6,
      "topic": "Boolean Algebra",
      "question": "State and verify both De Morgan's theorems using truth tables. Extend both theorems to three variables.",
      "answer": "### 1. Statement of De Morgan's Theorems\n\n1. **First Theorem:** The complement of a product equals the sum of the complements:\n   `(A · B)' = A' + B'` *(NAND gate ≡ Bubbled-input OR gate)*\n2. **Second Theorem:** The complement of a sum equals the product of the complements:\n   `(A + B)' = A' · B'` *(NOR gate ≡ Bubbled-input AND gate)*\n\n```text\nFirst Theorem:   A ──┐                    A ──o┐\n                     [ NAND ]o── Y   ≡         [ OR  ]── Y\n                 B ──┘                    B ──o┘\n\nSecond Theorem:  A ──┐                    A ──o┐\n                     [ NOR  ]o── Y   ≡         [ AND ]── Y\n                 B ──┘                    B ──o┘\n```\n\n---\n\n### 2. Truth Table Verification (2 Variables)\n\n| `A` | `B` | `A'` | `B'` | `A·B` | `(A·B)'` | `A'+B'` | `A+B` | `(A+B)'` | `A'·B'` |\n|---|---|---|---|---|---|---|---|---|---|\n| `0` | `0` | `1` | `1` | `0` | **`1`** | **`1`** | `0` | **`1`** | **`1`** |\n| `0` | `1` | `1` | `0` | `0` | **`1`** | **`1`** | `1` | **`0`** | **`0`** |\n| `1` | `0` | `0` | `1` | `0` | **`1`** | **`1`** | `1` | **`0`** | **`0`** |\n| `1` | `1` | `0` | `0` | `1` | **`0`** | **`0`** | `1` | **`0`** | **`0`** |\n\nSince columns `(A·B)'` and `A'+B'` match identically across all 4 rows, and columns `(A+B)'` and `A'·B'` match identically across all 4 rows, both theorems are verified.\n\n---\n\n### 3. Extension to Three Variables (`A, B, C`)\n\n- **First Theorem:** `(A · B · C)' = ((A·B) · C)' = (A·B)' + C' = A' + B' + C'`\n- **Second Theorem:** `(A + B + C)' = ((A+B) + C)' = (A+B)' · C' = A' · B' · C'`\n\n**Applications:** Simplifying complemented Boolean expressions, converting SOP/POS circuits into NAND-only or NOR-only implementations, and pushing inverter bubbles across gates.",
      "studyGuide": {
        "concept": "De Morgan's laws say that negating an entire AND/OR expression pushes the NOT inward onto each individual input while flipping the operator between AND and OR. Saying 'it is NOT true that both A and B are on' is logically identical to saying 'either A is off OR B is off'—which is why a NAND gate behaves identically to an OR gate with inverted inputs.",
        "memoryTrick": "Break the bar, change the sign (· ↔ +): (AB)' = A'+B' and (A+B)' = A'B'.",
        "relatedQuestions": [
          "Q: Apply De Morgan's theorem to find the complement of F = AB + C'D — F' = (AB + C'D)' = (AB)'·(C'D)' = (A'+B')(C+D').",
          "Q: How is De Morgan's theorem different from the Principle of Duality? — Duality swaps · ↔ + and 0 ↔ 1 only; De Morgan's complement ALSO complements every variable.",
          "Q: How does De Morgan's theorem convert a 2-level SOP circuit to NAND–NAND? — Double-complement F = AB + CD → ((AB + CD)')' = ((AB)'·(CD)')', directly replacing AND+OR with NAND+NAND."
        ]
      }
    },
    {
      "id": "dld-6m-5",
      "number": 5,
      "marks": 6,
      "topic": "Canonical Forms and Boolean Simplification",
      "question": "For F(A,B,C) = Σm(0,1,4,5,6,7), write the canonical SOP and canonical POS expressions, and simplify the function.",
      "answer": "Given the 3-variable Boolean function `F(A, B, C) = Σm(0, 1, 4, 5, 6, 7)`:\n\n### 1. Canonical SOP Expression (`Σm`)\nMap each listed minterm index to 3-bit binary (`1 → normal`, `0 → complemented`):\n- `m0 (000) = A'B'C'`, `m1 (001) = A'B'C`, `m4 (100) = AB'C'`, `m5 (101) = AB'C`, `m6 (110) = ABC'`, `m7 (111) = ABC`\n\n**Canonical SOP:**\n`F(A,B,C) = A'B'C' + A'B'C + AB'C' + AB'C + ABC' + ABC`\n\n---\n\n### 2. Canonical POS Expression (`ΠM`)\nThe absent indices from `{0, 1, 2, 3, 4, 5, 6, 7}` where `F = 0` are `2` and `3`, so `F(A,B,C) = ΠM(2, 3)`.\nFor maxterms, `0 → normal` and `1 → complemented`:\n- `M2 (010) = (A + B' + C)`\n- `M3 (011) = (A + B' + C')`\n\n**Canonical POS:**\n`F(A,B,C) = (A + B' + C)(A + B' + C')`\n\n---\n\n### 3. Simplification (K-Map & Algebraic Check)\n```text\n          BC\n  A \\    00   01   11   10\n  0   |  1 |  1 |  0 |  0 |   (m0, m1)\n  1   |  1 |  1 |  1 |  1 |   (m4, m5, m7, m6)\n```\n- **Quad 1 `(m0, m1, m4, m5)`:** Covers columns `BC = 00, 01`; `A` and `C` change, `B = 0` remains constant ⇒ **`B'`**.\n- **Quad 2 `(m4, m5, m6, m7)`:** Covers entire row `A = 1`; `B` and `C` change, `A = 1` remains constant ⇒ **`A`**.\n\n**Algebraic Cross-Check (from POS):**\n`F = (A + B' + C)(A + B' + C') = (A + B') + (C · C') = A + B' + 0 = A + B'`\n\n**Final Simplified Expression:** `F(A, B, C) = A + B'` *(reduces 6 minterms to just 1 OR gate and 1 NOT gate)*.",
      "studyGuide": {
        "concept": "Every Boolean function can be written either by listing where it equals 1 (canonical SOP = sum of minterms) or where it equals 0 (canonical POS = product of maxterms). Here 6 of the 8 rows are 1 and only 2 rows (010, 011) are 0—which are simply the cases where A = 0 AND B = 1, so F is 1 whenever A = 1 OR B = 0 (A + B').",
        "memoryTrick": "POS indices = missing minterm indices from {0..2ⁿ−1}; check simplified SOP against POS algebraically to guarantee zero K-map slips.",
        "relatedQuestions": [
          "Q: Write F'(A,B,C) for the same function in canonical SOP — F' = Σm(2, 3) = A'BC' + A'BC = A'B.",
          "Q: How many gates are saved by simplifying F = Σm(0,1,4,5,6,7) to A + B'? — Drops from six 3-input AND gates + one 6-input OR gate to just 1 NOT + 1 OR gate.",
          "Q: Express F(A,B,C) = A + B' back in canonical SOP form — Expand missing variables: A(B+B')(C+C') + (A+A')B'(C+C') gives all 6 minterms."
        ]
      }
    },
    {
      "id": "dld-6m-6",
      "number": 6,
      "marks": 6,
      "topic": "DLD Core",
      "question": "Implement AND, OR and NOT gates using only NAND gates. Draw the circuits.",
      "answer": "A **NAND gate** (`Y = (A·B)'`) is a **universal gate** because all three basic logic gates (**NOT, AND, OR**) can be built using only NAND gates.\n\n### 1. NOT Gate Using 1 NAND Gate\nTie both inputs of a 2-input NAND gate together (or tie one input to logic `1`). By the idempotent law `A · A = A`:\n`Y = (A · A)' = A'`\n```text\nA ──┬──[ NAND ]o──► Y = (A·A)' = A'\n    └──┘\n```\n\n### 2. AND Gate Using 2 NAND Gates\nFeed the output of a NAND gate `(A·B)'` into a second NAND gate wired as a NOT gate. By the involution law:\n`Y = ((A · B)')' = A · B`\n```text\nA ──┐\n    [ NAND 1 ]o──(AB)'──┬──[ NAND 2 ]o──► Y = ((AB)')' = A·B\nB ──┘                   └──┘\n```\n\n### 3. OR Gate Using 3 NAND Gates\nInvert `A` and `B` individually using two NAND-NOT gates to get `A'` and `B'`, then feed them into a third NAND gate. By **De Morgan's First Theorem**:\n`Y = (A' · B')' = (A')' + (B')' = A + B`\n```text\nA ──┬──[ NAND 1 ]o── A' ──┐\n    └──┘                  ├──[ NAND 3 ]o──► Y = (A'·B')' = A + B\nB ──┬──[ NAND 2 ]o── B' ──┘\n    └──┘\n```\n\n---\n\n### Summary Table\n\n| Basic Gate | Boolean Derivation via NAND | NAND Gates Required |\n|---|---|---|\n| **NOT** | `(A · A)' = A'` | `1` |\n| **AND** | `((A · B)')' = A · B` | `2` |\n| **OR** | `(A' · B')' = A + B` | `3` |\n\n**Practical Benefit:** Realizing entire digital systems using standard quad NAND ICs (such as `7400`) reduces component variety, board area, and CMOS propagation delay.",
      "studyGuide": {
        "concept": "NAND is just an AND gate with an inverter bubble on the output. Shorting its inputs strips away the AND to leave a pure NOT gate (1 gate); chaining a second NAND cancels the bubble to restore AND (2 gates); placing bubbles on the inputs of a NAND invokes De Morgan's law (A'·B')' = A + B to create an OR gate (3 gates).",
        "memoryTrick": "NAND staircase 1–2–3: NOT = 1, AND = 2, OR = 3 (and for NOR it swaps AND/OR: NOT = 1, OR = 2, AND = 3).",
        "relatedQuestions": [
          "Q: Implement NOT, OR, and AND gates using only NOR gates — NOT = 1 NOR (A+A)'; OR = 2 NORs ((A+B)')'; AND = 3 NORs (A'+B')' = AB.",
          "Q: How do you convert any 2-level SOP expression into a NAND–NAND circuit? — Replace every AND gate and the final OR gate directly with NAND gates (inverting any single standalone literal).",
          "Q: Why is NAND preferred over NOR in CMOS IC design? — In CMOS, NAND places faster NMOS transistors in series, giving lower delay and smaller chip area than NOR."
        ]
      }
    },
    {
      "id": "dld-6m-7",
      "number": 7,
      "marks": 6,
      "topic": "DLD Core",
      "question": "Simplify F(A,B,C) = Σm(3,5,6,7) using a K-map.",
      "answer": "### Simplify `F(A, B, C) = Σm(3, 5, 6, 7)` Using a 3-Variable K-Map\n\n**Step 1 — Convert Minterm Indices to 3-Bit Binary `(A B C)`:**\n- `m3 = 011` (`A'BC`)\n- `m5 = 101` (`AB'C`)\n- `m6 = 110` (`ABC'`)\n- `m7 = 111` (`ABC`)\n\n**Step 2 — Plot the 3-Variable K-Map (Gray-Coded Columns `00, 01, 11, 10`):**\n```text\n          BC\n  A \\    00   01   11   10\n  0   |  0 |  0 |  1 |  0 |   ← m3 (011)\n  1   |  0 |  1 |  1 |  1 |   ← m5 (101), m7 (111), m6 (110)\n```\n\n**Step 3 — Form Maximal Power-of-2 Groups:**\nNo valid quad (`4` adjacent `1`s in a rectangle) exists, so we form **three overlapping pairs** (all centered on `m7`), each eliminating `1` variable:\n1. **Pair 1 `(m3, m7)`:** Column `BC = 11`; `A` changes (`0 → 1`), while `B = 1, C = 1` remain constant ⇒ **`BC`**\n2. **Pair 2 `(m5, m7)`:** Row `A = 1`, columns `01` & `11`; `B` changes (`0 → 1`), while `A = 1, C = 1` remain constant ⇒ **`AC`**\n3. **Pair 3 `(m6, m7)`:** Row `A = 1`, columns `11` & `10`; `C` changes (`1 → 0`), while `A = 1, B = 1` remain constant ⇒ **`AB`**\n\nAll three pairs are **essential prime implicants** because `m3`, `m5`, and `m6` are each covered uniquely by one pair.\n\n**Step 4 — Final Simplified SOP Expression:**\n`F(A, B, C) = AB + BC + AC`\n\n**Verification & Significance:** Evaluates to `1` whenever **at least two** of `A, B, C` are `1` (the **3-input Majority Function** and exact **Carry-out `Cout`** expression of a Full Adder).",
      "studyGuide": {
        "concept": "On the K-map, m7 (111) sits right in the middle of a T-shape with three neighbors—m3 above, m5 to the left, and m6 to the right. Because K-map groups must be rectangular powers of 2 (never a T-shape of 4), reusing m7 across three overlapping pairs produces the smallest possible SOP formula AB + BC + AC.",
        "memoryTrick": "Σm(3,5,6,7) = 3-way T-shape centered on m7 → 3 overlapping pairs → AB + BC + AC (Full Adder Cout!).",
        "relatedQuestions": [
          "Q: Simplify the same function F(A,B,C) = Σm(3,5,6,7) in minimal POS form — Group 0s at m0, m1, m2, m4 around m0 into 3 pairs ⇒ (A+B)(B+C)(A+C).",
          "Q: What happens if you try to group all four 1s (m3, m5, m6, m7) as a single quad? — Invalid! They form a T-shape, not a 1×4 or 2×2 rectangle.",
          "Q: How many 2-input gates implement AB + BC + AC vs. the canonical SOP? — Only three 2-input AND gates + one 3-input OR gate (instead of four 3-input ANDs + NOT gates)."
        ]
      }
    },
    {
      "id": "dld-6m-8",
      "number": 8,
      "marks": 6,
      "topic": "Adders and Subtractors",
      "question": "Explain the half adder with truth table, Boolean expressions and logic circuit. Explain how a full adder is built using two half adders and one OR gate.",
      "answer": "### 1. Half Adder\n\nA **Half Adder** is a combinational circuit that adds two 1-bit binary numbers (`A` and `B`) and outputs **Sum (`S`)** and **Carry (`C`)**.\n\n| `A` | `B` | Sum (`S = A ⊕ B`) | Carry (`C = A · B`) |\n|---|---|---|---|\n| `0` | `0` | `0` | `0` |\n| `0` | `1` | `1` | `0` |\n| `1` | `0` | `1` | `0` |\n| `1` | `1` | `0` | `1` |\n\n**Boolean Expressions:** `Sum = A ⊕ B = A'B + AB'` | `Carry = A · B`\n\n**Logic Circuit:**\n```text\nA ──┬────────►[ XOR ]──► Sum = A ⊕ B\n    │  B ──┬─►[     ]\n    │      │\n    │      └─►[ AND ]──► Carry = A · B\n    └────────►[     ]\n```\n*Limitation:* A half adder cannot accept a carry-in from a less significant bit position.\n\n---\n\n### 2. Full Adder Using Two Half Adders and One OR Gate\n\nA **Full Adder** adds three bits (`A, B, Cin`) and generates `Sum` and `Cout` by cascading two half adders with an OR gate:\n- **Half Adder 1 (`HA 1`):** Adds `A` and `B` ⇒ `S1 = A ⊕ B`, `C1 = A · B`\n- **Half Adder 2 (`HA 2`):** Adds `S1` and `Cin` ⇒ `Sum = S1 ⊕ Cin = A ⊕ B ⊕ Cin`, `C2 = Cin · (A ⊕ B)`\n- **OR Gate:** Combines partial carries ⇒ `Cout = C1 + C2 = AB + Cin(A ⊕ B)`\n\n```text\nA ──►[ HA 1 ]── C1 = A·B ──────────────────────►[ OR ]──► Cout = C1 + C2\nB ──►[      ]── S1 = A⊕B ──►[ HA 2 ]── C2 ─────►[    ]\n                            [      ]── Sum ──────────────► Sum = A⊕B⊕Cin\n                   Cin ────►[      ]\n```\n\n**Algebraic Verification of `Cout`:**\n`Cout = AB + Cin(A'B + AB') = AB + A'BCin + AB'Cin = B(A + A'Cin) + AB'Cin = AB + BCin + ACin`.\n\n**Applications:** Building multi-bit ripple-carry adders, ALUs, and binary incrementers.",
      "studyGuide": {
        "concept": "Adding three bits (A + B + Cin) can be broken into two simple 2-bit additions just like adding three numbers in your head: first add A + B (HA1) to get a partial sum S1 and carry C1, then add S1 + Cin (HA2) to get the final Sum and a second carry C2. Because C1 and C2 can never both be 1 at the same time (if A=B=1 then S1=0 so C2=0), a single OR gate safely merges them into Cout.",
        "memoryTrick": "HA = 1 XOR + 1 AND; FA = HA1(A,B) → HA2(S1, Cin) + OR(C1, C2).",
        "relatedQuestions": [
          "Q: Can C1 and C2 ever be 1 simultaneously in a 2-HA Full Adder? — No; C1 = 1 requires A=B=1, which forces S1 = A ⊕ B = 0, making C2 = S1·Cin = 0.",
          "Q: How is a Full Subtractor built from two Half Subtractors? — Exactly the same topology: HS1(A,B) → HS2(D1, Bin) + OR(B1, B2) = Bout.",
          "Q: What is the main drawback of cascading Full Adders into a Ripple-Carry Adder? — Carry propagation delay grows linearly with bit width (O(n)), solved by Carry Look-Ahead Adders."
        ]
      }
    },
    {
      "id": "dld-6m-9",
      "number": 9,
      "marks": 6,
      "topic": "DLD Core",
      "question": "Explain the 4:1 MUX with truth table, Boolean expression and working. How can it be built using 2:1 MUXes?",
      "answer": "### 1. 4:1 Multiplexer (MUX)\n\nA **4:1 Multiplexer** is a combinational data selector having **`4` data inputs** (`I0, I1, I2, I3`), **`2` select lines** (`S1, S0`, since `2² = 4`), and **`1` output** (`Y`).\n\n```text\nI0 ──┐\nI1 ──┤  4:1  │\nI2 ──┤  MUX  ├──► Y\nI3 ──┘       │\n       ▲   ▲\n       S1  S0\n```\n\n**Truth Table:**\n\n| `S1` | `S0` | Selected Output `Y` |\n|---|---|---|\n| `0` | `0` | `I0` |\n| `0` | `1` | `I1` |\n| `1` | `0` | `I2` |\n| `1` | `1` | `I3` |\n\n**Boolean Expression:**\n`Y = S1'S0'·I0 + S1'S0·I1 + S1S0'·I2 + S1S0·I3`\n\n**Working:** Two NOT gates generate `S1'` and `S0'`, feeding four 3-input AND gates (one per data line). For any binary code on `S1S0`, exactly **one** AND gate is enabled and passes its corresponding `Ii` through the 4-input OR gate to `Y`, while the other three AND gates output `0`.\n\n---\n\n### 2. Implementing a 4:1 MUX Using Three 2:1 MUXes\n\nTotal 2:1 MUXes required = `(4 − 1) / (2 − 1) = 3`, arranged in a two-stage tree:\n```text\nI0 ──►[ 2:1  ]\nI1 ──►[ MUX1 ]── M1 ──┐\n        ▲ S0          ├──►[ 2:1  ]──► Y\nI2 ──►[ 2:1  ]        │   [ MUX3 ]\nI3 ──►[ MUX2 ]── M2 ──┘     ▲\n        ▲ S0                S1\n```\n\n- **Stage 1 (controlled by LSB `S0`):** `MUX1` outputs `M1 = S0'I0 + S0I1`; `MUX2` outputs `M2 = S0'I2 + S0I3`.\n- **Stage 2 (controlled by MSB `S1`):** `MUX3` selects `Y = S1'M1 + S1M2 = S1'S0'I0 + S1'S0I1 + S1S0'I2 + S1S0I3`.\n- *Check (`S1S0 = 10`):* `S0 = 0` gives `M1 = I0, M2 = I2`; `S1 = 1` selects `Y = M2 = I2`.\n\n**Applications:** Bus sharing, parallel-to-serial conversion, and implementing arbitrary Boolean functions without extra gates.",
      "studyGuide": {
        "concept": "A 4:1 MUX is a 4-way digital selector switch controlled by a 2-bit address S1S0. When built from smaller 2:1 MUXes, it works like a 4-team knockout tournament: Stage 1 (driven by LSB S0) runs two semifinals (I0 vs I1, and I2 vs I3), and Stage 2 (driven by MSB S1) runs the final match to crown the winning input Y.",
        "memoryTrick": "2:1 MUXes needed for N:1 MUX = N − 1 (4:1 → 3); connect LSB (S0) to Stage 1 and MSB (S1) to the final Stage 2.",
        "relatedQuestions": [
          "Q: How many 4:1 MUXes are needed to build a 16:1 MUX? — 4 in Stage 1 + 1 in Stage 2 = 5 (formula: (16−1)/(4−1) = 5).",
          "Q: How can a 4:1 MUX implement a 3-variable function F(A,B,C)? — Tie A, B to S1, S0 and set each data input I0–I3 to 0, 1, C, or C'.",
          "Q: What happens if you swap S0 and S1 in the 2:1 MUX tree? — The input ordering swaps I1 and I2 unless data lines are rewired as (I0, I2) and (I1, I3)."
        ]
      }
    },
    {
      "id": "dld-6m-10",
      "number": 10,
      "marks": 6,
      "topic": "Encoders and Decoders",
      "question": "Explain the 4-to-2 encoder with truth table, Boolean expressions and logic circuit. Then explain the 2-to-4 decoder with truth table and Boolean expressions.",
      "answer": "### 1. 4-to-2 Binary Encoder\n\nA **4-to-2 Encoder** converts `4` input lines (`D0, D1, D2, D3`, assuming exactly one input is HIGH at a time) into a `2`-bit binary output code (`Y1, Y0`).\n\n| Active Input (`= 1`) | `D3` | `D2` | `D1` | `D0` | `Y1` | `Y0` |\n|---|---|---|---|---|---|---|\n| `D0` | `0` | `0` | `0` | `1` | `0` | `0` |\n| `D1` | `0` | `0` | `1` | `0` | `0` | `1` |\n| `D2` | `0` | `1` | `0` | `0` | `1` | `0` |\n| `D3` | `1` | `0` | `0` | `0` | `1` | `1` |\n\n**Boolean Expressions:** `Y1 = D2 + D3` | `Y0 = D1 + D3` *(Note: `D0` needs no gate connection since `Y1Y0 = 00` when `D1=D2=D3=0`.)*\n\n**Logic Circuit:**\n```text\nD2 ────────►[ OR 1 ]──► Y1 = D2 + D3\nD3 ──┬─────►[      ]\n     │\n     └─────►[ OR 2 ]──► Y0 = D1 + D3\nD1 ────────►[      ]\n```\n\n---\n\n### 2. 2-to-4 Binary Decoder\n\nA **2-to-4 Decoder** performs the inverse operation: it takes a `2`-bit binary input (`A1, A0`) and activates exactly one of `4` output lines (`Y0–Y3`).\n\n| `A1` | `A0` | `Y0` | `Y1` | `Y2` | `Y3` |\n|---|---|---|---|---|---|\n| `0` | `0` | **`1`** | `0` | `0` | `0` |\n| `0` | `1` | `0` | **`1`** | `0` | `0` |\n| `1` | `0` | `0` | `0` | **`1`** | `0` |\n| `1` | `1` | `0` | `0` | `0` | **`1`** |\n\n**Boolean Expressions (Minterms):**\n`Y0 = A1'·A0'`, `Y1 = A1'·A0`, `Y2 = A1·A0'`, `Y3 = A1·A0`\n\n**Logic Circuit (`2` NOT + `4` AND gates):**\n```text\nA1 ──►[NOT]──► A1'         A0 ──►[NOT]──► A0'\nA1', A0' ──►[ AND 0 ]──► Y0 = A1'·A0'\nA1', A0  ──►[ AND 1 ]──► Y1 = A1'·A0\nA1 , A0' ──►[ AND 2 ]──► Y2 = A1·A0'\nA1 , A0  ──►[ AND 3 ]──► Y3 = A1·A0\n```\n**Applications:** Encoders handle keypad/interrupt lines; decoders perform RAM address selection and minterm-based logic synthesis.",
      "studyGuide": {
        "concept": "An encoder looks at which single button was pressed (D0–D3) and uses OR gates to output its binary ID (Y1 lights up for 2 or 3; Y0 lights up for 1 or 3). A decoder flips this completely: it takes the 2-bit ID and uses four AND gates—one for each of the four minterms—so strictly one output wire fires HIGH.",
        "memoryTrick": "Encoder: Y1 = D2+D3 (MSB=1 indices), Y0 = D1+D3 (odd indices); Decoder: Yk = minterm mk of inputs.",
        "relatedQuestions": [
          "Q: What are the two limitations of a basic 4-to-2 encoder? — (1) All inputs 0 produces 00, indistinguishable from D0 = 1 (needs a Valid output); (2) multiple simultaneous HIGH inputs give invalid codes (needs a Priority Encoder).",
          "Q: How can a 2-to-4 decoder with Enable (E) act as a 1:4 DEMUX? — Feed the serial data signal into Enable (E) and select lines into A1, A0.",
          "Q: Write Boolean expressions for an 8-to-3 binary encoder — Y2 = D4+D5+D6+D7, Y1 = D2+D3+D6+D7, Y0 = D1+D3+D5+D7."
        ]
      }
    },
    {
      "id": "dld-6m-11",
      "number": 11,
      "marks": 6,
      "topic": "DLD Core",
      "question": "Explain SR, JK, D and T flip-flops with characteristic tables and characteristic equations.",
      "answer": "Flip-flops are **clocked, edge-triggered 1-bit memory elements** whose next state `Q(next)` (written `Q⁺`) updates on the active clock edge according to their control inputs and present state `Q`.\n\n### 1. SR Flip-Flop (`Set–Reset`)\nSets output to `1` (`S=1, R=0`) or resets to `0` (`S=0, R=1`); `S = R = 1` is forbidden.\n- **Characteristic Equation:** `Q⁺ = S + R'·Q` *(subject to `S·R = 0`)*\n\n| `S` | `R` | `Q⁺` | Operation |\n|---|---|---|---|\n| `0` | `0` | `Q` | Hold (No change) |\n| `0` | `1` | `0` | Reset |\n| `1` | `0` | `1` | Set |\n| `1` | `1` | `Invalid` | Forbidden / Indeterminate |\n\n### 2. JK Flip-Flop (Universal Flip-Flop)\nEliminates the SR invalid state by using feedback so `J = K = 1` **toggles** the output.\n- **Characteristic Equation:** `Q⁺ = J·Q' + K'·Q`\n\n| `J` | `K` | `Q⁺` | Operation |\n|---|---|---|---|\n| `0` | `0` | `Q` | Hold |\n| `0` | `1` | `0` | Reset |\n| `1` | `0` | `1` | Set |\n| `1` | `1` | `Q'` | **Toggle** |\n\n### 3. D Flip-Flop (`Data / Delay`)\nBuilt by tying `S = D` and `R = D'` (or `J = D, K = D'`), eliminating invalid states; stores input `D` directly.\n- **Characteristic Equation:** `Q⁺ = D`\n\n| `D` | `Q⁺` | Operation |\n|---|---|---|\n| `0` | `0` | Store / Reset `0` |\n| `1` | `1` | Store / Set `1` |\n\n### 4. T Flip-Flop (`Toggle`)\nBuilt by tying `J = K = T`; holds when `T = 0` and complements when `T = 1` (ideal for binary counters).\n- **Characteristic Equation:** `Q⁺ = T ⊕ Q = T·Q' + T'·Q`\n\n| `T` | `Q⁺` | Operation |\n|---|---|---|\n| `0` | `Q` | Hold |\n| `1` | `Q'` | Toggle |\n\n*Note:* In level-triggered JK flip-flops, `J = K = 1` causes the **race-around condition** (repeated toggling within one pulse), solved by **edge-triggering** or **Master–Slave** construction.",
      "studyGuide": {
        "concept": "All four flip-flops form a single family tree starting from SR. SR has one flaw—asking it to Set and Reset simultaneously (1,1) breaks it. JK upgrades SR by feeding Q and Q' back into the inputs so (1,1) cleanly toggles instead; from JK, tying K = J' creates the D flip-flop (data register), and tying K = J creates the T flip-flop (counter toggle).",
        "memoryTrick": "4 Characteristic Equations: SR = S + R'Q (SR=0) | JK = JQ' + K'Q | D = D | T = T ⊕ Q.",
        "relatedQuestions": [
          "Q: What is the race-around condition in a JK flip-flop and how is it eliminated? — When J=K=1 and clock pulse width > propagation delay, Q toggles multiple times; fixed by edge-triggering or Master–Slave JK FF.",
          "Q: Derive the D and T characteristic equations from JK's Q⁺ = JQ' + K'Q — Put J=D, K=D' ⇒ DQ'+DQ = D; put J=K=T ⇒ TQ'+T'Q = T ⊕ Q.",
          "Q: Which flip-flop is preferred for shift registers vs. ripple counters? — D flip-flop for shift registers/buffers; JK or T flip-flop for binary counters."
        ]
      }
    },
    {
      "id": "dld-6m-12",
      "number": 12,
      "marks": 6,
      "topic": "Counters and Shift Registers",
      "question": "Explain the SISO, SIPO, PISO and PIPO shift registers with block diagrams. Explain the operations of a universal shift register.",
      "answer": "A **shift register** cascades `n` clocked **D flip-flops** sharing a common clock to store and shift `n` binary bits.\n\n### 1. Four Basic Shift Registers (4-Bit)\n\n1. **SISO (Serial-In Serial-Out):** Shifts 1 bit/clock in and out (`n` clocks for first bit, `2n−1` for all); used for time delay.\n```text\nSI ─►[FF3]─►[FF2]─►[FF1]─►[FF0]─► SO\n```\n2. **SIPO (Serial-In Parallel-Out):** Enters serially over `n` clocks; all bits read simultaneously (serial-to-parallel conversion).\n```text\nSI ─►[FF3]─►[FF2]─►[FF1]─►[FF0]\n       ▼Q3    ▼Q2    ▼Q1    ▼Q0\n```\n3. **PISO (Parallel-In Serial-Out):** Loads all bits simultaneously on `LOAD`, then shifts out 1 bit/clock (parallel-to-serial conversion).\n```text\n       D3     D2     D1     D0\n       ▼      ▼      ▼      ▼\n     [FF3]─►[FF2]─►[FF1]─►[FF0]─► SO\n```\n4. **PIPO (Parallel-In Parallel-Out):** Loads and outputs all bits simultaneously in 1 clock cycle (storage buffer).\n```text\n       D3     D2     D1     D0\n       ▼      ▼      ▼      ▼\n     [FF3]  [FF2]  [FF1]  [FF0]\n       ▼Q3    ▼Q2    ▼Q1    ▼Q0\n```\n\n---\n\n### 2. Universal Shift Register (e.g., IC `74194`)\n\nPairs `4` D flip-flops with `4` **4:1 MUXes** controlled by mode-select lines `(S1, S0)`:\n\n| `S1` | `S0` | Operation |\n|---|---|---|\n| `0` | `0` | **Hold** (retains present data) |\n| `0` | `1` | **Shift Right** (toward LSB via right serial input) |\n| `1` | `0` | **Shift Left** (toward MSB via left serial input) |\n| `1` | `1` | **Parallel Load** (loads `D3–D0` in 1 clock) |",
      "studyGuide": {
        "concept": "Think of a shift register as a conveyor belt of 1-bit D flip-flop buckets synchronized by one clock. The four basic types simply choose whether you load items onto the belt one-by-one (Serial) or all at once (Parallel), and whether you unload them one-by-one or all at once. Putting a 4:1 MUX in front of every bucket turns it into a Universal Shift Register that can freeze, move left, move right, or parallel-load on demand.",
        "memoryTrick": "USR Mode Table (S1 S0): 00 = Hold, 01 = Shift Right, 10 = Shift Left, 11 = Parallel Load.",
        "relatedQuestions": [
          "Q: How many clock pulses are needed to load a 4-bit word into SIPO vs. PIPO? — SIPO takes 4 clock pulses; PIPO takes only 1 clock pulse.",
          "Q: What is the difference between a Ring Counter and a Johnson (twisted-ring) Counter? — An n-bit Ring Counter feeds Qn back to D0 (MOD-n), while a Johnson Counter feeds Qn' back to D0 (MOD-2n).",
          "Q: What arithmetic operation does shifting a binary number left or right by 1 bit perform? — Shift left multiplies by 2; shift right divides by 2 (integer division)."
        ]
      }
    },
    {
      "id": "dld-6m-13",
      "number": 13,
      "marks": 6,
      "topic": "Counters and Shift Registers",
      "question": "Explain up, down and up/down counters with 3-bit count sequences. Find the number of flip-flops needed for MOD-5, MOD-12 and MOD-32 counters, and the output frequency of a 4-bit counter driven by a 32 kHz clock.",
      "answer": "### 1. Up, Down, and Up/Down Counters (3-Bit Sequences)\n\nA **counter** is a sequential circuit of flip-flops that steps through a predefined sequence of binary states on each clock pulse. A 3-bit counter has `2³ = 8` states (`0` to `7`):\n\n1. **3-Bit Up Counter:** Increments by `+1` on every clock pulse and wraps after `7`:\n   `000 → 001 → 010 → 011 → 100 → 101 → 110 → 111 → 000` *(0 → 1 → ... → 7 → 0)*\n2. **3-Bit Down Counter:** Decrements by `−1` on every clock pulse and wraps after `0`:\n   `111 → 110 → 101 → 100 → 011 → 010 → 001 → 000 → 111` *(7 → 6 → ... → 0 → 7)*\n3. **3-Bit Up/Down (Bidirectional) Counter:** Includes a mode control input `M` (e.g., `M = 0` counts **Up**, `M = 1` counts **Down**) using combinational steering logic between flip-flops to switch between `Q` and `Q'` clocking/gating.\n\n---\n\n### 2. Minimum Flip-Flops Needed (`2ⁿ ≥ MOD`)\n\n| Counter | Condition (`2ⁿ ≥ MOD`) | Flip-Flops (`n`) | Unused States (`2ⁿ − MOD`) |\n|---|---|---|---|\n| **MOD-5** | `2² = 4 < 5 ≤ 8 = 2³` | **`3`** | `8 − 5 = 3` |\n| **MOD-12** | `2³ = 8 < 12 ≤ 16 = 2⁴` | **`4`** | `16 − 12 = 4` |\n| **MOD-32** | `2⁵ = 32 ≥ 32` | **`5`** | `32 − 32 = 0` |\n\n---\n\n### 3. Output Frequency of a 4-Bit Counter (`f_clk = 32 kHz`)\n\nAn `n`-bit binary counter divides the input clock frequency by its modulus `2ⁿ`:\n- **Division factor (4-bit counter):** `MOD = 2⁴ = 16`\n- **Output frequency at MSB (`Q3`):**\n  `f_out = f_clk / 2⁴ = 32 kHz / 16 = 2 kHz`\n*(Per-stage frequencies: `Q0 = 16 kHz`, `Q1 = 8 kHz`, `Q2 = 4 kHz`, `Q3 = 2 kHz`.)*",
      "studyGuide": {
        "concept": "Every stage of a binary counter toggles at half the rate of the previous stage, so an n-bit counter naturally acts as a divide-by-2ⁿ frequency divider as well as a binary odometer. Counting Up simply triggers the next bit when the previous bit falls (1→0), whereas counting Down triggers it when the previous bit rises (0→1); an Up/Down counter uses a mode bit M to toggle between those two paths.",
        "memoryTrick": "Two formulas run every counter numerical: (1) FFs: smallest n with 2ⁿ ≥ MOD; (2) Frequency: f_out = f_clk / MOD.",
        "relatedQuestions": [
          "Q: Differentiate between asynchronous (ripple) and synchronous counters — Ripple counters clock each FF from the previous output (simple, cumulative delay); synchronous counters share a common clock (faster, extra gating).",
          "Q: How is a MOD-10 ripple counter built from a 4-bit counter? — Feed Q3 and Q1 (binary 1010 = 10) into a 2-input NAND gate wired to the active-LOW asynchronous CLEAR inputs of all 4 FFs.",
          "Q: If a MOD-6 and a MOD-10 counter are cascaded, what is the overall modulus? — Overall MOD = 6 × 10 = MOD-60 (used in digital clocks for seconds/minutes)."
        ]
      }
    },
    {
      "id": "dld-6m-14",
      "number": 14,
      "marks": 6,
      "topic": "State Diagrams and State Tables",
      "question": "Draw the state diagram for the state table below. Starting in state A, find the sequence of states and outputs for the input sequence 1, 1, 0, 1.\n\n| Present State | Input | Next State | Output |\n|---|---|---|---|\n| A | 0 | A | 0 |\n| A | 1 | B | 1 |\n| B | 0 | A | 0 |\n| B | 1 | B | 1 |",
      "answer": "### 1. Analysis of the Given State Table\n\nBecause the output depends on the transition input (`0 → output 0`, `1 → output 1`), this is a **2-state Mealy machine** with states `A` and `B`:\n- From **`A`**: on input `0` → stays in `A` with output `0` (`0/0`); on input `1` → moves to `B` with output `1` (`1/1`).\n- From **`B`**: on input `0` → moves to `A` with output `0` (`0/0`); on input `1` → stays in `B` with output `1` (`1/1`).\n\n---\n\n### 2. State Diagram\n\n```text\n    0/0                      1/1\n  ┌─────┐                  ┌─────┐\n  │     ▼       1/1        ▼     │\n  └── ( A ) ──────────► ( B ) ───┘\n        ▲                 │\n        └─────────────────┘\n                0/0\n```\n*(Transition arrow notation: `Input / Output`; circles represent states `A` and `B`.)*\n\n---\n\n### 3. Step-by-Step Trace for Input Sequence `1, 1, 0, 1` (Initial State = `A`)\n\n| Clock Step | Present State | Input (`X`) | Transition Rule | Next State | Output (`Z`) |\n|---|---|---|---|---|---|\n| `1` | `A` | `1` | `A —(1/1)→ B` | **`B`** | **`1`** |\n| `2` | `B` | `1` | `B —(1/1)→ B` | **`B`** | **`1`** |\n| `3` | `B` | `0` | `B —(0/0)→ A` | **`A`** | **`0`** |\n| `4` | `A` | `1` | `A —(1/1)→ B` | **`B`** | **`1`** |\n\n**Final Results:**\n- **Sequence of States (including initial state):** `A → B → B → A → B`\n- **Output Sequence:** `1, 1, 0, 1`\n\n*(Observation: This FSM stores the most recent input bit as its state—`A` for `0`, `B` for `1`—while echoing the current input to the output.)*",
      "studyGuide": {
        "concept": "Tracing an FSM is just following a board-game map one step at a time: place your token on the starting circle (A), read the next input bit, follow the matching arrow to record the output, and move your token to the arrow's destination circle before reading the next input. Always verify that every state circle has exactly two outgoing arrows for a 1-bit input (one for 0 and one for 1).",
        "memoryTrick": "Trace rule: Next State of step k becomes Present State of step k+1; a 4-bit input always yields 5 states (including start) and 4 outputs.",
        "relatedQuestions": [
          "Q: How many outgoing arrows must each state have in a deterministic FSM with 2 binary inputs? — 2² = 4 outgoing transitions (for 00, 01, 10, 11).",
          "Q: In this state table, could states A and B be merged by state minimization? — Yes! Both A and B produce identical outputs (0 on 0, 1 on 1) and identical next states, so A and B are equivalent.",
          "Q: What changes when tracing a Moore machine instead of a Mealy machine? — In Moore, an initial output is produced immediately in the starting state before any input arrives."
        ]
      }
    },
    {
      "id": "dld-6m-15",
      "number": 15,
      "marks": 6,
      "topic": "Finite State Machines and Revision",
      "question": "Explain the Moore and Mealy models of a finite state machine with output formulas and a comparison table.",
      "answer": "A **Finite State Machine (FSM)** is a synchronous sequential circuit modeled in two canonical forms—**Moore** and **Mealy**.\n\n### 1. Moore Machine\nOutput depends **only on Present State**:\n- **Next State:** `S(t+1) = f(S(t), X(t))` | **Output:** `Y(t) = g(S(t))`\n- Output changes synchronously only after a clock-driven state transition.\n```text\nX ─►[ Next-State Logic ]─►[ FFs (State) ]─►[ Output Logic ]─► Y\n             ▲                   │\n             └─── Present State ─┘\n```\n\n### 2. Mealy Machine\nOutput depends on **Present State AND Present Input**:\n- **Next State:** `S(t+1) = f(S(t), X(t))` | **Output:** `Y(t) = g(S(t), X(t))`\n- Output responds immediately to input changes before the next clock edge.\n```text\nX ─┬─►[ Next-State Logic ]─►[ FFs (State) ]─┬─►[ Output Logic ]─► Y\n   │           ▲                   │        │\n   │           └── Present State ──┘        │\n   └────────────────────────────────────────┘\n```\n\n### 3. Comparison Table\n\n| Feature | Moore Model | Mealy Model |\n|---|---|---|\n| **Output Formula** | `Y = g(Present State)` | `Y = g(Present State, Input)` |\n| **Diagram Output** | Inside state circles (`State/Y`) | On transition arrows (`X/Y`) |\n| **Response Time** | Next clock cycle | Immediate (faster) |\n| **State Count** | Usually more states | Usually fewer states |\n| **Glitch Immunity** | Glitch-free outputs | Sensitive to input glitches |\n| **Typical Uses** | Traffic lights, safe controllers | Sequence detectors, parsers |",
      "studyGuide": {
        "concept": "Both Moore and Mealy machines share the exact same Next-State logic and Flip-Flop memory; the ONLY structural difference is a single bypass wire carrying the input directly into the Output Logic block in a Mealy machine. That bypass wire makes Mealy react 1 cycle sooner with fewer states, while omitting it makes Moore completely immune to mid-cycle input glitches.",
        "memoryTrick": "Mealy has the extra bypass wire (Inputs → Output Logic) → Faster + Fewer states, but glitch-prone; Moore = Memory-only output → Glitch-free.",
        "relatedQuestions": [
          "Q: Design a sequence detector for '101' (overlapping) — how many states in Mealy vs. Moore? — Mealy needs 3 states (S0, S1, S2); Moore needs 4 states (S0, S1, S2, S3).",
          "Q: Why is a binary counter always a Moore machine? — Its output is literally the flip-flop state Q itself, independent of any external data input.",
          "Q: How can glitches in a Mealy machine's output be prevented? — Synchronize inputs with an input flip-flop or register the Mealy output (which effectively converts timing to Moore)."
        ]
      }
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
              "topic": "Number Systems and Conversions",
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
              "explanation": "Hexadecimal is a base-16 (radix-16) positional system using 16 symbols: 0–9 and A–F.",
              "memoryTip": "Hexa (6) + Deca (10) = Base 16; 1 hex digit = 4 binary bits."
            },
            {
              "id": "dld-sp-1-q1-2",
              "number": 2,
              "topic": "Number Systems and Conversions",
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
              "explanation": "A base-r system uses only digits 0 to r − 1; octal (r = 8) allows digits 0–7, so 8 is invalid.",
              "memoryTip": "Largest valid digit in base r is always r − 1 (binary→1, octal→7, decimal→9, hex→F/15)."
            },
            {
              "id": "dld-sp-1-q1-3",
              "number": 3,
              "topic": "Binary Arithmetic and Complements",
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
              "explanation": "Invert 0011 to obtain 1's complement 1100, then add 1: 1100 + 1 = 1101.",
              "memoryTip": "Right-to-left shortcut: keep up to first '1' (1), flip the rest (001 → 110) ⇒ 1101."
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
              "explanation": "By the Null (Dominance) law of Boolean algebra, ORing any variable with 1 always yields 1: A + 1 = 1.",
              "memoryTip": "1 dominates OR (A + 1 = 1); 0 dominates AND (A · 0 = 0)."
            },
            {
              "id": "dld-sp-1-q1-5",
              "number": 5,
              "topic": "Logic Gates and Universal Gates",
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
              "explanation": "A 2-input XOR gate outputs 1 only when its inputs differ (0,1 or 1,0) and 0 when they are equal.",
              "memoryTip": "XOR = 'Different → 1' (inequality detector); XNOR = 'Same → 1' (equality detector)."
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
              "explanation": "Minterms m1(001), m3(011), m5(101), m7(111) form a 4-cell K-map quad where only C = 1 stays constant, simplifying to C.",
              "memoryTip": "Odd minterms (1, 3, 5, 7) always mean LSB = 1 ⇒ C; even minterms (0, 2, 4, 6) ⇒ C'."
            },
            {
              "id": "dld-sp-1-q1-7",
              "number": 7,
              "topic": "Multiplexers and Demultiplexers",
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
              "explanation": "An N:1 MUX needs n = log₂(N) select lines; for 8:1 MUX, 2ⁿ = 8 ⇒ n = 3 select lines.",
              "memoryTip": "Select lines = log₂(inputs): 2:1→1, 4:1→2, 8:1→3, 16:1→4."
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
              "explanation": "Two half adders compute A ⊕ B ⊕ Cin and two partial carries C1 = AB and C2 = Cin(A ⊕ B), which 1 OR gate combines into Cout.",
              "memoryTip": "Full Adder = 2 Half Adders + 1 OR gate (never an AND gate at the end!)."
            },
            {
              "id": "dld-sp-1-q1-9",
              "number": 9,
              "topic": "Encoders and Decoders",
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
              "explanation": "In a 3-to-8 decoder, input A2A1A0 = 101₂ = 5₁₀ activates output line Y5.",
              "memoryTip": "Convert the decoder input straight to decimal k → output Yk goes active."
            },
            {
              "id": "dld-sp-1-q1-10",
              "number": 10,
              "topic": "Latches and Flip-Flops",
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
              "explanation": "Substituting J = K = 1 into Q(next) = JQ' + K'Q gives Q(next) = Q', so the JK flip-flop toggles its output.",
              "memoryTip": "JK (1,1) = Toggle (fixes SR's forbidden 1,1 condition)."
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
              "explanation": "A decade counter cycles through 10 states (0000 to 1001, decimal 0–9), which is a MOD-10 counter.",
              "memoryTip": "Decade = 10 ⇒ MOD-10 counter (requires 4 flip-flops since 2³ < 10 ≤ 2⁴)."
            },
            {
              "id": "dld-sp-1-q1-12",
              "number": 12,
              "topic": "State Diagrams and Finite State Machines",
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
              "explanation": "In a Mealy FSM, output depends on both present state and input, so outputs are labeled on transition arrows as 'Input / Output'.",
              "memoryTip": "Mealy = Output on transitions (arrows); Moore = Output inside state circles."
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
              "answer": "Signals in electronic systems are classified into **analog** (continuous) and **digital** (discrete) forms:\n\n| Feature | Analog Signal | Digital Signal |\n|---|---|---|\n| **Nature** | Continuous in both time and amplitude | Discrete in time and amplitude (fixed levels) |\n| **Possible Values** | Infinite values within a range | Finite values (typically binary `0` and `1`) |\n| **Noise Immunity** | Low; noise directly distorts the waveform | High; small noise is rejected by logic thresholds |\n| **Storage & Processing** | Hard to store accurately without degradation | Easy to store, compress, encrypt, and copy exactly |\n| **Examples** | Human voice (sound wave), temperature, AC voltage | Computer binary data, clock pulses, ON/OFF switch |",
              "isOrOption": false,
              "studyGuide": {
                "concept": "An analog signal behaves like a smooth ramp where every intermediate height is valid, so even tiny electrical interference permanently alters the value. A digital signal behaves like a staircase with only two valid steps (LOW = 0, HIGH = 1), allowing circuits to snap noisy voltages back to clean 0s and 1s. That noise regeneration is why modern computing and communication are overwhelmingly digital.",
                "memoryTrick": "Analog = All values (continuous wave); Digital = Discrete digits (0 and 1 only).",
                "relatedQuestions": [
                  "Q: What are the advantages of digital systems over analog systems? — High noise immunity, easy storage, programmability, error detection/correction, and compact IC fabrication.",
                  "Q: How are analog signals converted for digital processing? — Using an ADC (Analog-to-Digital Converter) via sampling, quantization, and binary encoding.",
                  "Q: Which signal is a continuous-time sine wave vs. a square clock pulse? — Sine wave is analog; ideal two-level clock pulse is digital."
                ]
              }
            },
            {
              "id": "dld-sp-1-Q.2-b",
              "label": "Q.2 (b)",
              "marks": 3,
              "question": "Convert (72)₁₀ to binary.",
              "answer": "To convert **decimal `(72)₁₀`** to **binary (base-2)**, repeatedly divide by `2` and record each remainder until the quotient reaches `0`:\n\n| Division Step | Quotient | Remainder |\n|---|---|---|\n| `72 ÷ 2` | `36` | **`0`** (LSB) |\n| `36 ÷ 2` | `18` | **`0`** |\n| `18 ÷ 2` | `9` | **`0`** |\n| `9 ÷ 2` | `4` | **`1`** |\n| `4 ÷ 2` | `2` | **`0`** |\n| `2 ÷ 2` | `1` | **`0`** |\n| `1 ÷ 2` | `0` | **`1`** (MSB) |\n\nReading remainders from **bottom (MSB) to top (LSB)**: `(1001000)₂`\n\n**Verification:** `1×2⁶ + 1×2³ = 64 + 8 = 72₁₀`\n**Final Answer:** `(72)₁₀ = (1001000)₂`",
              "isOrOption": false,
              "studyGuide": {
                "concept": "Repeatedly dividing a decimal integer by 2 peels off its binary bits from right (2⁰) to left (MSB): an even number leaves remainder 0 and an odd number leaves remainder 1. You can always double-check your result in seconds by writing 72 as a sum of powers of 2: 64 + 8 = 2⁶ + 2³.",
                "memoryTrick": "Divide by 2 repeatedly, read remainders Bottom-to-Top; check with powers of 2 (72 = 64 + 8 = 1001000₂).",
                "relatedQuestions": [
                  "Q: Convert (72)₁₀ to octal and hexadecimal — Group 001 001 000₂ = (110)₈; group 0100 1000₂ = (48)₁₆.",
                  "Q: Convert (72.25)₁₀ to binary — Integer 72 = 1001000₂; fraction 0.25 = 2⁻² = .01₂ ⇒ (1001000.01)₂.",
                  "Q: How many bits are required to represent (72)₁₀ in unsigned binary? — 2⁶ = 64 < 72 < 128 = 2⁷ ⇒ 7 bits."
                ]
              }
            },
            {
              "id": "dld-sp-1-Q.2-c",
              "label": "Q.2 (c)",
              "marks": 6,
              "question": "Perform 10110 − 00111 using 2's complement and verify the result in decimal. Then perform 0010 − 0111 using 4-bit 2's complement and interpret the result.",
              "answer": "### Subtraction Rule Using 2's Complement (`A − B`)\n\nCompute `A + (2's complement of B)` in fixed `n`-bit width:\n- **If Carry-out = `1`:** Discard the carry; the remaining `n`-bit result is **positive** (true binary).\n- **If Carry-out = `0`:** The result is **negative** and in **2's complement form**; take its 2's complement to find the magnitude and attach a `−` sign.\n\n---\n\n### Part 1: `10110 − 00111` (5-Bit 2's Complement)\n\n- Minuend `A = 10110₂` (`22₁₀`), Subtrahend `B = 00111₂` (`7₁₀`)\n- **1's complement of `B` (`00111`):** `11000`\n- **2's complement of `B`:** `11000 + 1 = 11001`\n- **Add `A + (−B)`:**\n```text\n        1 0 1 1 0   (22)\n      + 1 1 0 0 1   (2's comp of 7)\n      -----------\n    (1) 0 1 1 1 1   ← Carry-out = 1 (discard)\n```\n- **Result:** `01111₂ = (15)₁₀`\n- **Decimal Verification:** `22 − 7 = 15`. Exact match.\n\n---\n\n### Part 2: `0010 − 0111` (4-Bit 2's Complement)\n\n- Minuend `A = 0010₂` (`2₁₀`), Subtrahend `B = 0111₂` (`7₁₀`)\n- **1's complement of `B` (`0111`):** `1000`\n- **2's complement of `B`:** `1000 + 1 = 1001`\n- **Add `A + (−B)`:**\n```text\n        0 0 1 0     (+2)\n      + 1 0 0 1     (−7 in 4-bit 2's comp)\n      ---------\n    (0) 1 0 1 1     ← Carry-out = 0 (negative result)\n```\n- **Interpretation:** Since Carry-out is `0` (and MSB = `1`), `1011` is a **negative** number in 2's complement form.\n  - Magnitude = 2's complement of `1011` = `0100 + 1 = 0101₂ = 5₁₀`.\n  - Therefore, `1011₂` represents **`−5₁₀`** (valid within 4-bit signed range `−8` to `+7`, no overflow), matching `2 − 7 = −5`.",
              "isOrOption": false,
              "studyGuide": {
                "concept": "Digital ALUs avoid building a separate subtractor circuit by turning A − B into A + (2ⁿ − B). When A ≥ B, the sum exceeds 2ⁿ so a carry-out of 1 pops out and dropping that 2ⁿ leaves the exact positive answer A − B. When A < B, no carry pops out and the leftover bits already sit in 2's complement negative form, so taking 2's complement once more reveals the negative magnitude.",
                "memoryTrick": "Carry = 1 → Discard & Positive (read directly); Carry = 0 → Negative (take 2's comp again & add '−').",
                "relatedQuestions": [
                  "Q: How is subtraction performed using 1's complement instead? — Add 1's comp of B; if Carry = 1, add end-around carry to LSB; if Carry = 0, result is negative in 1's comp.",
                  "Q: What is the signed 2's complement range for 4 bits vs. 8 bits? — −2ⁿ⁻¹ to +(2ⁿ⁻¹ − 1): 4-bit is −8 to +7; 8-bit is −128 to +127.",
                  "Q: When does signed 2's complement overflow occur? — When adding two numbers of the same sign produces a result with the opposite sign (equivalently, C_in(MSB) ≠ C_out(MSB))."
                ]
              }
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
              "answer": "**NAND** (`(A·B)'`) and **NOR** (`(A + B)'`) are called **universal gates** because any Boolean function or digital circuit can be implemented using **only NAND** or **only NOR** gates:\n\n- **Functional Completeness:** Each gate alone realizes all three basic gates (**NOT, AND, OR**):\n  - *NAND-only:* `NOT` (1 gate), `AND` (2 gates), `OR` (3 gates via `(A'·B')'`).\n  - *NOR-only:* `NOT` (1 gate), `OR` (2 gates), `AND` (3 gates via `(A'+B')'`).\n- **IC Advantage:** Using one uniform gate type (e.g., IC `7400` NAND / `7402` NOR) simplifies manufacturing, cuts cost, and minimizes chip area.",
              "isOrOption": false,
              "studyGuide": {
                "concept": "Every digital circuit—from a 1-bit adder to a CPU—breaks down into NOT, AND, and OR gates. Because both NAND and NOR combine inversion with AND/OR, tying their inputs together gives NOT, and applying De Morgan's law flips AND into OR (or vice versa), letting a single gate family build literally anything.",
                "memoryTrick": "Gate counts to build basic gates — NAND: NOT=1, AND=2, OR=3; NOR: NOT=1, OR=2, AND=3.",
                "relatedQuestions": [
                  "Q: Why are AND and OR gates NOT universal on their own? — Neither can perform logical inversion (NOT), so functions like A' cannot be built.",
                  "Q: How many 2-input NAND gates are needed to build an XOR gate? — Minimum 4 NAND gates (and 5 for XNOR).",
                  "Q: Which two-level implementation maps naturally to SOP vs. POS? — SOP maps directly to NAND–NAND; POS maps directly to NOR–NOR."
                ]
              }
            },
            {
              "id": "dld-sp-1-Q.3-b",
              "label": "Q.3 (b)",
              "marks": 3,
              "question": "State the absorption laws and prove that A + AB = A.",
              "answer": "The **Absorption Laws** of Boolean algebra state that a single literal absorbs any redundant term containing it:\n\n1. **First Absorption Law (SOP form):** `A + A·B = A`\n2. **Second Absorption Law (POS / Dual form):** `A · (A + B) = A`\n\n**Algebraic Proof of `A + AB = A`:**\n- `LHS = A + A·B`\n- `= A·1 + A·B` *(Identity law: `A = A·1`)*\n- `= A·(1 + B)` *(Distributive law)*\n- `= A·1` *(Null / Dominance law: `1 + B = 1`)*\n- `= A = RHS` *(Identity law)*\n\n*(Truth-table check: when `A = 0`, `0 + 0·B = 0`; when `A = 1`, `1 + 1·B = 1`, so `A + AB ≡ A` for all `B`.)*",
              "isOrOption": false,
              "studyGuide": {
                "concept": "If condition A alone already makes an OR expression true, adding the stricter condition 'A AND B' never adds any new true cases—when A is 1 the output is already 1, and when A is 0 both terms are 0. Thus B is completely irrelevant and the entire AB term disappears, saving gates in circuit simplification.",
                "memoryTrick": "Proof chain: Identity (A→A·1) → Factor out A → Dominance (1+B = 1) → Identity (A·1 = A).",
                "relatedQuestions": [
                  "Q: Prove the dual absorption law A(A + B) = A — A(A + B) = A·A + AB = A + AB = A(1 + B) = A.",
                  "Q: Simplify A + A'B using Boolean laws — Apply distributive law (A + A')(A + B) = 1·(A + B) = A + B (partial absorption).",
                  "Q: How does absorption reduce logic hardware? — Eliminates an entire AND gate and OR input without altering the truth table."
                ]
              }
            },
            {
              "id": "dld-sp-1-Q.3-c",
              "label": "Q.3 (c)",
              "marks": 6,
              "question": "Simplify F(A,B,C) = Σm(3,5,6,7) using a K-map.",
              "answer": "### Simplify `F(A, B, C) = Σm(3, 5, 6, 7)` Using a 3-Variable K-Map\n\n**Step 1 — Convert Minterm Indices to 3-Bit Binary `(A B C)`:**\n- `m3 = 011` (`A'BC`)\n- `m5 = 101` (`AB'C`)\n- `m6 = 110` (`ABC'`)\n- `m7 = 111` (`ABC`)\n\n**Step 2 — Plot the 3-Variable K-Map (Gray-Coded Columns `00, 01, 11, 10`):**\n```text\n          BC\n  A \\    00   01   11   10\n  0   |  0 |  0 |  1 |  0 |   ← m3 (011)\n  1   |  0 |  1 |  1 |  1 |   ← m5 (101), m7 (111), m6 (110)\n```\n\n**Step 3 — Form Maximal Power-of-2 Groups:**\nNo valid quad (`4` adjacent `1`s in a rectangle) exists, so we form **three overlapping pairs** (all centered on `m7`), each eliminating `1` variable:\n1. **Pair 1 `(m3, m7)`:** Column `BC = 11`; `A` changes (`0 → 1`), while `B = 1, C = 1` remain constant ⇒ **`BC`**\n2. **Pair 2 `(m5, m7)`:** Row `A = 1`, columns `01` & `11`; `B` changes (`0 → 1`), while `A = 1, C = 1` remain constant ⇒ **`AC`**\n3. **Pair 3 `(m6, m7)`:** Row `A = 1`, columns `11` & `10`; `C` changes (`1 → 0`), while `A = 1, B = 1` remain constant ⇒ **`AB`**\n\nAll three pairs are **essential prime implicants** because `m3`, `m5`, and `m6` are each covered uniquely by one pair.\n\n**Step 4 — Final Simplified SOP Expression:**\n`F(A, B, C) = AB + BC + AC`\n\n**Verification & Significance:** Evaluates to `1` whenever **at least two** of `A, B, C` are `1` (the **3-input Majority Function** and exact **Carry-out `Cout`** expression of a Full Adder).",
              "isOrOption": false,
              "studyGuide": {
                "concept": "On the K-map, m7 (111) sits right in the middle of a T-shape with three neighbors—m3 above, m5 to the left, and m6 to the right. Because K-map groups must be rectangular powers of 2 (never a T-shape of 4), reusing m7 across three overlapping pairs produces the smallest possible SOP formula AB + BC + AC.",
                "memoryTrick": "Σm(3,5,6,7) = 3-way T-shape centered on m7 → 3 overlapping pairs → AB + BC + AC (Full Adder Cout!).",
                "relatedQuestions": [
                  "Q: Simplify the same function F(A,B,C) = Σm(3,5,6,7) in minimal POS form — Group 0s at m0, m1, m2, m4 around m0 into 3 pairs ⇒ (A+B)(B+C)(A+C).",
                  "Q: What happens if you try to group all four 1s (m3, m5, m6, m7) as a single quad? — Invalid! They form a T-shape, not a 1×4 or 2×2 rectangle.",
                  "Q: How many 2-input gates implement AB + BC + AC vs. the canonical SOP? — Only three 2-input AND gates + one 3-input OR gate (instead of four 3-input ANDs + NOT gates)."
                ]
              }
            },
            {
              "id": "dld-sp-1-Q.3-c-or",
              "label": "Q.3 (c) [OR]",
              "marks": 6,
              "question": "Explain the half adder with truth table, Boolean expressions and logic circuit. Explain how a full adder is built using two half adders and one OR gate.",
              "answer": "### 1. Half Adder\n\nA **Half Adder** is a combinational circuit that adds two 1-bit binary numbers (`A` and `B`) and outputs **Sum (`S`)** and **Carry (`C`)**.\n\n| `A` | `B` | Sum (`S = A ⊕ B`) | Carry (`C = A · B`) |\n|---|---|---|---|\n| `0` | `0` | `0` | `0` |\n| `0` | `1` | `1` | `0` |\n| `1` | `0` | `1` | `0` |\n| `1` | `1` | `0` | `1` |\n\n**Boolean Expressions:** `Sum = A ⊕ B = A'B + AB'` | `Carry = A · B`\n\n**Logic Circuit:**\n```text\nA ──┬────────►[ XOR ]──► Sum = A ⊕ B\n    │  B ──┬─►[     ]\n    │      │\n    │      └─►[ AND ]──► Carry = A · B\n    └────────►[     ]\n```\n*Limitation:* A half adder cannot accept a carry-in from a less significant bit position.\n\n---\n\n### 2. Full Adder Using Two Half Adders and One OR Gate\n\nA **Full Adder** adds three bits (`A, B, Cin`) and generates `Sum` and `Cout` by cascading two half adders with an OR gate:\n- **Half Adder 1 (`HA 1`):** Adds `A` and `B` ⇒ `S1 = A ⊕ B`, `C1 = A · B`\n- **Half Adder 2 (`HA 2`):** Adds `S1` and `Cin` ⇒ `Sum = S1 ⊕ Cin = A ⊕ B ⊕ Cin`, `C2 = Cin · (A ⊕ B)`\n- **OR Gate:** Combines partial carries ⇒ `Cout = C1 + C2 = AB + Cin(A ⊕ B)`\n\n```text\nA ──►[ HA 1 ]── C1 = A·B ──────────────────────►[ OR ]──► Cout = C1 + C2\nB ──►[      ]── S1 = A⊕B ──►[ HA 2 ]── C2 ─────►[    ]\n                            [      ]── Sum ──────────────► Sum = A⊕B⊕Cin\n                   Cin ────►[      ]\n```\n\n**Algebraic Verification of `Cout`:**\n`Cout = AB + Cin(A'B + AB') = AB + A'BCin + AB'Cin = B(A + A'Cin) + AB'Cin = AB + BCin + ACin`.\n\n**Applications:** Building multi-bit ripple-carry adders, ALUs, and binary incrementers.",
              "isOrOption": true,
              "studyGuide": {
                "concept": "Adding three bits (A + B + Cin) can be broken into two simple 2-bit additions just like adding three numbers in your head: first add A + B (HA1) to get a partial sum S1 and carry C1, then add S1 + Cin (HA2) to get the final Sum and a second carry C2. Because C1 and C2 can never both be 1 at the same time (if A=B=1 then S1=0 so C2=0), a single OR gate safely merges them into Cout.",
                "memoryTrick": "HA = 1 XOR + 1 AND; FA = HA1(A,B) → HA2(S1, Cin) + OR(C1, C2).",
                "relatedQuestions": [
                  "Q: Can C1 and C2 ever be 1 simultaneously in a 2-HA Full Adder? — No; C1 = 1 requires A=B=1, which forces S1 = A ⊕ B = 0, making C2 = S1·Cin = 0.",
                  "Q: How is a Full Subtractor built from two Half Subtractors? — Exactly the same topology: HS1(A,B) → HS2(D1, Bin) + OR(B1, B2) = Bout.",
                  "Q: What is the main drawback of cascading Full Adders into a Ripple-Carry Adder? — Carry propagation delay grows linearly with bit width (O(n)), solved by Carry Look-Ahead Adders."
                ]
              }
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
              "answer": "**Encoders** and **decoders** are inverse combinational code-conversion circuits:\n\n| Feature | Encoder | Decoder |\n|---|---|---|\n| **Operation** | Converts `2ⁿ` input lines into `n`-bit binary code | Converts `n`-bit binary code into `2ⁿ` output lines |\n| **I/O Ratio** | More inputs, fewer outputs (e.g., `4-to-2`) | Fewer inputs, more outputs (e.g., `2-to-4`) |\n| **Gates Used** | Primarily **OR** gates | **AND** gates with **NOT** gates |\n| **Active Lines** | One active input yields binary code | Binary input activates one output line |\n| **Uses** | Keyboards, priority interrupts | Memory address decoding, display drivers |",
              "isOrOption": false,
              "studyGuide": {
                "concept": "An encoder compresses many individual request lines (like pressing key #6 on a keypad) into a compact binary number (110). A decoder does the exact reverse—it expands a compact binary address (110) back into one specific wire (line Y6) to turn on a single memory chip or display segment.",
                "memoryTrick": "Encoder = Compresses (2ⁿ → n, OR gates); Decoder = Expands (n → 2ⁿ, AND gates).",
                "relatedQuestions": [
                  "Q: What problem does a Priority Encoder solve over a basic encoder? — When two or more inputs are simultaneously 1, a priority encoder outputs the code of the highest-priority active input.",
                  "Q: How can a 3-to-8 decoder implement any 3-variable Boolean function? — Since decoder outputs are minterms m0–m7, simply OR the active minterm outputs of the function.",
                  "Q: How many outputs does a BCD-to-Decimal decoder have? — 10 outputs (Y0 to Y9) for 4-bit BCD inputs 0000–1001."
                ]
              }
            },
            {
              "id": "dld-sp-1-Q.4-b",
              "label": "Q.4 (b)",
              "marks": 3,
              "question": "Write the truth table of a half subtractor.",
              "answer": "A **Half Subtractor** is a combinational circuit that subtracts two 1-bit binary numbers (`A − B`, where `A` is the minuend and `B` is the subtrahend) and produces two outputs: **Difference (`D`)** and **Borrow (`Bout`)**.\n\n| Minuend (`A`) | Subtrahend (`B`) | Difference (`D`) | Borrow (`Bout`) | Operation |\n|---|---|---|---|---|\n| `0` | `0` | `0` | `0` | `0 − 0 = 0` |\n| `0` | `1` | **`1`** | **`1`** | `0 − 1 = 1` (borrow `1`) |\n| `1` | `0` | **`1`** | `0` | `1 − 0 = 1` |\n| `1` | `1` | `0` | `0` | `1 − 1 = 0` |\n\n**Boolean Expressions:**\n- `Difference (D) = A ⊕ B = A'B + AB'`\n- `Borrow (Bout) = A' · B` *(uses `1` XOR, `1` NOT, and `1` AND gate)*",
              "isOrOption": false,
              "studyGuide": {
                "concept": "Subtracting two single bits behaves almost identically to adding them: Difference is 1 whenever A and B disagree (A ⊕ B). The only row that needs a borrow from the next column is 0 − 1 (when A = 0 and B = 1), so Borrow is simply A'·B—literally a Half Adder with a NOT gate placed on input A before the AND gate.",
                "memoryTrick": "Half Subtractor = Half Adder + 1 NOT on A before the AND gate: D = A ⊕ B, Bout = A'·B.",
                "relatedQuestions": [
                  "Q: Write Boolean expressions for a Full Subtractor (A − B − Bin) — D = A ⊕ B ⊕ Bin; Bout = A'B + A'Bin + BBin = A'B + Bin(A ⊕ B)'.",
                  "Q: Why is a Half Subtractor insufficient for multi-bit binary subtraction? — It has no Borrow-in (Bin) input to accept a borrow from the previous less-significant bit.",
                  "Q: Compare Half Adder Carry vs. Half Subtractor Borrow — Carry = A·B (active at 1,1); Borrow = A'·B (active at 0,1)."
                ]
              }
            },
            {
              "id": "dld-sp-1-Q.4-c",
              "label": "Q.4 (c)",
              "marks": 6,
              "question": "Explain the 2:1 MUX with truth table, Boolean expression and logic circuit using basic gates. Explain the 1:2 DEMUX in the same way.",
              "answer": "### 1. 2:1 Multiplexer (MUX)\n\nA **2:1 MUX** (data selector) routes one of **`2` data inputs** (`I0, I1`) to a single output **`Y`** based on **`1` select line** (`S`).\n\n| Select (`S`) | Output (`Y`) | Active Path |\n|---|---|---|\n| `0` | `I0` | `S'·I0` enabled |\n| `1` | `I1` | `S·I1` enabled |\n\n**Boolean Expression:** `Y = S'·I0 + S·I1`\n\n**Logic Circuit (`1` NOT, `2` AND, `1` OR gate):**\n```text\nI0 ──────────────►[ AND 1 ]──┐\nS ──┬──►[NOT]─S'─►[       ]  ├──►[ OR ]──► Y = S'·I0 + S·I1\n    │                        │\n    └────────────►[ AND 2 ]──┘\nI1 ──────────────►[       ]\n```\n**Working:** When `S = 0`, `S' = 1` enables `AND 1` (passing `I0`) while `AND 2` outputs `0`, so `Y = I0`. When `S = 1`, `AND 2` passes `I1` and `AND 1` outputs `0`, so `Y = I1`.\n\n---\n\n### 2. 1:2 Demultiplexer (DEMUX)\n\nA **1:2 DEMUX** (data distributor) performs the reverse operation: it directs **`1` data input** (`D`) to one of **`2` output lines** (`Y0, Y1`) using **`1` select line** (`S`).\n\n| Select (`S`) | `Y0` | `Y1` | Active Output |\n|---|---|---|---|\n| `0` | `D` | `0` | `Y0` receives `D` |\n| `1` | `0` | `D` | `Y1` receives `D` |\n\n**Boolean Expressions:** `Y0 = S'·D` | `Y1 = S·D`\n\n**Logic Circuit (`1` NOT, `2` AND gates):**\n```text\nS ──┬──►[NOT]─S'─►[ AND 1 ]──► Y0 = S'·D\n    │      D ──┬─►[       ]\n    │          │\n    │          └─►[ AND 2 ]──► Y1 = S·D\n    └────────────►[       ]\n```\n**Working:** When `S = 0`, `S' = 1` enables `AND 1` so `Y0 = D` and `Y1 = 0`. When `S = 1`, `AND 2` is enabled so `Y1 = D` and `Y0 = 0`.\n\n**Applications:** Time-division multiplexing (MUX at transmitter, DEMUX at receiver), ALU input selection, and bus routing.",
              "isOrOption": false,
              "studyGuide": {
                "concept": "A MUX and a DEMUX are exact mirror images: a 2:1 MUX funnels two data channels onto one shared wire (many-to-1), while a 1:2 DEMUX splits that shared wire back out to one of two destinations (1-to-many). Notice both use the exact same 1 NOT + 2 AND gate front-end; the MUX simply adds an OR gate at the end to merge the two AND outputs into one line.",
                "memoryTrick": "MUX = Many-to-1 (Selector: 1 NOT + 2 AND + 1 OR); DEMUX = 1-to-Many (Distributor: 1 NOT + 2 AND, no OR!).",
                "relatedQuestions": [
                  "Q: How is a 1:4 DEMUX related to a 2-to-4 decoder with Enable? — They are the exact same circuit: the decoder's Enable pin serves as the DEMUX data input D.",
                  "Q: How many select lines are needed for a 1:8 DEMUX? — log₂(8) = 3 select lines (S2, S1, S0).",
                  "Q: Why are a MUX and DEMUX paired together in communication links? — Multiple signals share a single transmission line via MUX at the sender and get separated cleanly by DEMUX at the receiver."
                ]
              }
            },
            {
              "id": "dld-sp-1-Q.4-c-or",
              "label": "Q.4 (c) [OR]",
              "marks": 6,
              "question": "Explain the SISO, SIPO, PISO and PIPO shift registers with block diagrams. Explain the operations of a universal shift register.",
              "answer": "A **shift register** cascades `n` clocked **D flip-flops** sharing a common clock to store and shift `n` binary bits.\n\n### 1. Four Basic Shift Registers (4-Bit)\n\n1. **SISO (Serial-In Serial-Out):** Shifts 1 bit/clock in and out (`n` clocks for first bit, `2n−1` for all); used for time delay.\n```text\nSI ─►[FF3]─►[FF2]─►[FF1]─►[FF0]─► SO\n```\n2. **SIPO (Serial-In Parallel-Out):** Enters serially over `n` clocks; all bits read simultaneously (serial-to-parallel conversion).\n```text\nSI ─►[FF3]─►[FF2]─►[FF1]─►[FF0]\n       ▼Q3    ▼Q2    ▼Q1    ▼Q0\n```\n3. **PISO (Parallel-In Serial-Out):** Loads all bits simultaneously on `LOAD`, then shifts out 1 bit/clock (parallel-to-serial conversion).\n```text\n       D3     D2     D1     D0\n       ▼      ▼      ▼      ▼\n     [FF3]─►[FF2]─►[FF1]─►[FF0]─► SO\n```\n4. **PIPO (Parallel-In Parallel-Out):** Loads and outputs all bits simultaneously in 1 clock cycle (storage buffer).\n```text\n       D3     D2     D1     D0\n       ▼      ▼      ▼      ▼\n     [FF3]  [FF2]  [FF1]  [FF0]\n       ▼Q3    ▼Q2    ▼Q1    ▼Q0\n```\n\n---\n\n### 2. Universal Shift Register (e.g., IC `74194`)\n\nPairs `4` D flip-flops with `4` **4:1 MUXes** controlled by mode-select lines `(S1, S0)`:\n\n| `S1` | `S0` | Operation |\n|---|---|---|\n| `0` | `0` | **Hold** (retains present data) |\n| `0` | `1` | **Shift Right** (toward LSB via right serial input) |\n| `1` | `0` | **Shift Left** (toward MSB via left serial input) |\n| `1` | `1` | **Parallel Load** (loads `D3–D0` in 1 clock) |",
              "isOrOption": true,
              "studyGuide": {
                "concept": "Think of a shift register as a conveyor belt of 1-bit D flip-flop buckets synchronized by one clock. The four basic types simply choose whether you load items onto the belt one-by-one (Serial) or all at once (Parallel), and whether you unload them one-by-one or all at once. Putting a 4:1 MUX in front of every bucket turns it into a Universal Shift Register that can freeze, move left, move right, or parallel-load on demand.",
                "memoryTrick": "USR Mode Table (S1 S0): 00 = Hold, 01 = Shift Right, 10 = Shift Left, 11 = Parallel Load.",
                "relatedQuestions": [
                  "Q: How many clock pulses are needed to load a 4-bit word into SIPO vs. PIPO? — SIPO takes 4 clock pulses; PIPO takes only 1 clock pulse.",
                  "Q: What is the difference between a Ring Counter and a Johnson (twisted-ring) Counter? — An n-bit Ring Counter feeds Qn back to D0 (MOD-n), while a Johnson Counter feeds Qn' back to D0 (MOD-2n).",
                  "Q: What arithmetic operation does shifting a binary number left or right by 1 bit perform? — Shift left multiplies by 2; shift right divides by 2 (integer division)."
                ]
              }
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
              "answer": "A counter with **`n` flip-flops** can generate at most **`2ⁿ`** distinct states. Therefore, to design a **MOD-`M`** counter (which counts `M` unique states), choose the smallest integer `n` satisfying:\n\n`2ⁿ ≥ M` *(equivalently, `n = ⌈log₂(M)⌉`)*\n\n1. **MOD-6 Counter (`M = 6`):**\n   - `2² = 4 < 6` (insufficient)\n   - `2³ = 8 ≥ 6` (sufficient; `8 − 6 = 2` unused states)\n   - **Minimum flip-flops required = `3`**\n\n2. **MOD-20 Counter (`M = 20`):**\n   - `2⁴ = 16 < 20` (insufficient)\n   - `2⁵ = 32 ≥ 20` (sufficient; `32 − 20 = 12` unused states)\n   - **Minimum flip-flops required = `5`**",
              "isOrOption": false,
              "studyGuide": {
                "concept": "Each flip-flop stores 1 bit and doubles the total number of distinct binary combinations a counter can visit (1→2, 2→4, 3→8, 4→16, 5→32). Whenever the desired modulus M is not an exact power of 2, you pick the next higher power of 2 and use reset/clear logic to skip the leftover unused states.",
                "memoryTrick": "Powers of 2 ladder: 2, 4, 8, 16, 32, 64 → pick the first rung ≥ MOD (6→8=2³→3 FFs; 20→32=2⁵→5 FFs).",
                "relatedQuestions": [
                  "Q: How many unused (skipped) states exist in a MOD-10 decade counter? — 4 FFs give 2⁴ = 16 states, so 16 − 10 = 6 unused states (1010–1111).",
                  "Q: What is the maximum modulus of a 6-bit binary counter? — 2⁶ = 64 (counts 0 to 63).",
                  "Q: What is the output frequency of a MOD-20 counter with a 100 kHz input clock? — f_out = f_clk / MOD = 100 kHz / 20 = 5 kHz."
                ]
              }
            },
            {
              "id": "dld-sp-1-Q.5-b",
              "label": "Q.5 (b)",
              "marks": 3,
              "question": "What is a finite state machine (FSM)? List its main elements.",
              "answer": "A **Finite State Machine (FSM)** is a synchronous sequential digital system with a **finite set of internal states** that transitions from its present state to a next state on clock edges based on inputs and produces corresponding outputs.\n\n**Main Elements of an FSM:**\n1. **States (`S`):** Finite memory conditions stored in **flip-flops** (including an initial state).\n2. **Inputs (`X`):** External binary signals driving state transitions.\n3. **Transitions (Next-State Logic):** Combinational logic computing `S(t+1) = f(S(t), X(t))`.\n4. **Outputs (`Y`):** Generated from Present State (Moore) or State + Input (Mealy).\n5. **Clock:** Synchronizes all state transitions.",
              "isOrOption": false,
              "studyGuide": {
                "concept": "An FSM is a decision-maker with a small, bounded memory (like a vending machine remembering how many coins you inserted so far). On every clock tick, combinational logic inspects the current state stored in flip-flops plus new inputs, decides the next state, and drives the outputs—making FSMs the brain of controllers, protocols, and CPUs.",
                "memoryTrick": "5 FSM essentials — S-I-N-O-C: States (FFs), Inputs, Next-state logic, Output logic, Clock.",
                "relatedQuestions": [
                  "Q: What are the two classical models of an FSM? — Moore machine (output depends on state only) and Mealy machine (output depends on state and input).",
                  "Q: How many flip-flops are needed to encode an FSM with 6 states? — Smallest n with 2ⁿ ≥ 6 ⇒ 3 flip-flops (for binary encoding; 6 FFs for one-hot encoding).",
                  "Q: Give two real-world examples of FSMs — Traffic-light controllers, vending machines, elevator controllers, and binary sequence detectors."
                ]
              }
            },
            {
              "id": "dld-sp-1-Q.5-c",
              "label": "Q.5 (c)",
              "marks": 6,
              "question": "Explain SR, JK, D and T flip-flops with characteristic tables and characteristic equations.",
              "answer": "Flip-flops are **clocked, edge-triggered 1-bit memory elements** whose next state `Q(next)` (written `Q⁺`) updates on the active clock edge according to their control inputs and present state `Q`.\n\n### 1. SR Flip-Flop (`Set–Reset`)\nSets output to `1` (`S=1, R=0`) or resets to `0` (`S=0, R=1`); `S = R = 1` is forbidden.\n- **Characteristic Equation:** `Q⁺ = S + R'·Q` *(subject to `S·R = 0`)*\n\n| `S` | `R` | `Q⁺` | Operation |\n|---|---|---|---|\n| `0` | `0` | `Q` | Hold (No change) |\n| `0` | `1` | `0` | Reset |\n| `1` | `0` | `1` | Set |\n| `1` | `1` | `Invalid` | Forbidden / Indeterminate |\n\n### 2. JK Flip-Flop (Universal Flip-Flop)\nEliminates the SR invalid state by using feedback so `J = K = 1` **toggles** the output.\n- **Characteristic Equation:** `Q⁺ = J·Q' + K'·Q`\n\n| `J` | `K` | `Q⁺` | Operation |\n|---|---|---|---|\n| `0` | `0` | `Q` | Hold |\n| `0` | `1` | `0` | Reset |\n| `1` | `0` | `1` | Set |\n| `1` | `1` | `Q'` | **Toggle** |\n\n### 3. D Flip-Flop (`Data / Delay`)\nBuilt by tying `S = D` and `R = D'` (or `J = D, K = D'`), eliminating invalid states; stores input `D` directly.\n- **Characteristic Equation:** `Q⁺ = D`\n\n| `D` | `Q⁺` | Operation |\n|---|---|---|\n| `0` | `0` | Store / Reset `0` |\n| `1` | `1` | Store / Set `1` |\n\n### 4. T Flip-Flop (`Toggle`)\nBuilt by tying `J = K = T`; holds when `T = 0` and complements when `T = 1` (ideal for binary counters).\n- **Characteristic Equation:** `Q⁺ = T ⊕ Q = T·Q' + T'·Q`\n\n| `T` | `Q⁺` | Operation |\n|---|---|---|\n| `0` | `Q` | Hold |\n| `1` | `Q'` | Toggle |\n\n*Note:* In level-triggered JK flip-flops, `J = K = 1` causes the **race-around condition** (repeated toggling within one pulse), solved by **edge-triggering** or **Master–Slave** construction.",
              "isOrOption": false,
              "studyGuide": {
                "concept": "All four flip-flops form a single family tree starting from SR. SR has one flaw—asking it to Set and Reset simultaneously (1,1) breaks it. JK upgrades SR by feeding Q and Q' back into the inputs so (1,1) cleanly toggles instead; from JK, tying K = J' creates the D flip-flop (data register), and tying K = J creates the T flip-flop (counter toggle).",
                "memoryTrick": "4 Characteristic Equations: SR = S + R'Q (SR=0) | JK = JQ' + K'Q | D = D | T = T ⊕ Q.",
                "relatedQuestions": [
                  "Q: What is the race-around condition in a JK flip-flop and how is it eliminated? — When J=K=1 and clock pulse width > propagation delay, Q toggles multiple times; fixed by edge-triggering or Master–Slave JK FF.",
                  "Q: Derive the D and T characteristic equations from JK's Q⁺ = JQ' + K'Q — Put J=D, K=D' ⇒ DQ'+DQ = D; put J=K=T ⇒ TQ'+T'Q = T ⊕ Q.",
                  "Q: Which flip-flop is preferred for shift registers vs. ripple counters? — D flip-flop for shift registers/buffers; JK or T flip-flop for binary counters."
                ]
              }
            },
            {
              "id": "dld-sp-1-Q.5-c-or",
              "label": "Q.5 (c) [OR]",
              "marks": 6,
              "question": "Explain the Moore and Mealy models of a finite state machine with output formulas and a comparison table.",
              "answer": "A **Finite State Machine (FSM)** is a synchronous sequential circuit modeled in two canonical forms—**Moore** and **Mealy**.\n\n### 1. Moore Machine\nOutput depends **only on Present State**:\n- **Next State:** `S(t+1) = f(S(t), X(t))` | **Output:** `Y(t) = g(S(t))`\n- Output changes synchronously only after a clock-driven state transition.\n```text\nX ─►[ Next-State Logic ]─►[ FFs (State) ]─►[ Output Logic ]─► Y\n             ▲                   │\n             └─── Present State ─┘\n```\n\n### 2. Mealy Machine\nOutput depends on **Present State AND Present Input**:\n- **Next State:** `S(t+1) = f(S(t), X(t))` | **Output:** `Y(t) = g(S(t), X(t))`\n- Output responds immediately to input changes before the next clock edge.\n```text\nX ─┬─►[ Next-State Logic ]─►[ FFs (State) ]─┬─►[ Output Logic ]─► Y\n   │           ▲                   │        │\n   │           └── Present State ──┘        │\n   └────────────────────────────────────────┘\n```\n\n### 3. Comparison Table\n\n| Feature | Moore Model | Mealy Model |\n|---|---|---|\n| **Output Formula** | `Y = g(Present State)` | `Y = g(Present State, Input)` |\n| **Diagram Output** | Inside state circles (`State/Y`) | On transition arrows (`X/Y`) |\n| **Response Time** | Next clock cycle | Immediate (faster) |\n| **State Count** | Usually more states | Usually fewer states |\n| **Glitch Immunity** | Glitch-free outputs | Sensitive to input glitches |\n| **Typical Uses** | Traffic lights, safe controllers | Sequence detectors, parsers |",
              "isOrOption": true,
              "studyGuide": {
                "concept": "Both Moore and Mealy machines share the exact same Next-State logic and Flip-Flop memory; the ONLY structural difference is a single bypass wire carrying the input directly into the Output Logic block in a Mealy machine. That bypass wire makes Mealy react 1 cycle sooner with fewer states, while omitting it makes Moore completely immune to mid-cycle input glitches.",
                "memoryTrick": "Mealy has the extra bypass wire (Inputs → Output Logic) → Faster + Fewer states, but glitch-prone; Moore = Memory-only output → Glitch-free.",
                "relatedQuestions": [
                  "Q: Design a sequence detector for '101' (overlapping) — how many states in Mealy vs. Moore? — Mealy needs 3 states (S0, S1, S2); Moore needs 4 states (S0, S1, S2, S3).",
                  "Q: Why is a binary counter always a Moore machine? — Its output is literally the flip-flop state Q itself, independent of any external data input.",
                  "Q: How can glitches in a Mealy machine's output be prevented? — Synchronize inputs with an input flip-flop or register the Mealy output (which effectively converts timing to Moore)."
                ]
              }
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
              "topic": "Introduction to Digital Logic and Design",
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
              "explanation": "A sound wave varies continuously over time and amplitude, making it an analog signal; binary data, logic 1, and switches are discrete.",
              "memoryTip": "Analog = continuous waveform; Digital = discrete 0/1 states."
            },
            {
              "id": "dld-sp-2-q1-2",
              "number": 2,
              "topic": "Number Systems and Conversions",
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
              "explanation": "Hexadecimal letters represent values 10–15: A = 10, B = 11, C = 12, D = 13, E = 14, F = 15.",
              "memoryTip": "Anchor D = 13 = 1101₂ (one more than C = 12, two less than F = 15)."
            },
            {
              "id": "dld-sp-2-q1-3",
              "number": 3,
              "topic": "Number Systems and Conversions",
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
              "explanation": "255 ÷ 16 = 15 (F) remainder 15 (F), so (255)₁₀ = (FF)₁₆; check: 15×16 + 15 = 255.",
              "memoryTip": "255 = 2⁸ − 1 = 1111 1111₂ = FF₁₆."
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
              "explanation": "In 2's complement subtraction A + (2ⁿ − B) = 2ⁿ + (A − B), the final carry-out (2ⁿ) is ignored/discarded (unlike 1's complement, which adds end-around carry).",
              "memoryTip": "2's comp subtraction → Discard final carry; 1's comp subtraction → Add end-around carry to LSB."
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
              "explanation": "By De Morgan's first theorem, the complement of a product equals the sum of the complements: (A · B)' = A' + B'.",
              "memoryTip": "De Morgan: 'Break the bar, change the sign' — (AB)' → A' + B'."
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
              "explanation": "An AND gate needs 2 NAND gates: the first computes (AB)' and the second (inputs tied together) inverts it to ((AB)')' = AB.",
              "memoryTip": "NAND-only gate counts to memorize: NOT = 1, AND = 2, OR = 3, XOR = 4, XNOR = 5."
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
              "explanation": "An n-variable K-map has 2ⁿ cells; for 4 variables, 2⁴ = 16 cells arranged in a 4 × 4 Gray-coded grid.",
              "memoryTip": "K-map cells = 2ⁿ (2→4, 3→8, 4→16)."
            },
            {
              "id": "dld-sp-2-q1-8",
              "number": 8,
              "topic": "Multiplexers and Demultiplexers",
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
              "explanation": "An 8:1 MUX selects among 8 = 2³ inputs, requiring log₂(8) = 3 select lines.",
              "memoryTip": "Select lines = log₂(N): 8 = 2³ ⇒ 3 select lines."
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
              "explanation": "A 1:4 DEMUX routes 1 input to 4 = 2² outputs, requiring log₂(4) = 2 select lines.",
              "memoryTip": "1:N DEMUX needs log₂(N) select lines (1:2→1, 1:4→2, 1:8→3)."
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
              "explanation": "SIPO (Serial-In Parallel-Out) shifts data in one bit per clock pulse and makes all stored bits available simultaneously at the outputs.",
              "memoryTip": "SI = Serial In (1 bit/clock), PO = Parallel Out (all bits together) → SIPO."
            },
            {
              "id": "dld-sp-2-q1-11",
              "number": 11,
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
                  "text": "Next state only"
                },
                {
                  "label": "D",
                  "text": "Present state and input"
                }
              ],
              "correctIndex": 1,
              "explanation": "In a Moore FSM, outputs depend exclusively on the present state (Output = f(Present State)) and change only after clock-driven state transitions.",
              "memoryTip": "Moore = Present State ONLY; Mealy = Present State + Present Input."
            },
            {
              "id": "dld-sp-2-q1-12",
              "number": 12,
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
                  "text": "Output"
                },
                {
                  "label": "D",
                  "text": "Input"
                }
              ],
              "correctIndex": 1,
              "explanation": "In a state diagram, circles (nodes) denote states while directed edges (arrows) represent state transitions.",
              "memoryTip": "Circle = State; Arrow = Transition."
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
              "answer": "To convert a **hexadecimal** (base-16) number to **decimal** (base-10), multiply each digit by its positional weight `16ⁱ` from right (`i = 0`) to left.\n\n**Digit Values:** `2 = 2`, `F = 15`, `A = 10`\n\n| Position (`i`) | `2` | `1` | `0` |\n|---|---|---|---|\n| **Hex Digit** | `2` | `F (15)` | `A (10)` |\n| **Weight (`16ⁱ`)** | `16² = 256` | `16¹ = 16` | `16⁰ = 1` |\n| **Product** | `2 × 256 = 512` | `15 × 16 = 240` | `10 × 1 = 10` |\n\n**Sum:** `(2FA)₁₆ = 512 + 240 + 10 = 762`\n\n**Final Answer:** `(2FA)₁₆ = (762)₁₀`",
              "isOrOption": false,
              "studyGuide": {
                "concept": "Hexadecimal uses base 16, meaning each step to the left multiplies a digit's value by 16 instead of 10. Letters A through F simply act as single-symbol placeholders for decimal values 10 through 15 so each position holds one character. Multiplying each digit's numeric value by 16⁰, 16¹, 16² and summing yields the exact decimal total.",
                "memoryTrick": "Hex weights right-to-left: 1, 16, 256, 4096; letters A=10, B=11, C=12, D=13, E=14, F=15.",
                "relatedQuestions": [
                  "Q: Convert (762)₁₀ back to hexadecimal — Divide repeatedly by 16: 762÷16=47 R10(A), 47÷16=2 R15(F), 2÷16=0 R2 ⇒ (2FA)₁₆.",
                  "Q: Convert (2FA)₁₆ directly to binary — Replace each digit with 4 bits: 2(0010) F(1111) A(1010) ⇒ 001011111010₂.",
                  "Q: Convert (1A.8)₁₆ to decimal — 1×16 + 10×1 + 8×(1/16) = 26.5₁₀."
                ]
              }
            },
            {
              "id": "dld-sp-2-Q.2-b",
              "label": "Q.2 (b)",
              "marks": 3,
              "question": "Find the 2's complement of 11001100.",
              "answer": "The **2's complement** of a binary number is obtained by finding its **1's complement** (inverting every bit) and adding **`1`** to the least significant bit (LSB).\n\n- **Given 8-bit binary number:** `11001100`\n- **Step 1 — 1's complement (invert `0 ↔ 1`):** `00110011`\n- **Step 2 — Add `1` to LSB:**\n```text\n    0 0 1 1 0 0 1 1\n  +               1\n  -----------------\n    0 0 1 1 0 1 0 0\n```\n- **Verification:** `11001100 + 00110100 = (1) 00000000` (sums to `2⁸`, confirming correctness).\n\n**Final Answer:** `00110100`",
              "isOrOption": false,
              "studyGuide": {
                "concept": "2's complement is how computers represent negative integers so subtraction turns into ordinary addition with the same hardware adder. Adding a number and its 2's complement always wraps cleanly to 0 modulo 2ⁿ (with a discarded carry-out), eliminating the dual +0/−0 problem that plagues 1's complement.",
                "memoryTrick": "Right-to-left shortcut: keep all bits up to and including the first '1' (100), then flip every bit to its left (11001 → 00110) ⇒ 00110100.",
                "relatedQuestions": [
                  "Q: What is the 2's complement of 00000000 (8-bit)? — 11111111 + 1 = (1)00000000 → 00000000 (unique zero).",
                  "Q: What decimal number does 11001100 represent in 8-bit signed 2's complement? — MSB is 1 (negative); magnitude is its 2's complement 00110100 = 52, so −52.",
                  "Q: Why is 2's complement preferred over 1's complement in CPUs? — Unique representation of zero and no end-around carry needed during subtraction."
                ]
              }
            },
            {
              "id": "dld-sp-2-Q.2-c",
              "label": "Q.2 (c)",
              "marks": 6,
              "question": "Convert (725)₈ to decimal and then to binary. Also convert (3AF)₁₆ to decimal and then to binary.",
              "answer": "### 1. Convert `(725)₈` to Decimal and Then to Binary\n\n**Step A — Octal to Decimal (multiply by powers of `8`):**\n`(725)₈ = (7 × 8²) + (2 × 8¹) + (5 × 8⁰) = (7 × 64) + (2 × 8) + (5 × 1) = 448 + 16 + 5 = (469)₁₀`\n\n**Step B — Decimal `(469)₁₀` to Binary (repeated division by `2`):**\n- `469 ÷ 2 = 234`, R = **`1`** (LSB)\n- `234 ÷ 2 = 117`, R = **`0`**\n- `117 ÷ 2 = 58`,  R = **`1`**\n- `58  ÷ 2 = 29`,  R = **`0`**\n- `29  ÷ 2 = 14`,  R = **`1`**\n- `14  ÷ 2 = 7`,   R = **`0`**\n- `7   ÷ 2 = 3`,   R = **`1`**\n- `3   ÷ 2 = 1`,   R = **`1`**\n- `1   ÷ 2 = 0`,   R = **`1`** (MSB)\n\nReading remainders bottom-to-top: **`(469)₁₀ = (111010101)₂`**\n*(3-bit Octal Verification: `7 = 111`, `2 = 010`, `5 = 101` ⇒ `111010101₂` — Verified.)*\n\n---\n\n### 2. Convert `(3AF)₁₆` to Decimal and Then to Binary\n\n**Step A — Hexadecimal to Decimal (`A = 10, F = 15`):**\n`(3AF)₁₆ = (3 × 16²) + (10 × 16¹) + (15 × 16⁰) = (3 × 256) + 160 + 15 = 768 + 175 = (943)₁₀`\n\n**Step B — Decimal `(943)₁₀` to Binary (repeated division by `2`):**\n- `943 ÷ 2 = 471` R **`1`**, `471 ÷ 2 = 235` R **`1`**, `235 ÷ 2 = 117` R **`1`**, `117 ÷ 2 = 58` R **`1`**\n- `58 ÷ 2 = 29` R **`0`**, `29 ÷ 2 = 14` R **`1`**, `14 ÷ 2 = 7` R **`0`**, `7 ÷ 2 = 3` R **`1`**, `3 ÷ 2 = 1` R **`1`**, `1 ÷ 2 = 0` R **`1`**\n\nReading remainders bottom-to-top: **`(943)₁₀ = (1110101111)₂`** *(or 12-bit `001110101111₂`)*\n*(4-bit Hex Verification: `3 = 0011`, `A = 1010`, `F = 1111` ⇒ `001110101111₂`; `512+256+128+32+8+4+2+1 = 943` — Verified.)*",
              "isOrOption": false,
              "studyGuide": {
                "concept": "Converting from any base r to decimal expands digits by powers of r, and converting decimal to binary repeatedly divides by 2 while collecting remainders from bottom (MSB) to top (LSB). Because 8 = 2³ and 16 = 2⁴, you ALWAYS have an instant error-proof verification check: each octal digit expands to 3 bits and each hex digit expands to 4 bits.",
                "memoryTrick": "Any base → Decimal = Multiply & Sum; Decimal → Binary = Divide by 2 (read bottom-up); Cross-check via 3-bit Octal / 4-bit Hex.",
                "relatedQuestions": [
                  "Q: Convert (725)₈ directly to hexadecimal — Via binary: 7(111) 2(010) 5(101) = 0001 1101 0101₂ = (1D5)₁₆.",
                  "Q: Convert (3AF)₁₆ directly to octal — Via binary: 0011 1010 1111₂ → regroup in 3s: 001 110 101 111 = (1657)₈.",
                  "Q: Why must remainders in repeated division be read from bottom to top? — The first division yields the 2⁰ (LSB) remainder, while the last division yields the highest power of 2 (MSB)."
                ]
              }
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
              "answer": "The **NAND** (`NOT-AND`) and **NOR** (`NOT-OR`) gates are the two **universal logic gates** obtained by inverting the outputs of AND and OR gates respectively.\n\n**Boolean Expressions:**\n- **NAND Gate:** `Y = (A · B)' = A' + B'` *(outputs `0` only when all inputs are `1`)*\n- **NOR Gate:** `Y = (A + B)' = A' · B'` *(outputs `1` only when all inputs are `0`)*\n\n**Combined Truth Table:**\n\n| `A` | `B` | `A · B` | **NAND `(A·B)'`** | `A + B` | **NOR `(A+B)'`** |\n|---|---|---|---|---|---|\n| `0` | `0` | `0` | **`1`** | `0` | **`1`** |\n| `0` | `1` | `0` | **`1`** | `1` | **`0`** |\n| `1` | `0` | `0` | **`1`** | `1` | **`0`** |\n| `1` | `1` | `1` | **`0`** | `1` | **`0`** |",
              "isOrOption": false,
              "studyGuide": {
                "concept": "NAND and NOR are simply exact inversions of AND and OR: wherever AND gave 1 (only at 1,1), NAND flips it to 0; wherever OR gave 0 (only at 0,0), NOR flips it to 1. Because each embeds negation inside a multi-input gate, either one alone is functionally complete and can construct every other digital circuit.",
                "memoryTrick": "NAND = 0 ONLY at (1,1) [otherwise 1]; NOR = 1 ONLY at (0,0) [otherwise 0].",
                "relatedQuestions": [
                  "Q: Draw the standard logic symbols of NAND and NOR gates — An AND symbol with an inversion bubble at the output (NAND); an OR symbol with an inversion bubble at the output (NOR).",
                  "Q: What are the outputs of 3-input NAND and NOR gates for inputs (1, 1, 0)? — NAND = (1·1·0)' = 1; NOR = (1+1+0)' = 0.",
                  "Q: What IC numbers correspond to quad 2-input NAND and NOR gates in the 74xx TTL family? — 7400 (quad NAND) and 7402 (quad NOR)."
                ]
              }
            },
            {
              "id": "dld-sp-2-Q.3-b",
              "label": "Q.3 (b)",
              "marks": 3,
              "question": "Convert (110101101)₂ to octal.",
              "answer": "Since `8 = 2³`, each **octal digit** maps directly to a **`3`-bit binary group**. Group the binary bits of `(110101101)₂` into sets of `3` from **right to left** and convert each triplet using `4-2-1` weights:\n\n| 3-Bit Group | `4-2-1` Calculation | Octal Digit |\n|---|---|---|\n| `110` | `4 + 2 + 0 = 6` | **`6`** |\n| `101` | `4 + 0 + 1 = 5` | **`5`** |\n| `101` | `4 + 0 + 1 = 5` | **`5`** |\n\n**Decimal Cross-Check:**\n- `(110101101)₂ = 256 + 128 + 32 + 8 + 4 + 1 = 429₁₀`\n- `(655)₈ = 6×64 + 5×8 + 5×1 = 384 + 40 + 5 = 429₁₀` *(Verified)*\n\n**Final Answer:** `(110101101)₂ = (655)₈`",
              "isOrOption": false,
              "studyGuide": {
                "concept": "Because 8 is exactly 2³, three binary bits span 000 to 111—the exact range 0 to 7 of one octal digit. Splitting any integer binary string into 3-bit chunks starting from the right (padding leading zeros on the far left if needed) converts straight to octal without ever touching base 10.",
                "memoryTrick": "Binary → Octal: Group in 3s from the binary point (pad left with 0s for integers, right with 0s for fractions) and apply 4-2-1.",
                "relatedQuestions": [
                  "Q: Convert (110101101)₂ to hexadecimal — Pad left to 12 bits: 0001 1010 1101₂ = (1AD)₁₆.",
                  "Q: Convert (10110.11)₂ to octal — Pad integer left & fraction right: 010 110 . 110 = (26.6)₈.",
                  "Q: Why must grouping always start at the binary point? — Starting from the left misaligns bit weights whenever the total bit count is not a multiple of 3."
                ]
              }
            },
            {
              "id": "dld-sp-2-Q.3-c",
              "label": "Q.3 (c)",
              "marks": 6,
              "question": "State and verify both De Morgan's theorems using truth tables. Extend both theorems to three variables.",
              "answer": "### 1. Statement of De Morgan's Theorems\n\n1. **First Theorem:** The complement of a product equals the sum of the complements:\n   `(A · B)' = A' + B'` *(NAND gate ≡ Bubbled-input OR gate)*\n2. **Second Theorem:** The complement of a sum equals the product of the complements:\n   `(A + B)' = A' · B'` *(NOR gate ≡ Bubbled-input AND gate)*\n\n```text\nFirst Theorem:   A ──┐                    A ──o┐\n                     [ NAND ]o── Y   ≡         [ OR  ]── Y\n                 B ──┘                    B ──o┘\n\nSecond Theorem:  A ──┐                    A ──o┐\n                     [ NOR  ]o── Y   ≡         [ AND ]── Y\n                 B ──┘                    B ──o┘\n```\n\n---\n\n### 2. Truth Table Verification (2 Variables)\n\n| `A` | `B` | `A'` | `B'` | `A·B` | `(A·B)'` | `A'+B'` | `A+B` | `(A+B)'` | `A'·B'` |\n|---|---|---|---|---|---|---|---|---|---|\n| `0` | `0` | `1` | `1` | `0` | **`1`** | **`1`** | `0` | **`1`** | **`1`** |\n| `0` | `1` | `1` | `0` | `0` | **`1`** | **`1`** | `1` | **`0`** | **`0`** |\n| `1` | `0` | `0` | `1` | `0` | **`1`** | **`1`** | `1` | **`0`** | **`0`** |\n| `1` | `1` | `0` | `0` | `1` | **`0`** | **`0`** | `1` | **`0`** | **`0`** |\n\nSince columns `(A·B)'` and `A'+B'` match identically across all 4 rows, and columns `(A+B)'` and `A'·B'` match identically across all 4 rows, both theorems are verified.\n\n---\n\n### 3. Extension to Three Variables (`A, B, C`)\n\n- **First Theorem:** `(A · B · C)' = ((A·B) · C)' = (A·B)' + C' = A' + B' + C'`\n- **Second Theorem:** `(A + B + C)' = ((A+B) + C)' = (A+B)' · C' = A' · B' · C'`\n\n**Applications:** Simplifying complemented Boolean expressions, converting SOP/POS circuits into NAND-only or NOR-only implementations, and pushing inverter bubbles across gates.",
              "isOrOption": false,
              "studyGuide": {
                "concept": "De Morgan's laws say that negating an entire AND/OR expression pushes the NOT inward onto each individual input while flipping the operator between AND and OR. Saying 'it is NOT true that both A and B are on' is logically identical to saying 'either A is off OR B is off'—which is why a NAND gate behaves identically to an OR gate with inverted inputs.",
                "memoryTrick": "Break the bar, change the sign (· ↔ +): (AB)' = A'+B' and (A+B)' = A'B'.",
                "relatedQuestions": [
                  "Q: Apply De Morgan's theorem to find the complement of F = AB + C'D — F' = (AB + C'D)' = (AB)'·(C'D)' = (A'+B')(C+D').",
                  "Q: How is De Morgan's theorem different from the Principle of Duality? — Duality swaps · ↔ + and 0 ↔ 1 only; De Morgan's complement ALSO complements every variable.",
                  "Q: How does De Morgan's theorem convert a 2-level SOP circuit to NAND–NAND? — Double-complement F = AB + CD → ((AB + CD)')' = ((AB)'·(CD)')', directly replacing AND+OR with NAND+NAND."
                ]
              }
            },
            {
              "id": "dld-sp-2-Q.3-c-or",
              "label": "Q.3 (c) [OR]",
              "marks": 6,
              "question": "Explain positional notation with examples for binary, octal and hexadecimal. Convert 101.101₂ to decimal.",
              "answer": "### 1. Positional Notation\n\nIn a **positional number system** of base (radix) `r`, each digit's contribution depends on both its face value and its position relative to the radix point:\n\n`N = Σ (dᵢ × rⁱ)` — integer positions use `i = 0, 1, 2, ...` (right to left) and fractional positions use `i = −1, −2, −3, ...` (left to right after the point).\n\n| System | Base (`r`) | Valid Digits | Positional Weights (`r²  r¹  r⁰ . r⁻¹  r⁻²`) |\n|---|---|---|---|\n| **Binary** | `2` | `0, 1` | `4, 2, 1 . 0.5, 0.25` |\n| **Octal** | `8` | `0–7` | `64, 8, 1 . 0.125, 0.015625` |\n| **Hexadecimal** | `16` | `0–9, A–F` | `256, 16, 1 . 0.0625, 0.00390625` |\n\n**Examples:**\n- **Binary:** `(1101)₂ = 1×2³ + 1×2² + 0×2¹ + 1×2⁰ = 8 + 4 + 0 + 1 = (13)₁₀`\n- **Octal:** `(25)₈ = 2×8¹ + 5×8⁰ = 16 + 5 = (21)₁₀`\n- **Hexadecimal:** `(1A)₁₆ = 1×16¹ + 10×16⁰ = 16 + 10 = (26)₁₀`\n\n---\n\n### 2. Convert `(101.101)₂` to Decimal\n\nAssign powers of `2` across integer (`2²` to `2⁰`) and fractional (`2⁻¹` to `2⁻³`) places:\n\n| Position (`2ⁱ`) | `2²` | `2¹` | `2⁰` | `.` | `2⁻¹` | `2⁻²` | `2⁻³` |\n|---|---|---|---|---|---|---|---|\n| **Bit** | `1` | `0` | `1` | `.` | `1` | `0` | `1` |\n| **Weight** | `4` | `2` | `1` | | `0.5` | `0.25` | `0.125` |\n| **Contribution** | `4` | `0` | `1` | | `0.5` | `0` | `0.125` |\n\n- **Integer part:** `(101)₂ = 4 + 0 + 1 = 5`\n- **Fractional part:** `(.101)₂ = 0.5 + 0 + 0.125 = 0.625`\n- **Combined value:** `5 + 0.625 = 5.625`\n\n**Final Answer:** `(101.101)₂ = (5.625)₁₀`",
              "isOrOption": true,
              "studyGuide": {
                "concept": "Positional notation works identically across every base: moving one slot left multiplies the place weight by the base r, and moving one slot right divides it by r. Once you cross the radix point into fractions, binary weights simply halve at every step (0.5, 0.25, 0.125, 0.0625), just as decimal weights divide by 10 (0.1, 0.01, 0.001).",
                "memoryTrick": "Binary fraction weights to memorize cold: .1 = 0.5, .01 = 0.25, .001 = 0.125, .0001 = 0.0625.",
                "relatedQuestions": [
                  "Q: Convert (5.625)₁₀ back to binary — Integer 5 → 101₂; fraction: 0.625×2=1.25(1), 0.25×2=0.50(0), 0.50×2=1.00(1) ⇒ 101.101₂.",
                  "Q: Why are octal and hexadecimal used heavily in digital systems? — Since 8 = 2³ and 16 = 2⁴, they compactly represent long binary strings with trivial 3-bit and 4-bit grouping.",
                  "Q: Convert (12.4)₈ to decimal — 1×8 + 2×1 + 4×(1/8) = 10 + 0.5 = 10.5₁₀."
                ]
              }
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
              "answer": "A **Full Adder** is a combinational circuit that adds three 1-bit inputs—augend `A`, addend `B`, and carry-in `Cin`—producing two outputs: **Sum (`S`)** and **Carry-out (`Cout`)**.\n\n- **Sum Expression:**\n  `Sum = A ⊕ B ⊕ Cin`\n  *(Canonical SOP: `A'B'Cin + A'BCin' + AB'Cin' + ABCin = Σm(1, 2, 4, 7)`)*\n- **Carry-Out Expression:**\n  `Cout = A·B + B·Cin + A·Cin` *(simplified SOP: `Σm(3, 5, 6, 7)`)*\n  *(Equivalent two-half-adder form: `Cout = A·B + Cin·(A ⊕ B)`)*\n\n**Key Property:** `Sum = 1` when an **odd** number of inputs are `1`; `Cout = 1` when **at least two** inputs are `1`.",
              "isOrOption": false,
              "studyGuide": {
                "concept": "Adding three single bits gives a decimal count of 0, 1, 2, or 3, which fits into two binary bits: Cout (the 2s place) and Sum (the 1s place). Sum is 1 for odd counts (1 or 3), which is 3-input XOR; Cout is 1 for counts ≥ 2 (2 or 3), which is the 3-input majority function AB + BCin + ACin.",
                "memoryTrick": "Sum = 3-way XOR (odd-1s); Cout = Majority of pairs (AB + BCin + ACin) or AB + Cin(A ⊕ B).",
                "relatedQuestions": [
                  "Q: Write the Boolean expressions for a Full Subtractor (Diff and Bout) — Diff = A ⊕ B ⊕ Bin; Bout = A'B + A'Bin + BBin = A'B + Bin(A ⊕ B)'.",
                  "Q: Verify that AB + Cin(A ⊕ B) equals AB + BCin + ACin — Expand A ⊕ B = A'B + AB' and apply X + X'Y = X + Y to simplify.",
                  "Q: How many full adders are needed for a 4-bit ripple-carry adder? — 4 full adders connected in cascade (Cout of stage i feeds Cin of stage i+1)."
                ]
              }
            },
            {
              "id": "dld-sp-2-Q.4-b",
              "label": "Q.4 (b)",
              "marks": 3,
              "question": "Differentiate between a latch and a flip-flop.",
              "answer": "Both **latches** and **flip-flops** store `1` bit of data, but differ in triggering and timing behavior:\n\n| Feature | Latch | Flip-Flop |\n|---|---|---|\n| **Triggering** | **Level-triggered** (Enable level) | **Edge-triggered** (Clock `↑` or `↓` edge) |\n| **Sensitivity** | Transparent while Enable is active | Updates strictly at clock transition |\n| **Hardware** | Fewer gates, faster, lower power | More gates (e.g., master–slave pair) |\n| **Glitch Immunity** | Lower (passes glitches when enabled) | Higher (ignores changes between edges) |\n| **Applications** | Temporary buffers, async latches | Counters, shift registers, synchronous FSMs |",
              "isOrOption": false,
              "studyGuide": {
                "concept": "A latch is like an open window: for the entire time Enable = 1, any change outside (input) immediately shows up inside (output). A flip-flop is like a camera shutter: it ignores everything except the exact split-second flash of the clock edge, keeping complex synchronous pipelines safe from glitches.",
                "memoryTrick": "L-atch = L-evel-triggered (window open); Flip-Flop = Edge-triggered (camera snapshot at ↑ or ↓).",
                "relatedQuestions": [
                  "Q: How is a master–slave flip-flop constructed from latches? — Two clocked latches in series driven by complementary clocks (CLK and CLK'), isolating input from output.",
                  "Q: What are setup time and hold time in a flip-flop? — Setup time is how long input must stay stable BEFORE the clock edge; hold time is how long it must stay stable AFTER the edge.",
                  "Q: Why are flip-flops preferred over latches in counters? — Edge triggering prevents signals from racing through multiple stages within a single clock pulse."
                ]
              }
            },
            {
              "id": "dld-sp-2-Q.4-c",
              "label": "Q.4 (c)",
              "marks": 6,
              "question": "Explain the 4:1 MUX with truth table, Boolean expression and working. How can it be built using 2:1 MUXes?",
              "answer": "### 1. 4:1 Multiplexer (MUX)\n\nA **4:1 Multiplexer** is a combinational data selector having **`4` data inputs** (`I0, I1, I2, I3`), **`2` select lines** (`S1, S0`, since `2² = 4`), and **`1` output** (`Y`).\n\n```text\nI0 ──┐\nI1 ──┤  4:1  │\nI2 ──┤  MUX  ├──► Y\nI3 ──┘       │\n       ▲   ▲\n       S1  S0\n```\n\n**Truth Table:**\n\n| `S1` | `S0` | Selected Output `Y` |\n|---|---|---|\n| `0` | `0` | `I0` |\n| `0` | `1` | `I1` |\n| `1` | `0` | `I2` |\n| `1` | `1` | `I3` |\n\n**Boolean Expression:**\n`Y = S1'S0'·I0 + S1'S0·I1 + S1S0'·I2 + S1S0·I3`\n\n**Working:** Two NOT gates generate `S1'` and `S0'`, feeding four 3-input AND gates (one per data line). For any binary code on `S1S0`, exactly **one** AND gate is enabled and passes its corresponding `Ii` through the 4-input OR gate to `Y`, while the other three AND gates output `0`.\n\n---\n\n### 2. Implementing a 4:1 MUX Using Three 2:1 MUXes\n\nTotal 2:1 MUXes required = `(4 − 1) / (2 − 1) = 3`, arranged in a two-stage tree:\n```text\nI0 ──►[ 2:1  ]\nI1 ──►[ MUX1 ]── M1 ──┐\n        ▲ S0          ├──►[ 2:1  ]──► Y\nI2 ──►[ 2:1  ]        │   [ MUX3 ]\nI3 ──►[ MUX2 ]── M2 ──┘     ▲\n        ▲ S0                S1\n```\n\n- **Stage 1 (controlled by LSB `S0`):** `MUX1` outputs `M1 = S0'I0 + S0I1`; `MUX2` outputs `M2 = S0'I2 + S0I3`.\n- **Stage 2 (controlled by MSB `S1`):** `MUX3` selects `Y = S1'M1 + S1M2 = S1'S0'I0 + S1'S0I1 + S1S0'I2 + S1S0I3`.\n- *Check (`S1S0 = 10`):* `S0 = 0` gives `M1 = I0, M2 = I2`; `S1 = 1` selects `Y = M2 = I2`.\n\n**Applications:** Bus sharing, parallel-to-serial conversion, and implementing arbitrary Boolean functions without extra gates.",
              "isOrOption": false,
              "studyGuide": {
                "concept": "A 4:1 MUX is a 4-way digital selector switch controlled by a 2-bit address S1S0. When built from smaller 2:1 MUXes, it works like a 4-team knockout tournament: Stage 1 (driven by LSB S0) runs two semifinals (I0 vs I1, and I2 vs I3), and Stage 2 (driven by MSB S1) runs the final match to crown the winning input Y.",
                "memoryTrick": "2:1 MUXes needed for N:1 MUX = N − 1 (4:1 → 3); connect LSB (S0) to Stage 1 and MSB (S1) to the final Stage 2.",
                "relatedQuestions": [
                  "Q: How many 4:1 MUXes are needed to build a 16:1 MUX? — 4 in Stage 1 + 1 in Stage 2 = 5 (formula: (16−1)/(4−1) = 5).",
                  "Q: How can a 4:1 MUX implement a 3-variable function F(A,B,C)? — Tie A, B to S1, S0 and set each data input I0–I3 to 0, 1, C, or C'.",
                  "Q: What happens if you swap S0 and S1 in the 2:1 MUX tree? — The input ordering swaps I1 and I2 unless data lines are rewired as (I0, I2) and (I1, I3)."
                ]
              }
            },
            {
              "id": "dld-sp-2-Q.4-c-or",
              "label": "Q.4 (c) [OR]",
              "marks": 6,
              "question": "Explain the 4-to-2 encoder with truth table, Boolean expressions and logic circuit. Then explain the 2-to-4 decoder with truth table and Boolean expressions.",
              "answer": "### 1. 4-to-2 Binary Encoder\n\nA **4-to-2 Encoder** converts `4` input lines (`D0, D1, D2, D3`, assuming exactly one input is HIGH at a time) into a `2`-bit binary output code (`Y1, Y0`).\n\n| Active Input (`= 1`) | `D3` | `D2` | `D1` | `D0` | `Y1` | `Y0` |\n|---|---|---|---|---|---|---|\n| `D0` | `0` | `0` | `0` | `1` | `0` | `0` |\n| `D1` | `0` | `0` | `1` | `0` | `0` | `1` |\n| `D2` | `0` | `1` | `0` | `0` | `1` | `0` |\n| `D3` | `1` | `0` | `0` | `0` | `1` | `1` |\n\n**Boolean Expressions:** `Y1 = D2 + D3` | `Y0 = D1 + D3` *(Note: `D0` needs no gate connection since `Y1Y0 = 00` when `D1=D2=D3=0`.)*\n\n**Logic Circuit:**\n```text\nD2 ────────►[ OR 1 ]──► Y1 = D2 + D3\nD3 ──┬─────►[      ]\n     │\n     └─────►[ OR 2 ]──► Y0 = D1 + D3\nD1 ────────►[      ]\n```\n\n---\n\n### 2. 2-to-4 Binary Decoder\n\nA **2-to-4 Decoder** performs the inverse operation: it takes a `2`-bit binary input (`A1, A0`) and activates exactly one of `4` output lines (`Y0–Y3`).\n\n| `A1` | `A0` | `Y0` | `Y1` | `Y2` | `Y3` |\n|---|---|---|---|---|---|\n| `0` | `0` | **`1`** | `0` | `0` | `0` |\n| `0` | `1` | `0` | **`1`** | `0` | `0` |\n| `1` | `0` | `0` | `0` | **`1`** | `0` |\n| `1` | `1` | `0` | `0` | `0` | **`1`** |\n\n**Boolean Expressions (Minterms):**\n`Y0 = A1'·A0'`, `Y1 = A1'·A0`, `Y2 = A1·A0'`, `Y3 = A1·A0`\n\n**Logic Circuit (`2` NOT + `4` AND gates):**\n```text\nA1 ──►[NOT]──► A1'         A0 ──►[NOT]──► A0'\nA1', A0' ──►[ AND 0 ]──► Y0 = A1'·A0'\nA1', A0  ──►[ AND 1 ]──► Y1 = A1'·A0\nA1 , A0' ──►[ AND 2 ]──► Y2 = A1·A0'\nA1 , A0  ──►[ AND 3 ]──► Y3 = A1·A0\n```\n**Applications:** Encoders handle keypad/interrupt lines; decoders perform RAM address selection and minterm-based logic synthesis.",
              "isOrOption": true,
              "studyGuide": {
                "concept": "An encoder looks at which single button was pressed (D0–D3) and uses OR gates to output its binary ID (Y1 lights up for 2 or 3; Y0 lights up for 1 or 3). A decoder flips this completely: it takes the 2-bit ID and uses four AND gates—one for each of the four minterms—so strictly one output wire fires HIGH.",
                "memoryTrick": "Encoder: Y1 = D2+D3 (MSB=1 indices), Y0 = D1+D3 (odd indices); Decoder: Yk = minterm mk of inputs.",
                "relatedQuestions": [
                  "Q: What are the two limitations of a basic 4-to-2 encoder? — (1) All inputs 0 produces 00, indistinguishable from D0 = 1 (needs a Valid output); (2) multiple simultaneous HIGH inputs give invalid codes (needs a Priority Encoder).",
                  "Q: How can a 2-to-4 decoder with Enable (E) act as a 1:4 DEMUX? — Feed the serial data signal into Enable (E) and select lines into A1, A0.",
                  "Q: Write Boolean expressions for an 8-to-3 binary encoder — Y2 = D4+D5+D6+D7, Y1 = D2+D3+D6+D7, Y0 = D1+D3+D5+D7."
                ]
              }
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
              "answer": "A **T (Toggle) flip-flop** is obtained from a **JK flip-flop** by **connecting both `J` and `K` inputs together** to a single external input **`T`** (`J = K = T`):\n\n```text\n       ┌──► J    Q ──► Q\nT ─────┤   JK-FF\n  CLK ─┼──► >    Q'─► Q'\n       └──► K\n```\n\n**Verification via Characteristic Equation (`Q⁺ = JQ' + K'Q`):**\nSubstituting `J = T` and `K = T`:\n`Q⁺ = T·Q' + T'·Q = T ⊕ Q`\n\n| `T` | `J, K` | `Q⁺` | Action |\n|---|---|---|---|\n| `0` | `0, 0` | `Q` | Hold |\n| `1` | `1, 1` | `Q'` | Toggle |",
              "isOrOption": false,
              "studyGuide": {
                "concept": "A JK flip-flop already has two modes that match a T flip-flop: (0,0) holds the state and (1,1) toggles it. Simply wiring J and K together forces them to always be equal—either both 0 or both 1—eliminating the Set (1,0) and Reset (0,1) modes so the chip behaves identically to a dedicated T flip-flop.",
                "memoryTrick": "JK → T: Tie J = K = T (same wire); JK → D: Put a NOT gate so J = D, K = D'.",
                "relatedQuestions": [
                  "Q: How is a D flip-flop obtained from a JK flip-flop? — Connect J = D and K = D' (using 1 NOT gate between J and K).",
                  "Q: How is a T flip-flop obtained from a D flip-flop? — Connect an XOR gate so D = T ⊕ Q (feeds back Q into D).",
                  "Q: What happens when T is permanently tied to logic 1? — The flip-flop toggles on every clock edge, acting as a divide-by-2 frequency divider."
                ]
              }
            },
            {
              "id": "dld-sp-2-Q.5-b",
              "label": "Q.5 (b)",
              "marks": 3,
              "question": "Define state table and state diagram.",
              "answer": "A **state table** and a **state diagram** are two equivalent representations describing the behavior of a sequential circuit (Finite State Machine):\n\n- **State Table:** A structured tabular representation listing every **Present State** and **Input** combination alongside the resulting **Next State** and **Output**. It is directly used with flip-flop excitation tables and K-maps to derive next-state logic equations.\n- **State Diagram:** A directed-graph (visual) representation of the same information, where:\n  - Each **circle (node)** denotes a distinct **state** (also shows output in a Moore model).\n  - Each **directed arrow (edge)** represents a **state transition** labeled with the triggering `Input` (Moore) or `Input / Output` (Mealy).",
              "isOrOption": false,
              "studyGuide": {
                "concept": "A state diagram and a state table hold the exact same logic, just in visual vs. spreadsheet form. Engineers usually sketch the state diagram first to reason about transitions intuitively, then transcribe it row-by-row into a state table so flip-flop excitation inputs and K-map equations can be computed systematically.",
                "memoryTrick": "State Table = Rows (Present State, Input → Next State, Output); State Diagram = Circles (States) + Arrows (Transitions).",
                "relatedQuestions": [
                  "Q: What is the difference between a state table and a state transition (assigned) table? — A state table uses symbolic state names (A, B, C), while a transition table assigns binary flip-flop codes (00, 01, 10).",
                  "Q: How do you recognize a Moore vs. Mealy state diagram at a glance? — Moore puts output inside each circle (S0/0); Mealy puts output on each arrow (1/0).",
                  "Q: What is state reduction (minimization)? — Merging equivalent states that produce identical outputs and transitions to minimize the required number of flip-flops."
                ]
              }
            },
            {
              "id": "dld-sp-2-Q.5-c",
              "label": "Q.5 (c)",
              "marks": 6,
              "question": "Write the excitation tables of the SR, JK, D and T flip-flops. Show that D = Q(next) and T = Q ⊕ Q(next).",
              "answer": "### 1. Excitation Tables of SR, JK, D, and T Flip-Flops\n\nAn **excitation table** lists the required inputs to achieve each transition from **Present State (`Q`)** to **Next State (`Q⁺`)** (`X` = don't care).\n\n| `Q` | `Q⁺` | Transition | **SR** (`S, R`) | **JK** (`J, K`) | **D** | **T** |\n|---|---|---|---|---|---|---|\n| `0` | `0` | Hold / Reset | `0, X` | `0, X` | `0` | `0` |\n| `0` | `1` | Set / Toggle | `1, 0` | `1, X` | `1` | `1` |\n| `1` | `0` | Reset / Toggle | `0, 1` | `X, 1` | `0` | `1` |\n| `1` | `1` | Hold / Set | `X, 0` | `X, 0` | `1` | `0` |\n\n*Design Advantage:* JK has `4` don't-cares (vs. `2` in SR), yielding simpler K-map equations in synchronous counter design.\n\n---\n\n### 2. Proof That `D = Q(next)`\n\n- **Table Verification:** Across all four rows, `D = 0` whenever `Q⁺ = 0` (`0→0, 1→0`) and `D = 1` whenever `Q⁺ = 1` (`0→1, 1→1`).\n- **Algebraic Proof:** From the D flip-flop characteristic equation `Q(next) = D`, directly **`D = Q(next)`**.\n\n---\n\n### 3. Proof That `T = Q ⊕ Q(next)`\n\n- **Table Verification:**\n  - When `Q = Q⁺` (`0→0` or `1→1`, hold): `T = 0`, matching `Q ⊕ Q⁺ = 0`.\n  - When `Q ≠ Q⁺` (`0→1` or `1→0`, toggle): `T = 1`, matching `Q ⊕ Q⁺ = 1`.\n- **Algebraic Proof:** Starting from `Q(next) = T ⊕ Q`, XOR both sides with `Q`:\n  `Q ⊕ Q(next) = Q ⊕ (T ⊕ Q) = T ⊕ (Q ⊕ Q) = T ⊕ 0 = T`\n\nHence, **`T = Q ⊕ Q(next)`** is proved.\n\n**Applications:** Synchronous counter synthesis and FSM next-state logic derivation.",
              "isOrOption": false,
              "studyGuide": {
                "concept": "A characteristic table works forward ('given inputs, what is the next state?'), while an excitation table works backward ('I want to go from Q to Q⁺—what inputs must I feed in?'). That backward view is essential when designing counters: for D you simply feed in the desired next state, for T you feed 1 whenever the bit must flip (Q ⊕ Q⁺), and for JK you get generous X don't-cares that shrink K-maps dramatically.",
                "memoryTrick": "JK Excitation pattern: J column reads top-down '0, 1, X, X'; K column reads top-down 'X, X, 1, 0' (exact vertical mirror!).",
                "relatedQuestions": [
                  "Q: Why does JK excitation have more don't-cares than SR excitation? — Because for 0→1 and 1→0 transitions, JK can use either Set/Reset OR Toggle (1,1), whereas SR forbids (1,1).",
                  "Q: Write the excitation equation of SR in terms of Q and Q⁺ — S = Q'·Q⁺ (with don't-care at Q=Q⁺=1); R = Q·(Q⁺)' (with don't-care at Q=Q⁺=0).",
                  "Q: How is an excitation table used to design a synchronous MOD-6 counter? — List Present→Next states, fill FF excitation columns from the table, simplify each input via K-map, and wire the gates."
                ]
              }
            },
            {
              "id": "dld-sp-2-Q.5-c-or",
              "label": "Q.5 (c) [OR]",
              "marks": 6,
              "question": "Explain up, down and up/down counters with 3-bit count sequences. Find the number of flip-flops needed for MOD-5, MOD-12 and MOD-32 counters, and the output frequency of a 4-bit counter driven by a 32 kHz clock.",
              "answer": "### 1. Up, Down, and Up/Down Counters (3-Bit Sequences)\n\nA **counter** is a sequential circuit of flip-flops that steps through a predefined sequence of binary states on each clock pulse. A 3-bit counter has `2³ = 8` states (`0` to `7`):\n\n1. **3-Bit Up Counter:** Increments by `+1` on every clock pulse and wraps after `7`:\n   `000 → 001 → 010 → 011 → 100 → 101 → 110 → 111 → 000` *(0 → 1 → ... → 7 → 0)*\n2. **3-Bit Down Counter:** Decrements by `−1` on every clock pulse and wraps after `0`:\n   `111 → 110 → 101 → 100 → 011 → 010 → 001 → 000 → 111` *(7 → 6 → ... → 0 → 7)*\n3. **3-Bit Up/Down (Bidirectional) Counter:** Includes a mode control input `M` (e.g., `M = 0` counts **Up**, `M = 1` counts **Down**) using combinational steering logic between flip-flops to switch between `Q` and `Q'` clocking/gating.\n\n---\n\n### 2. Minimum Flip-Flops Needed (`2ⁿ ≥ MOD`)\n\n| Counter | Condition (`2ⁿ ≥ MOD`) | Flip-Flops (`n`) | Unused States (`2ⁿ − MOD`) |\n|---|---|---|---|\n| **MOD-5** | `2² = 4 < 5 ≤ 8 = 2³` | **`3`** | `8 − 5 = 3` |\n| **MOD-12** | `2³ = 8 < 12 ≤ 16 = 2⁴` | **`4`** | `16 − 12 = 4` |\n| **MOD-32** | `2⁵ = 32 ≥ 32` | **`5`** | `32 − 32 = 0` |\n\n---\n\n### 3. Output Frequency of a 4-Bit Counter (`f_clk = 32 kHz`)\n\nAn `n`-bit binary counter divides the input clock frequency by its modulus `2ⁿ`:\n- **Division factor (4-bit counter):** `MOD = 2⁴ = 16`\n- **Output frequency at MSB (`Q3`):**\n  `f_out = f_clk / 2⁴ = 32 kHz / 16 = 2 kHz`\n*(Per-stage frequencies: `Q0 = 16 kHz`, `Q1 = 8 kHz`, `Q2 = 4 kHz`, `Q3 = 2 kHz`.)*",
              "isOrOption": true,
              "studyGuide": {
                "concept": "Every stage of a binary counter toggles at half the rate of the previous stage, so an n-bit counter naturally acts as a divide-by-2ⁿ frequency divider as well as a binary odometer. Counting Up simply triggers the next bit when the previous bit falls (1→0), whereas counting Down triggers it when the previous bit rises (0→1); an Up/Down counter uses a mode bit M to toggle between those two paths.",
                "memoryTrick": "Two formulas run every counter numerical: (1) FFs: smallest n with 2ⁿ ≥ MOD; (2) Frequency: f_out = f_clk / MOD.",
                "relatedQuestions": [
                  "Q: Differentiate between asynchronous (ripple) and synchronous counters — Ripple counters clock each FF from the previous output (simple, cumulative delay); synchronous counters share a common clock (faster, extra gating).",
                  "Q: How is a MOD-10 ripple counter built from a 4-bit counter? — Feed Q3 and Q1 (binary 1010 = 10) into a 2-input NAND gate wired to the active-LOW asynchronous CLEAR inputs of all 4 FFs.",
                  "Q: If a MOD-6 and a MOD-10 counter are cascaded, what is the overall modulus? — Overall MOD = 6 × 10 = MOD-60 (used in digital clocks for seconds/minutes)."
                ]
              }
            }
          ]
        }
      ]
    }
  ]
};
