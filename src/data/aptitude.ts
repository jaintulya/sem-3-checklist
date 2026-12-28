import type { SubjectData } from '../types/exam';

export const aptitudeData: SubjectData = {
  "id": "aptitude",
  "mcqs": [
    {
      "id": "apt-u-1",
      "number": 1,
      "topic": "Aptitude Questions (1–40)",
      "question": "A number is increased by 20% and then decreased by 20%. What is the net change?",
      "options": [
        {
          "label": "A",
          "text": "No change"
        },
        {
          "label": "B",
          "text": "4% decrease"
        },
        {
          "label": "C",
          "text": "4% increase"
        },
        {
          "label": "D",
          "text": "2% decrease"
        }
      ],
      "correctIndex": 1,
      "explanation": "Apply the successive percentage formula x + y + (xy)/100 with x = +20 and y = −20: 20 − 20 + (20 × −20)/100 = −4%, which is a 4% decrease.",
      "memoryTip": "Equal +r% then −r% ALWAYS gives a net decrease of (r²/100)% — never \"no change\" (here 20²/100 = 4% decrease)."
    },
    {
      "id": "apt-u-2",
      "number": 2,
      "topic": "Aptitude Questions (1–40)",
      "question": "The ratio of boys to girls in a group is 7:5. If there are 48 students, how many are girls?",
      "options": [
        {
          "label": "A",
          "text": "18"
        },
        {
          "label": "B",
          "text": "20"
        },
        {
          "label": "C",
          "text": "24"
        },
        {
          "label": "D",
          "text": "28"
        }
      ],
      "correctIndex": 1,
      "explanation": "Total ratio parts = 7 + 5 = 12, so 1 part = 48 / 12 = 4 students. Girls = 5 parts = 5 × 4 = 20.",
      "memoryTip": "Divide total by sum of ratio parts to get 1 unit, then multiply by the target part: Target = Total × (part / sum)."
    },
    {
      "id": "apt-u-3",
      "number": 3,
      "topic": "Aptitude Questions (1–40)",
      "question": "A shopkeeper buys 15 notebooks for ₹450. What is the cost of 8 notebooks at the same rate?",
      "options": [
        {
          "label": "A",
          "text": "₹220"
        },
        {
          "label": "B",
          "text": "₹240"
        },
        {
          "label": "C",
          "text": "₹260"
        },
        {
          "label": "D",
          "text": "₹280"
        }
      ],
      "correctIndex": 1,
      "explanation": "Unit price = ₹450 / 15 = ₹30 per notebook. Therefore, 8 notebooks cost 8 × ₹30 = ₹240.",
      "memoryTip": "Unitary method: Cost of n items = (Total cost / given qty) × n; always find the 1-unit price first."
    },
    {
      "id": "apt-u-4",
      "number": 4,
      "topic": "Aptitude Questions (1–40)",
      "question": "The average of six numbers is 18. If one number is 28, what is the average of the remaining five?",
      "options": [
        {
          "label": "A",
          "text": "16"
        },
        {
          "label": "B",
          "text": "17"
        },
        {
          "label": "C",
          "text": "18"
        },
        {
          "label": "D",
          "text": "19"
        }
      ],
      "correctIndex": 0,
      "explanation": "Sum of 6 numbers = 6 × 18 = 108. After removing 28, remaining sum = 108 − 28 = 80, so new average = 80 / 5 = 16.",
      "memoryTip": "Shortcut: Removed number is +10 above the old average (28 − 18), so the remaining 5 drop by 10/5 = 2 ⇒ 18 − 2 = 16."
    },
    {
      "id": "apt-u-5",
      "number": 5,
      "topic": "Aptitude Questions (1–40)",
      "question": "A sum becomes ₹1,265 after 2 years at 5% simple interest per annum. What was the principal?",
      "options": [
        {
          "label": "A",
          "text": "₹1,100"
        },
        {
          "label": "B",
          "text": "₹1,150"
        },
        {
          "label": "C",
          "text": "₹1,200"
        },
        {
          "label": "D",
          "text": "₹1,250"
        }
      ],
      "correctIndex": 1,
      "explanation": "For simple interest, Amount A = P(1 + RT/100). Here 1,265 = P(1 + 5×2/100) = 1.10P ⇒ P = 1,265 / 1.10 = ₹1,150.",
      "memoryTip": "SI amount is always (100 + R×T)% of Principal: here 110% = ₹1,265 ⇒ 10% = ₹115 ⇒ 100% = ₹1,150."
    },
    {
      "id": "apt-u-6",
      "number": 6,
      "topic": "Aptitude Questions (1–40)",
      "question": "A and B can complete a task in 15 and 10 days respectively. How long will they take together?",
      "options": [
        {
          "label": "A",
          "text": "5 days"
        },
        {
          "label": "B",
          "text": "6 days"
        },
        {
          "label": "C",
          "text": "7 days"
        },
        {
          "label": "D",
          "text": "8 days"
        }
      ],
      "correctIndex": 1,
      "explanation": "Combined 1-day work = 1/15 + 1/10 = (2 + 3)/30 = 5/30 = 1/6 of the task. Thus together they finish in 6 days.",
      "memoryTip": "Two workers together take ab / (a + b) days: (15 × 10) / (15 + 10) = 150 / 25 = 6 days."
    },
    {
      "id": "apt-u-7",
      "number": 7,
      "topic": "Aptitude Questions (1–40)",
      "question": "A 180 m train crosses a pole in 12 seconds. What is its speed?",
      "options": [
        {
          "label": "A",
          "text": "45 km/h"
        },
        {
          "label": "B",
          "text": "48 km/h"
        },
        {
          "label": "C",
          "text": "54 km/h"
        },
        {
          "label": "D",
          "text": "60 km/h"
        }
      ],
      "correctIndex": 2,
      "explanation": "Crossing a pole covers the train’s own length: Speed = 180 m / 12 s = 15 m/s. Converting to km/h: 15 × (18/5) = 54 km/h.",
      "memoryTip": "Memorize m/s ↔ km/h: multiply by 18/5 to get km/h, and by 5/18 to get m/s (5 m/s = 18 km/h, 15 m/s = 54 km/h)."
    },
    {
      "id": "apt-u-8",
      "number": 8,
      "topic": "Aptitude Questions (1–40)",
      "question": "A person covers 3/5 of a journey by bus and the remaining 24 km by train. What is the total journey?",
      "options": [
        {
          "label": "A",
          "text": "48 km"
        },
        {
          "label": "B",
          "text": "54 km"
        },
        {
          "label": "C",
          "text": "60 km"
        },
        {
          "label": "D",
          "text": "64 km"
        }
      ],
      "correctIndex": 2,
      "explanation": "Remaining fraction after 3/5 by bus = 1 − 3/5 = 2/5, which equals 24 km. Total journey = 24 × (5/2) = 60 km.",
      "memoryTip": "Invert the remaining fraction to get the whole: if a/b of total = D, then Total = D × (b/a)."
    },
    {
      "id": "apt-u-9",
      "number": 9,
      "topic": "Aptitude Questions (1–40)",
      "question": "A box contains 4 white and 6 black counters. One counter is picked randomly. What is the probability it is white?",
      "options": [
        {
          "label": "A",
          "text": "1/5"
        },
        {
          "label": "B",
          "text": "2/5"
        },
        {
          "label": "C",
          "text": "3/5"
        },
        {
          "label": "D",
          "text": "4/5"
        }
      ],
      "correctIndex": 1,
      "explanation": "Total counters = 4 white + 6 black = 10. Probability of picking white = Favourable / Total = 4/10 = 2/5.",
      "memoryTip": "Basic probability: P(E) = Favourable outcomes / Total outcomes; always reduce the fraction to lowest terms."
    },
    {
      "id": "apt-u-10",
      "number": 10,
      "topic": "Aptitude Questions (1–40)",
      "question": "Two dice are rolled. What is the probability that their sum is 7?",
      "options": [
        {
          "label": "A",
          "text": "1/12"
        },
        {
          "label": "B",
          "text": "1/9"
        },
        {
          "label": "C",
          "text": "1/6"
        },
        {
          "label": "D",
          "text": "1/4"
        }
      ],
      "correctIndex": 2,
      "explanation": "Two dice give 6 × 6 = 36 equally likely pairs. Pairs summing to 7 are (1,6), (2,5), (3,4), (4,3), (5,2), (6,1) = 6 pairs ⇒ P = 6/36 = 1/6.",
      "memoryTip": "Two-dice sum counts peak at 7 (6 ways) and drop by 1 for each step away from 7: ways(S) = 6 − |S − 7|."
    },
    {
      "id": "apt-u-11",
      "number": 11,
      "topic": "Aptitude Questions (1–40)",
      "question": "Statements: All architects are creative. Some creative people are musicians. Conclusions: I. All architects are creative. II. Some architects are musicians.",
      "options": [
        {
          "label": "A",
          "text": "Only I follows"
        },
        {
          "label": "B",
          "text": "Only II follows"
        },
        {
          "label": "C",
          "text": "Both follow"
        },
        {
          "label": "D",
          "text": "Neither follows"
        }
      ],
      "correctIndex": 0,
      "explanation": "Premise 1 directly guarantees Conclusion I (\"All architects are creative\"). Conclusion II does not follow because \"Some creative people are musicians\" allows musicians to lie completely outside the architects subset.",
      "memoryTip": "In \"All A are B; Some B are C\", middle term B is undistributed — no definite link between A and C follows."
    },
    {
      "id": "apt-u-12",
      "number": 12,
      "topic": "Aptitude Questions (1–40)",
      "question": "Statement: The campus canteen will open one hour later tomorrow. Conclusion: I. The canteen will open tomorrow. II. The canteen is permanently closed.",
      "options": [
        {
          "label": "A",
          "text": "Only I follows"
        },
        {
          "label": "B",
          "text": "Only II follows"
        },
        {
          "label": "C",
          "text": "Both follow"
        },
        {
          "label": "D",
          "text": "Neither follows"
        }
      ],
      "correctIndex": 0,
      "explanation": "Opening \"one hour later tomorrow\" presupposes that the canteen will indeed open tomorrow (Conclusion I follows). Conclusion II (\"permanently closed\") directly contradicts the statement.",
      "memoryTip": "A valid conclusion must strictly follow from the given statement alone — immediately eliminate any option that contradicts it."
    },
    {
      "id": "apt-u-13",
      "number": 13,
      "topic": "Aptitude Questions (1–40)",
      "question": "Statements: All laptops are electronic devices. No electronic device is edible. Conclusions: I. No laptop is edible. II. Some edible things are laptops.",
      "options": [
        {
          "label": "A",
          "text": "Only I follows"
        },
        {
          "label": "B",
          "text": "Only II follows"
        },
        {
          "label": "C",
          "text": "Both follow"
        },
        {
          "label": "D",
          "text": "Neither follows"
        }
      ],
      "correctIndex": 0,
      "explanation": "Since Laptops ⊂ Electronic devices and Electronic devices ∩ Edible = ∅, no laptop can be edible (Conclusion I follows). Conclusion II directly contradicts Conclusion I and fails.",
      "memoryTip": "Syllogism rule: \"All A are B\" + \"No B is C\" ALWAYS yields \"No A is C\" (universal negative)."
    },
    {
      "id": "apt-u-14",
      "number": 14,
      "topic": "Aptitude Questions (1–40)",
      "question": "Statements: Some dancers are singers. All singers are performers. Conclusions: I. Some dancers are performers. II. All performers are singers.",
      "options": [
        {
          "label": "A",
          "text": "Only I follows"
        },
        {
          "label": "B",
          "text": "Only II follows"
        },
        {
          "label": "C",
          "text": "Both follow"
        },
        {
          "label": "D",
          "text": "Neither follows"
        }
      ],
      "correctIndex": 0,
      "explanation": "The dancers who are singers must also be performers (since all singers are performers), so Conclusion I follows. Conclusion II (\"All performers are singers\") fails because \"All A are B\" never implies \"All B are A\".",
      "memoryTip": "Syllogism rule: \"Some A are B\" + \"All B are C\" ⇒ \"Some A are C\"; never reverse an \"All\" statement into its converse."
    },
    {
      "id": "apt-u-15",
      "number": 15,
      "topic": "Aptitude Questions (1–40)",
      "question": "In a code, CLOUD is written as DMPVE. How is TRAIN written in the same code?",
      "options": [
        {
          "label": "A",
          "text": "USBJO"
        },
        {
          "label": "B",
          "text": "UQBJO"
        },
        {
          "label": "C",
          "text": "SSBJM"
        },
        {
          "label": "D",
          "text": "VTCJO"
        }
      ],
      "correctIndex": 0,
      "explanation": "Compare CLOUD → DMPVE: each letter shifts +1 (C→D, L→M, O→P, U→V, D→E). Applying +1 to TRAIN gives T→U, R→S, A→B, I→J, N→O ⇒ USBJO.",
      "memoryTip": "Check the first and last letters first (T→U, N→O) to eliminate wrong options in 3 seconds, then verify the middle."
    },
    {
      "id": "apt-u-16",
      "number": 16,
      "topic": "Aptitude Questions (1–40)",
      "question": "If each letter is replaced by the next letter in the alphabet, how will MARKET be coded?",
      "options": [
        {
          "label": "A",
          "text": "NBSLFU"
        },
        {
          "label": "B",
          "text": "NBRLFU"
        },
        {
          "label": "C",
          "text": "LZQJDS"
        },
        {
          "label": "D",
          "text": "NCSLFU"
        }
      ],
      "correctIndex": 0,
      "explanation": "Replacing each letter of MARKET with the next alphabet letter (+1): M→N, A→B, R→S, K→L, E→F, T→U ⇒ NBSLFU.",
      "memoryTip": "For uniform +1 shifts, scan option diffs (e.g., 3rd letter R→S) to avoid reading every option letter-by-letter."
    },
    {
      "id": "apt-u-17",
      "number": 17,
      "topic": "Aptitude Questions (1–40)",
      "question": "Rita faces west. She turns 90° clockwise, then 180° anticlockwise. Which direction is she facing?",
      "options": [
        {
          "label": "A",
          "text": "North"
        },
        {
          "label": "B",
          "text": "South"
        },
        {
          "label": "C",
          "text": "East"
        },
        {
          "label": "D",
          "text": "West"
        }
      ],
      "correctIndex": 1,
      "explanation": "Starting at West, turning 90° clockwise faces North; turning 180° anticlockwise from North faces South.",
      "memoryTip": "Combine turns first: +90° CW − 180° ACW = −90° (one 90° anticlockwise turn from West → South)."
    },
    {
      "id": "apt-u-18",
      "number": 18,
      "topic": "Aptitude Questions (1–40)",
      "question": "A person walks 7 m north, 9 m west and then 7 m south. How far is the person from the starting point?",
      "options": [
        {
          "label": "A",
          "text": "7 m"
        },
        {
          "label": "B",
          "text": "9 m"
        },
        {
          "label": "C",
          "text": "14 m"
        },
        {
          "label": "D",
          "text": "16 m"
        }
      ],
      "correctIndex": 1,
      "explanation": "Walking 7 m north and 7 m south cancels vertical displacement (7 − 7 = 0 m), leaving a net displacement of 9 m west from the start.",
      "memoryTip": "Pair opposite axes directly: Net N–S = |N − S|, Net E–W = |E − W|; shortest distance = √(ΔN–S² + ΔE–W²)."
    },
    {
      "id": "apt-u-19",
      "number": 19,
      "topic": "Aptitude Questions (1–40)",
      "question": "Karan is the brother of Meera. Meera is the mother of Dev. How is Karan related to Dev?",
      "options": [
        {
          "label": "A",
          "text": "Father"
        },
        {
          "label": "B",
          "text": "Uncle"
        },
        {
          "label": "C",
          "text": "Brother"
        },
        {
          "label": "D",
          "text": "Grandfather"
        }
      ],
      "correctIndex": 1,
      "explanation": "Meera is Dev’s mother and Karan is Meera’s brother. A mother’s brother is a maternal uncle, so Karan is Dev’s Uncle.",
      "memoryTip": "Sketch a 2-level tree (↑ parent, ↔ sibling): Karan ↔ Meera ↓ Dev makes \"mother’s brother = Uncle\" instant."
    },
    {
      "id": "apt-u-20",
      "number": 20,
      "topic": "Aptitude Questions (1–40)",
      "question": "Pointing to a man, Nisha says, “His sister is the only daughter of my mother.” How is the man related to Nisha?",
      "options": [
        {
          "label": "A",
          "text": "Brother"
        },
        {
          "label": "B",
          "text": "Father"
        },
        {
          "label": "C",
          "text": "Son"
        },
        {
          "label": "D",
          "text": "Uncle"
        }
      ],
      "correctIndex": 0,
      "explanation": "Spoken by Nisha, \"the only daughter of my mother\" refers to Nisha herself. Since the man’s sister is Nisha, the man is Nisha’s Brother.",
      "memoryTip": "In \"pointing to\" puzzles, decode backwards from \"my\": \"only daughter of my mother\" = speaker herself (if female)."
    },
    {
      "id": "apt-u-21",
      "number": 21,
      "topic": "Aptitude Questions (1–40)",
      "question": "A sum of money is divided between P and Q in the ratio 4:7. If Q receives ₹630, what is the total sum?",
      "options": [
        {
          "label": "A",
          "text": "₹900"
        },
        {
          "label": "B",
          "text": "₹990"
        },
        {
          "label": "C",
          "text": "₹1,080"
        },
        {
          "label": "D",
          "text": "₹1,120"
        }
      ],
      "correctIndex": 1,
      "explanation": "In ratio P:Q = 4:7, Q’s 7 parts = ₹630 ⇒ 1 part = 630 / 7 = ₹90. Total sum = (4 + 7) = 11 parts = 11 × ₹90 = ₹990.",
      "memoryTip": "Find 1-part value from the known share, then multiply by total parts: Total = Known × (Sum of parts / Known part)."
    },
    {
      "id": "apt-u-22",
      "number": 22,
      "topic": "Aptitude Questions (1–40)",
      "question": "A product marked at ₹2,400 is sold after successive discounts of 10% and 5%. Find the selling price.",
      "options": [
        {
          "label": "A",
          "text": "₹2,040"
        },
        {
          "label": "B",
          "text": "₹2,052"
        },
        {
          "label": "C",
          "text": "₹2,080"
        },
        {
          "label": "D",
          "text": "₹2,100"
        }
      ],
      "correctIndex": 1,
      "explanation": "After a 10% discount: ₹2,400 × 0.90 = ₹2,160. After a further 5% discount: ₹2,160 × 0.95 = ₹2,052.",
      "memoryTip": "Never add successive discounts (10% + 5% ≠ 15%); multiply remaining fractions: SP = MP × (1 − d₁)(1 − d₂)."
    },
    {
      "id": "apt-u-23",
      "number": 23,
      "topic": "Aptitude Questions (1–40)",
      "question": "The perimeter of a square is 68 cm. What is its area?",
      "options": [
        {
          "label": "A",
          "text": "256 cm²"
        },
        {
          "label": "B",
          "text": "272 cm²"
        },
        {
          "label": "C",
          "text": "289 cm²"
        },
        {
          "label": "D",
          "text": "324 cm²"
        }
      ],
      "correctIndex": 2,
      "explanation": "Perimeter of a square = 4 × side = 68 cm ⇒ side = 68 / 4 = 17 cm. Area = side² = 17² = 289 cm².",
      "memoryTip": "Square shortcut: Area = (Perimeter / 4)²; memorizing squares up to 25² (17² = 289) saves precious exam seconds."
    },
    {
      "id": "apt-u-24",
      "number": 24,
      "topic": "Aptitude Questions (1–40)",
      "question": "A tap fills a tank in 8 hours. A leak empties a full tank in 24 hours. If both are open, how long will the tank take to fill?",
      "options": [
        {
          "label": "A",
          "text": "10 hours"
        },
        {
          "label": "B",
          "text": "12 hours"
        },
        {
          "label": "C",
          "text": "14 hours"
        },
        {
          "label": "D",
          "text": "16 hours"
        }
      ],
      "correctIndex": 1,
      "explanation": "Filling rate = +1/8 tank/hr and leak rate = −1/24 tank/hr. Net rate = 1/8 − 1/24 = (3 − 1)/24 = 2/24 = 1/12 tank/hr ⇒ 12 hours.",
      "memoryTip": "Inlet + leak net fill time = (a × b) / (b − a) = (8 × 24) / (24 − 8) = 192 / 16 = 12 hours."
    },
    {
      "id": "apt-u-25",
      "number": 25,
      "topic": "Aptitude Questions (1–40)",
      "question": "A cyclist travels at 18 km/h for 40 minutes. How far does the cyclist travel?",
      "options": [
        {
          "label": "A",
          "text": "10 km"
        },
        {
          "label": "B",
          "text": "12 km"
        },
        {
          "label": "C",
          "text": "14 km"
        },
        {
          "label": "D",
          "text": "16 km"
        }
      ],
      "correctIndex": 1,
      "explanation": "Convert time to hours: 40 min = 40/60 = 2/3 hr. Distance = Speed × Time = 18 × (2/3) = 12 km.",
      "memoryTip": "Always match speed and time units before multiplying: minutes ÷ 60 = hours (40 min = 2/3 hr, 45 min = 3/4 hr)."
    },
    {
      "id": "apt-u-26",
      "number": 26,
      "topic": "Aptitude Questions (1–40)",
      "question": "A train leaves at 9:20 a.m. and reaches at 12:05 p.m. How long is the journey?",
      "options": [
        {
          "label": "A",
          "text": "2 h 35 min"
        },
        {
          "label": "B",
          "text": "2 h 45 min"
        },
        {
          "label": "C",
          "text": "2 h 55 min"
        },
        {
          "label": "D",
          "text": "3 h 5 min"
        }
      ],
      "correctIndex": 1,
      "explanation": "From 9:20 a.m. to 11:20 a.m. is 2 hours; from 11:20 a.m. to 12:05 p.m. is 45 minutes. Total journey = 2 h 45 min.",
      "memoryTip": "Jump to the same minute mark first (9:20 → 12:20 = 3 h), then adjust the difference (−15 min = 2 h 45 min)."
    },
    {
      "id": "apt-u-27",
      "number": 27,
      "topic": "Aptitude Questions (1–40)",
      "question": "The mean of 14, 18, 21 and x is 19. Find x.",
      "options": [
        {
          "label": "A",
          "text": "21"
        },
        {
          "label": "B",
          "text": "22"
        },
        {
          "label": "C",
          "text": "23"
        },
        {
          "label": "D",
          "text": "24"
        }
      ],
      "correctIndex": 2,
      "explanation": "Mean of 4 values is 19 ⇒ Total sum = 4 × 19 = 76. Sum of known values = 14 + 18 + 21 = 53 ⇒ x = 76 − 53 = 23.",
      "memoryTip": "Deviation trick: sum of deviations from mean 19 must be 0 ⇒ (−5) + (−1) + (+2) + (x − 19) = 0 ⇒ x = 19 + 4 = 23."
    },
    {
      "id": "apt-u-28",
      "number": 28,
      "topic": "Aptitude Questions (1–40)",
      "question": "A card is drawn from a standard deck. What is the probability of drawing a face card?",
      "options": [
        {
          "label": "A",
          "text": "3/13"
        },
        {
          "label": "B",
          "text": "4/13"
        },
        {
          "label": "C",
          "text": "1/4"
        },
        {
          "label": "D",
          "text": "1/13"
        }
      ],
      "correctIndex": 0,
      "explanation": "A standard 52-card deck has 12 face cards (Jack, Queen, King across 4 suits). Probability = 12/52 = 3/13.",
      "memoryTip": "Every suit has identical composition (3 face cards out of 13), so P(face card) = 3/13 without even multiplying by 4."
    },
    {
      "id": "apt-u-29",
      "number": 29,
      "topic": "Aptitude Questions (1–40)",
      "question": "Statements: No poets are careless. Some writers are poets. Conclusions: I. Some writers are not careless. II. All writers are poets.",
      "options": [
        {
          "label": "A",
          "text": "Only I follows"
        },
        {
          "label": "B",
          "text": "Only II follows"
        },
        {
          "label": "C",
          "text": "Both follow"
        },
        {
          "label": "D",
          "text": "Neither follows"
        }
      ],
      "correctIndex": 0,
      "explanation": "Those writers who are poets cannot be careless (since no poet is careless), so Conclusion I (\"Some writers are not careless\") follows. Conclusion II (\"All writers are poets\") overgeneralizes from \"some\" and does not follow.",
      "memoryTip": "Syllogism rule: \"Some A are B\" + \"No B is C\" ⇒ \"Some A are not C\"; \"Some\" never implies \"All\"."
    },
    {
      "id": "apt-u-30",
      "number": 30,
      "topic": "Aptitude Questions (1–40)",
      "question": "In a certain code, FISH is written as HKUJ. How is BIRD written?",
      "options": [
        {
          "label": "A",
          "text": "DKTF"
        },
        {
          "label": "B",
          "text": "DKSE"
        },
        {
          "label": "C",
          "text": "CJSE"
        },
        {
          "label": "D",
          "text": "DJSF"
        }
      ],
      "correctIndex": 0,
      "explanation": "Compare FISH → HKUJ: each letter shifts +2 (F→H, I→K, S→U, H→J). Applying +2 to BIRD gives B→D, I→K, R→T, D→F ⇒ DKTF.",
      "memoryTip": "Use EJOTY (5-10-15-20-25) letter positions to spot shifts fast: F(6)→H(8) means +2, so D(4)→F(6) confirms DKTF."
    },
    {
      "id": "apt-u-31",
      "number": 31,
      "topic": "Aptitude Questions (1–40)",
      "question": "A is the father of B. C is the wife of A. D is the brother of B. How is C related to D?",
      "options": [
        {
          "label": "A",
          "text": "Sister"
        },
        {
          "label": "B",
          "text": "Mother"
        },
        {
          "label": "C",
          "text": "Aunt"
        },
        {
          "label": "D",
          "text": "Grandmother"
        }
      ],
      "correctIndex": 1,
      "explanation": "A is the father of B, and D is B’s brother, so A is D’s father as well. Since C is A’s wife, C is D’s Mother.",
      "memoryTip": "Siblings share the same parents: once A is father of B and B ↔ D, A’s wife C is automatically mother of both."
    },
    {
      "id": "apt-u-32",
      "number": 32,
      "topic": "Aptitude Questions (1–40)",
      "question": "A man walks 4 km east, then 3 km north. What is the shortest distance from his starting point?",
      "options": [
        {
          "label": "A",
          "text": "5 km"
        },
        {
          "label": "B",
          "text": "6 km"
        },
        {
          "label": "C",
          "text": "7 km"
        },
        {
          "label": "D",
          "text": "8 km"
        }
      ],
      "correctIndex": 0,
      "explanation": "Moving 4 km east and 3 km north forms a right-angled triangle. Shortest distance = √(4² + 3²) = √(16 + 9) = √25 = 5 km.",
      "memoryTip": "Recognize classic Pythagorean triples instantly: (3,4,5), (5,12,13), (8,15,17) — no square-root arithmetic needed."
    },
    {
      "id": "apt-u-33",
      "number": 33,
      "topic": "Aptitude Questions (1–40)",
      "question": "A shop sold 240 items in a week. If 35% were sold on Saturday, how many items were sold on Saturday?",
      "options": [
        {
          "label": "A",
          "text": "72"
        },
        {
          "label": "B",
          "text": "78"
        },
        {
          "label": "C",
          "text": "84"
        },
        {
          "label": "D",
          "text": "90"
        }
      ],
      "correctIndex": 2,
      "explanation": "Items sold on Saturday = 35% of 240 = (35/100) × 240 = 0.35 × 240 = 84 items.",
      "memoryTip": "Split percentages mentally: 35% of 240 = 30% (72) + 5% (12) = 84."
    },
    {
      "id": "apt-u-34",
      "number": 34,
      "topic": "Aptitude Questions (1–40)",
      "question": "A worker's salary rises from ₹18,000 to ₹19,800. Find the percentage increase.",
      "options": [
        {
          "label": "A",
          "text": "8%"
        },
        {
          "label": "B",
          "text": "9%"
        },
        {
          "label": "C",
          "text": "10%"
        },
        {
          "label": "D",
          "text": "12%"
        }
      ],
      "correctIndex": 2,
      "explanation": "Salary increase = ₹19,800 − ₹18,000 = ₹1,800. Percentage increase = (1,800 / 18,000) × 100 = 10%.",
      "memoryTip": "Always divide by the ORIGINAL (base) value: % change = [(New − Old) / Old] × 100."
    },
    {
      "id": "apt-u-35",
      "number": 35,
      "topic": "Aptitude Questions (1–40)",
      "question": "A and B invest ₹6,000 and ₹8,000 respectively. What is B's share of a profit of ₹7,000?",
      "options": [
        {
          "label": "A",
          "text": "₹3,000"
        },
        {
          "label": "B",
          "text": "₹3,500"
        },
        {
          "label": "C",
          "text": "₹4,000"
        },
        {
          "label": "D",
          "text": "₹4,500"
        }
      ],
      "correctIndex": 2,
      "explanation": "Investment ratio A:B = 6,000:8,000 = 3:4 (total 7 parts). B’s share = (4/7) × ₹7,000 = ₹4,000.",
      "memoryTip": "For equal investment durations, profit splits in the exact capital ratio; cancel common zeros first (6:8 → 3:4)."
    },
    {
      "id": "apt-u-36",
      "number": 36,
      "topic": "Aptitude Questions (1–40)",
      "question": "A boat travels 30 km downstream in 2 hours. What is its downstream speed?",
      "options": [
        {
          "label": "A",
          "text": "12 km/h"
        },
        {
          "label": "B",
          "text": "15 km/h"
        },
        {
          "label": "C",
          "text": "18 km/h"
        },
        {
          "label": "D",
          "text": "20 km/h"
        }
      ],
      "correctIndex": 1,
      "explanation": "Downstream speed = Distance / Time = 30 km / 2 hours = 15 km/h.",
      "memoryTip": "Downstream speed = still-water speed + stream speed (u + v), and whenever total distance & time are given, just use D/T."
    },
    {
      "id": "apt-u-37",
      "number": 37,
      "topic": "Aptitude Questions (1–40)",
      "question": "A job is completed by 8 people in 15 days. How many people are needed to complete it in 10 days at the same rate?",
      "options": [
        {
          "label": "A",
          "text": "10"
        },
        {
          "label": "B",
          "text": "12"
        },
        {
          "label": "C",
          "text": "14"
        },
        {
          "label": "D",
          "text": "16"
        }
      ],
      "correctIndex": 1,
      "explanation": "Total work (People × Days) stays constant: 8 × 15 = N × 10 ⇒ 120 = 10N ⇒ N = 12 people.",
      "memoryTip": "Inverse proportion rule (M₁D₁ = M₂D₂): cutting days to 2/3 requires 3/2 as many workers (8 × 3/2 = 12)."
    },
    {
      "id": "apt-u-38",
      "number": 38,
      "topic": "Aptitude Questions (1–40)",
      "question": "A bag has 3 yellow, 5 green and 2 blue balls. What is the probability of not picking a blue ball?",
      "options": [
        {
          "label": "A",
          "text": "1/5"
        },
        {
          "label": "B",
          "text": "2/5"
        },
        {
          "label": "C",
          "text": "3/5"
        },
        {
          "label": "D",
          "text": "4/5"
        }
      ],
      "correctIndex": 3,
      "explanation": "Total balls = 3 + 5 + 2 = 10. Non-blue balls = 3 yellow + 5 green = 8, so P(not blue) = 8/10 = 4/5.",
      "memoryTip": "Complement rule: P(not E) = 1 − P(E) = 1 − 2/10 = 8/10 = 4/5."
    },
    {
      "id": "apt-u-39",
      "number": 39,
      "topic": "Aptitude Questions (1–40)",
      "question": "Statements: All rivers are water bodies. Some water bodies are polluted. Conclusions: I. All rivers are water bodies. II. Some rivers are polluted.",
      "options": [
        {
          "label": "A",
          "text": "Only I follows"
        },
        {
          "label": "B",
          "text": "Only II follows"
        },
        {
          "label": "C",
          "text": "Both follow"
        },
        {
          "label": "D",
          "text": "Neither follows"
        }
      ],
      "correctIndex": 0,
      "explanation": "Premise 1 directly guarantees Conclusion I (\"All rivers are water bodies\"). Conclusion II (\"Some rivers are polluted\") does not follow because the polluted water bodies could all be lakes or seas outside rivers.",
      "memoryTip": "Beware the undistributed middle term (\"water bodies\"): \"All A are B; Some B are C\" never guarantees \"Some A are C\"."
    },
    {
      "id": "apt-u-40",
      "number": 40,
      "topic": "Aptitude Questions (1–40)",
      "question": "If NORTH is coded as OPSUI, how is SOUTH coded using the same rule?",
      "options": [
        {
          "label": "A",
          "text": "TPVUI"
        },
        {
          "label": "B",
          "text": "TPVTH"
        },
        {
          "label": "C",
          "text": "RNTUG"
        },
        {
          "label": "D",
          "text": "TQWUI"
        }
      ],
      "correctIndex": 0,
      "explanation": "Compare NORTH → OPSUI: every letter shifts +1 (N→O, O→P, R→S, T→U, H→I). Applying +1 to SOUTH gives S→T, O→P, U→V, T→U, H→I ⇒ TPVUI.",
      "memoryTip": "NORTH and SOUTH share their last 3 letters (-RTH vs -UTH); checking just S→T and U→V narrows the answer immediately."
    },
    {
      "id": "apt-u-41",
      "number": 41,
      "topic": "Section B – Data Interpretation (41–45)",
      "question": "The production was highest in which year?",
      "options": [
        {
          "label": "A",
          "text": "2021"
        },
        {
          "label": "B",
          "text": "2022"
        },
        {
          "label": "C",
          "text": "2023"
        },
        {
          "label": "D",
          "text": "2024"
        }
      ],
      "correctIndex": 3,
      "explanation": "From the \"Year-wise Production\" line chart: 2021 = 32, 2022 = 46, 2023 = 42, and 2024 = 62 thousand units. The highest peak is in 2024.",
      "image": "/images/aptitude/set-a-line-chart.png",
      "imageCaption": "Year-wise Production",
      "memoryTip": "For highest/lowest line-chart questions, scan the vertical peak directly and double-check its printed data label."
    },
    {
      "id": "apt-u-42",
      "number": 42,
      "topic": "Section B – Data Interpretation (41–45)",
      "question": "What was the total production in 2021 and 2023?",
      "options": [
        {
          "label": "A",
          "text": "70 thousand"
        },
        {
          "label": "B",
          "text": "74 thousand"
        },
        {
          "label": "C",
          "text": "78 thousand"
        },
        {
          "label": "D",
          "text": "82 thousand"
        }
      ],
      "correctIndex": 1,
      "explanation": "From the line chart, 2021 = 32 thousand units and 2023 = 42 thousand units. Combined total = 32 + 42 = 74 thousand.",
      "image": "/images/aptitude/set-a-line-chart.png",
      "imageCaption": "Year-wise Production",
      "memoryTip": "Always check the Y-axis unit label (\"thousand units\") before matching your sum to the options."
    },
    {
      "id": "apt-u-43",
      "number": 43,
      "topic": "Section B – Data Interpretation (41–45)",
      "question": "What was the average production over the four years?",
      "options": [
        {
          "label": "A",
          "text": "43 thousand"
        },
        {
          "label": "B",
          "text": "44 thousand"
        },
        {
          "label": "C",
          "text": "45.5 thousand"
        },
        {
          "label": "D",
          "text": "46 thousand"
        }
      ],
      "correctIndex": 2,
      "explanation": "From the \"Year-wise Production\" line chart, values are 32, 46, 42, and 62 thousand. Average = (32 + 46 + 42 + 62) / 4 = 182 / 4 = 45.5 thousand.",
      "image": "/images/aptitude/set-a-line-chart.png",
      "imageCaption": "Year-wise Production",
      "memoryTip": "Group friendly pairs first (32 + 62 = 94; 46 + 42 = 88; 94 + 88 = 182) and halve twice to divide by 4 cleanly."
    },
    {
      "id": "apt-u-44",
      "number": 44,
      "topic": "Section B – Data Interpretation (41–45)",
      "question": "What was the percentage increase from 2021 to 2024?",
      "options": [
        {
          "label": "A",
          "text": "75%"
        },
        {
          "label": "B",
          "text": "87.5%"
        },
        {
          "label": "C",
          "text": "90%"
        },
        {
          "label": "D",
          "text": "93.75%"
        }
      ],
      "correctIndex": 3,
      "explanation": "Production rose from 32 (2021) to 62 (2024), an increase of 30. % increase = (30 / 32) × 100 = (15 / 16) × 100 = 93.75%.",
      "image": "/images/aptitude/set-a-line-chart.png",
      "imageCaption": "Year-wise Production",
      "memoryTip": "Use fraction complements: 30/32 = 1 − 2/32 = 1 − 1/16 = 100% − 6.25% = 93.75% (no long division needed!)."
    },
    {
      "id": "apt-u-45",
      "number": 45,
      "topic": "Section B – Data Interpretation (41–45)",
      "question": "In which year did production fall compared with the previous year?",
      "options": [
        {
          "label": "A",
          "text": "2022"
        },
        {
          "label": "B",
          "text": "2023"
        },
        {
          "label": "C",
          "text": "2024"
        },
        {
          "label": "D",
          "text": "No decrease"
        }
      ],
      "correctIndex": 1,
      "explanation": "Year-to-year changes: 2021→2022 rose (32→46), 2022→2023 fell (46→42), and 2023→2024 rose (42→62). Only 2023 recorded a fall.",
      "image": "/images/aptitude/set-a-line-chart.png",
      "imageCaption": "Year-wise Production",
      "memoryTip": "On a line chart, any downward-sloping segment marks a year-over-year decrease at its right endpoint."
    },
    {
      "id": "apt-u-46",
      "number": 46,
      "topic": "Section C – Data Interpretation (46–50)",
      "question": "Which team processed the greatest number of units?",
      "options": [
        {
          "label": "A",
          "text": "P"
        },
        {
          "label": "B",
          "text": "Q"
        },
        {
          "label": "C",
          "text": "R"
        },
        {
          "label": "D",
          "text": "S"
        }
      ],
      "correctIndex": 3,
      "explanation": "From the \"Units Processed by Teams\" bar chart: P = 28, Q = 35, R = 22, S = 40, T = 25. Team S processed the greatest number (40 units).",
      "image": "/images/aptitude/set-a-bar-chart.png",
      "imageCaption": "Units Processed by Teams",
      "memoryTip": "Read the tallest bar and verify its exact numeric label on top to avoid visual parallax errors."
    },
    {
      "id": "apt-u-47",
      "number": 47,
      "topic": "Section C – Data Interpretation (46–50)",
      "question": "How many units were processed by teams P and T together?",
      "options": [
        {
          "label": "A",
          "text": "48"
        },
        {
          "label": "B",
          "text": "50"
        },
        {
          "label": "C",
          "text": "53"
        },
        {
          "label": "D",
          "text": "55"
        }
      ],
      "correctIndex": 2,
      "explanation": "From the bar chart, Team P = 28 units and Team T = 25 units. Combined total = 28 + 25 = 53 units.",
      "image": "/images/aptitude/set-a-bar-chart.png",
      "imageCaption": "Units Processed by Teams",
      "memoryTip": "Double-check team letters along the X-axis (P is 1st, T is 5th) before adding bar heights."
    },
    {
      "id": "apt-u-48",
      "number": 48,
      "topic": "Section C – Data Interpretation (46–50)",
      "question": "What is the difference between the output of teams S and R?",
      "options": [
        {
          "label": "A",
          "text": "15"
        },
        {
          "label": "B",
          "text": "16"
        },
        {
          "label": "C",
          "text": "18"
        },
        {
          "label": "D",
          "text": "20"
        }
      ],
      "correctIndex": 2,
      "explanation": "From the bar chart, Team S = 40 units and Team R = 22 units. Difference = 40 − 22 = 18 units.",
      "image": "/images/aptitude/set-a-bar-chart.png",
      "imageCaption": "Units Processed by Teams",
      "memoryTip": "Bar-chart difference questions simply subtract the two exact bar labels: always verify you picked the right letters."
    },
    {
      "id": "apt-u-49",
      "number": 49,
      "topic": "Section C – Data Interpretation (46–50)",
      "question": "What is the average output of the five teams?",
      "options": [
        {
          "label": "A",
          "text": "28"
        },
        {
          "label": "B",
          "text": "29"
        },
        {
          "label": "C",
          "text": "30"
        },
        {
          "label": "D",
          "text": "31"
        }
      ],
      "correctIndex": 2,
      "explanation": "Total across all 5 teams = 28 + 35 + 22 + 40 + 25 = 150 units. Average = 150 / 5 = 30 units.",
      "image": "/images/aptitude/set-a-bar-chart.png",
      "imageCaption": "Units Processed by Teams",
      "memoryTip": "Pair complementary digits (28+22=50, 35+25=60, +40=150) — dividing by 5 is just doubling and dropping a zero."
    },
    {
      "id": "apt-u-50",
      "number": 50,
      "topic": "Section C – Data Interpretation (46–50)",
      "question": "Which team processed 7 units more than team P?",
      "options": [
        {
          "label": "A",
          "text": "Q"
        },
        {
          "label": "B",
          "text": "R"
        },
        {
          "label": "C",
          "text": "S"
        },
        {
          "label": "D",
          "text": "T"
        }
      ],
      "correctIndex": 0,
      "explanation": "Team P processed 28 units, so 7 units more is 28 + 7 = 35 units, which matches Team Q on the bar chart.",
      "image": "/images/aptitude/set-a-bar-chart.png",
      "imageCaption": "Units Processed by Teams",
      "memoryTip": "Compute the target value first (28 + 7 = 35), then scan the bar tops for that exact number."
    },
    {
      "id": "apt-u-51",
      "number": 51,
      "topic": "Section D – Data Interpretation (51–55)",
      "question": "Which spending category has the largest share?",
      "options": [
        {
          "label": "A",
          "text": "Transport"
        },
        {
          "label": "B",
          "text": "Food"
        },
        {
          "label": "C",
          "text": "Books"
        },
        {
          "label": "D",
          "text": "Other"
        }
      ],
      "correctIndex": 0,
      "explanation": "From the \"Monthly Spending Distribution\" pie chart: Transport = 35%, Food = 30%, Books = 20%, Other = 15%. Transport has the largest share (35%).",
      "image": "/images/aptitude/set-a-pie-chart.png",
      "imageCaption": "Monthly Spending Distribution",
      "memoryTip": "Always verify the pie slices sum to 100% (35 + 30 + 20 + 15 = 100%) and trust printed % labels over visual slice size."
    },
    {
      "id": "apt-u-52",
      "number": 52,
      "topic": "Section D – Data Interpretation (51–55)",
      "question": "If monthly spending is ₹24,000, how much is spent on food?",
      "options": [
        {
          "label": "A",
          "text": "₹6,000"
        },
        {
          "label": "B",
          "text": "₹7,200"
        },
        {
          "label": "C",
          "text": "₹8,000"
        },
        {
          "label": "D",
          "text": "₹8,400"
        }
      ],
      "correctIndex": 1,
      "explanation": "From the pie chart, Food accounts for 30%. Food spending = 30% of ₹24,000 = 0.30 × 24,000 = ₹7,200.",
      "image": "/images/aptitude/set-a-pie-chart.png",
      "imageCaption": "Monthly Spending Distribution",
      "memoryTip": "Find 10% first (drop one zero: ₹2,400), then multiply by 3 for 30% ⇒ ₹7,200 in 2 seconds."
    },
    {
      "id": "apt-u-53",
      "number": 53,
      "topic": "Section D – Data Interpretation (51–55)",
      "question": "What is the combined percentage for books and other expenses?",
      "options": [
        {
          "label": "A",
          "text": "30%"
        },
        {
          "label": "B",
          "text": "35%"
        },
        {
          "label": "C",
          "text": "40%"
        },
        {
          "label": "D",
          "text": "45%"
        }
      ],
      "correctIndex": 1,
      "explanation": "From the pie chart, Books = 20% and Other = 15%. Combined share = 20% + 15% = 35%.",
      "image": "/images/aptitude/set-a-pie-chart.png",
      "imageCaption": "Monthly Spending Distribution",
      "memoryTip": "Combined pie-chart percentages add directly — no need to convert to rupee amounts unless asked."
    },
    {
      "id": "apt-u-54",
      "number": 54,
      "topic": "Section D – Data Interpretation (51–55)",
      "question": "What is the central angle for transport expenses?",
      "options": [
        {
          "label": "A",
          "text": "108°"
        },
        {
          "label": "B",
          "text": "120°"
        },
        {
          "label": "C",
          "text": "126°"
        },
        {
          "label": "D",
          "text": "144°"
        }
      ],
      "correctIndex": 2,
      "explanation": "From the pie chart, Transport = 35%. Central angle = 35% of 360° = (35/100) × 360° = 35 × 3.6° = 126°.",
      "image": "/images/aptitude/set-a-pie-chart.png",
      "imageCaption": "Monthly Spending Distribution",
      "memoryTip": "Pie-chart golden rule: 1% = 3.6° (and 5% = 18°, 10% = 36°), so 35% = 7 × 18° = 126°."
    },
    {
      "id": "apt-u-55",
      "number": 55,
      "topic": "Section D – Data Interpretation (51–55)",
      "question": "If books account for ₹4,800, what is the total monthly spending?",
      "options": [
        {
          "label": "A",
          "text": "₹20,000"
        },
        {
          "label": "B",
          "text": "₹22,000"
        },
        {
          "label": "C",
          "text": "₹24,000"
        },
        {
          "label": "D",
          "text": "₹26,000"
        }
      ],
      "correctIndex": 2,
      "explanation": "From the pie chart, Books = 20% = 1/5 of total spending. Since 20% = ₹4,800, Total = ₹4,800 × 5 = ₹24,000.",
      "image": "/images/aptitude/set-a-pie-chart.png",
      "imageCaption": "Monthly Spending Distribution",
      "memoryTip": "To recover 100% from a slice, multiply by (100 / slice%): 20% ⇒ ×5, 25% ⇒ ×4, 10% ⇒ ×10."
    },
    {
      "id": "apt-u-56",
      "number": 56,
      "topic": "Section E – Data Interpretation (56–60)",
      "question": "In which quarter were the most orders recorded?\n\n| Period | Q1 | Q2 | Q3 | Q4 |\n|---|---:|---:|---:|---:|\n| Orders / Visitors | 140 | 160 | 150 | 190 |",
      "options": [
        {
          "label": "A",
          "text": "Q1"
        },
        {
          "label": "B",
          "text": "Q2"
        },
        {
          "label": "C",
          "text": "Q3"
        },
        {
          "label": "D",
          "text": "Q4"
        }
      ],
      "correctIndex": 3,
      "explanation": "From the table: Q1 = 140, Q2 = 160, Q3 = 150, Q4 = 190. The highest number of orders was recorded in Q4 (190).",
      "memoryTip": "Scan the full row left-to-right before locking in the max so you don’t miss a higher value in the final column."
    },
    {
      "id": "apt-u-57",
      "number": 57,
      "topic": "Section E – Data Interpretation (56–60)",
      "question": "How many orders were recorded in Q1 and Q3 together?\n\n| Period | Q1 | Q2 | Q3 | Q4 |\n|---|---:|---:|---:|---:|\n| Orders / Visitors | 140 | 160 | 150 | 190 |",
      "options": [
        {
          "label": "A",
          "text": "280"
        },
        {
          "label": "B",
          "text": "290"
        },
        {
          "label": "C",
          "text": "300"
        },
        {
          "label": "D",
          "text": "310"
        }
      ],
      "correctIndex": 1,
      "explanation": "From the table, Q1 = 140 orders and Q3 = 150 orders. Together: 140 + 150 = 290 orders.",
      "memoryTip": "Watch non-adjacent columns (Q1 and Q3) carefully so you don’t accidentally add Q1 and Q2."
    },
    {
      "id": "apt-u-58",
      "number": 58,
      "topic": "Section E – Data Interpretation (56–60)",
      "question": "What is the average number of orders per quarter?\n\n| Period | Q1 | Q2 | Q3 | Q4 |\n|---|---:|---:|---:|---:|\n| Orders / Visitors | 140 | 160 | 150 | 190 |",
      "options": [
        {
          "label": "A",
          "text": "155"
        },
        {
          "label": "B",
          "text": "160"
        },
        {
          "label": "C",
          "text": "165"
        },
        {
          "label": "D",
          "text": "170"
        }
      ],
      "correctIndex": 1,
      "explanation": "Sum of all 4 quarters = 140 + 160 + 150 + 190 = 640 orders. Average per quarter = 640 / 4 = 160 orders.",
      "memoryTip": "Assumed-mean shortcut around 160: deviations are (−20) + 0 + (−10) + (+30) = 0, proving average = 160 instantly."
    },
    {
      "id": "apt-u-59",
      "number": 59,
      "topic": "Section E – Data Interpretation (56–60)",
      "question": "By how many orders did Q4 exceed Q2?\n\n| Period | Q1 | Q2 | Q3 | Q4 |\n|---|---:|---:|---:|---:|\n| Orders / Visitors | 140 | 160 | 150 | 190 |",
      "options": [
        {
          "label": "A",
          "text": "20"
        },
        {
          "label": "B",
          "text": "25"
        },
        {
          "label": "C",
          "text": "30"
        },
        {
          "label": "D",
          "text": "35"
        }
      ],
      "correctIndex": 2,
      "explanation": "From the table, Q4 = 190 orders and Q2 = 160 orders. Excess = 190 − 160 = 30 orders.",
      "memoryTip": "\"By how many did A exceed B\" means absolute difference (A − B), NOT percentage difference."
    },
    {
      "id": "apt-u-60",
      "number": 60,
      "topic": "Section E – Data Interpretation (56–60)",
      "question": "What is the ratio of Q1 orders to Q4 orders?\n\n| Period | Q1 | Q2 | Q3 | Q4 |\n|---|---:|---:|---:|---:|\n| Orders / Visitors | 140 | 160 | 150 | 190 |",
      "options": [
        {
          "label": "A",
          "text": "14:19"
        },
        {
          "label": "B",
          "text": "9:7"
        },
        {
          "label": "C",
          "text": "3:4"
        },
        {
          "label": "D",
          "text": "4:5"
        }
      ],
      "correctIndex": 0,
      "explanation": "From the table, Q1 = 140 and Q4 = 190. Dividing both by 10 gives the simplified ratio 140 : 190 = 14 : 19.",
      "memoryTip": "Preserve the exact order asked (\"Q1 to Q4\" = Q1 : Q4) and divide by the GCD (here 10; 19 is prime so 14:19 is lowest)."
    },
    {
      "id": "apt-u-61",
      "number": 61,
      "topic": "Aptitude Questions (1–40)",
      "question": "A price of ₹750 is reduced by 8%. What is the new price?",
      "options": [
        {
          "label": "A",
          "text": "₹680"
        },
        {
          "label": "B",
          "text": "₹690"
        },
        {
          "label": "C",
          "text": "₹700"
        },
        {
          "label": "D",
          "text": "₹710"
        }
      ],
      "correctIndex": 1,
      "explanation": "Discount = 8% of ₹750 = (8/100) × 750 = ₹60. New price = ₹750 − ₹60 = ₹690.",
      "memoryTip": "Percentage symmetry trick: 8% of 750 = 750% of 8 = 7.5 × 8 = 60, then subtract from 750 ⇒ ₹690."
    },
    {
      "id": "apt-u-62",
      "number": 62,
      "topic": "Aptitude Questions (1–40)",
      "question": "The ratio of red to blue flags is 3:8. If there are 55 flags, how many are red?",
      "options": [
        {
          "label": "A",
          "text": "12"
        },
        {
          "label": "B",
          "text": "15"
        },
        {
          "label": "C",
          "text": "18"
        },
        {
          "label": "D",
          "text": "20"
        }
      ],
      "correctIndex": 1,
      "explanation": "Total ratio parts = 3 + 8 = 11, so 1 part = 55 / 11 = 5 flags. Red flags = 3 parts = 3 × 5 = 15.",
      "memoryTip": "Red = Total × [red / (red + blue)] = 55 × (3/11) = 15; check that 15 + 40 = 55."
    },
    {
      "id": "apt-u-63",
      "number": 63,
      "topic": "Aptitude Questions (1–40)",
      "question": "A dozen eggs cost ₹72. What is the cost of 20 eggs at the same rate?",
      "options": [
        {
          "label": "A",
          "text": "₹100"
        },
        {
          "label": "B",
          "text": "₹110"
        },
        {
          "label": "C",
          "text": "₹120"
        },
        {
          "label": "D",
          "text": "₹125"
        }
      ],
      "correctIndex": 2,
      "explanation": "1 dozen = 12 eggs costing ₹72 ⇒ 1 egg = 72 / 12 = ₹6. Therefore, 20 eggs cost 20 × ₹6 = ₹120.",
      "memoryTip": "Remember 1 dozen = 12 (1 score = 20, 1 gross = 144); find unit cost first, then scale by the new quantity."
    },
    {
      "id": "apt-u-64",
      "number": 64,
      "topic": "Aptitude Questions (1–40)",
      "question": "The average of 7 values is 24. If one value 30 is replaced by 16, what is the new average?",
      "options": [
        {
          "label": "A",
          "text": "21"
        },
        {
          "label": "B",
          "text": "22"
        },
        {
          "label": "C",
          "text": "23"
        },
        {
          "label": "D",
          "text": "24"
        }
      ],
      "correctIndex": 1,
      "explanation": "Replacing 30 with 16 changes the sum by 16 − 30 = −14. Across 7 values, average shifts by −14 / 7 = −2 ⇒ 24 − 2 = 22.",
      "memoryTip": "Replacement shortcut: New Avg = Old Avg + (New Value − Old Value) / n — never waste time computing the full sum."
    },
    {
      "id": "apt-u-65",
      "number": 65,
      "topic": "Aptitude Questions (1–40)",
      "question": "Find the simple interest on ₹3,600 at 7.5% per annum for 2 years.",
      "options": [
        {
          "label": "A",
          "text": "₹480"
        },
        {
          "label": "B",
          "text": "₹510"
        },
        {
          "label": "C",
          "text": "₹540"
        },
        {
          "label": "D",
          "text": "₹560"
        }
      ],
      "correctIndex": 2,
      "explanation": "Simple Interest SI = (P × R × T) / 100 = (3,600 × 7.5 × 2) / 100 = 36 × 15 = ₹540.",
      "memoryTip": "Multiply R × T first (7.5 × 2 = 15%): 15% of 3,600 = 10% (360) + 5% (180) = ₹540."
    },
    {
      "id": "apt-u-66",
      "number": 66,
      "topic": "Aptitude Questions (1–40)",
      "question": "A pipe fills a reservoir in 6 hours and another in 12 hours. How long will both take together?",
      "options": [
        {
          "label": "A",
          "text": "3 hours"
        },
        {
          "label": "B",
          "text": "4 hours"
        },
        {
          "label": "C",
          "text": "5 hours"
        },
        {
          "label": "D",
          "text": "6 hours"
        }
      ],
      "correctIndex": 1,
      "explanation": "Combined 1-hour fill rate = 1/6 + 1/12 = (2 + 1)/12 = 3/12 = 1/4 of the reservoir. Time together = 4 hours.",
      "memoryTip": "When one pipe takes twice as long as another (a and 2a), together they always take (2/3)a: (2/3) × 6 = 4 hours."
    },
    {
      "id": "apt-u-67",
      "number": 67,
      "topic": "Aptitude Questions (1–40)",
      "question": "A 240 m train passes a signal post in 16 seconds. Find its speed in km/h.",
      "options": [
        {
          "label": "A",
          "text": "45"
        },
        {
          "label": "B",
          "text": "50"
        },
        {
          "label": "C",
          "text": "54"
        },
        {
          "label": "D",
          "text": "60"
        }
      ],
      "correctIndex": 2,
      "explanation": "Speed = Distance / Time = 240 m / 16 s = 15 m/s. Converting to km/h: 15 × (18/5) = 54 km/h.",
      "memoryTip": "A signal post has negligible width, so distance = train length; multiply m/s by 18/5 to get km/h."
    },
    {
      "id": "apt-u-68",
      "number": 68,
      "topic": "Aptitude Questions (1–40)",
      "question": "A car covers 96 km in 1 hour 36 minutes. Find its average speed.",
      "options": [
        {
          "label": "A",
          "text": "54 km/h"
        },
        {
          "label": "B",
          "text": "60 km/h"
        },
        {
          "label": "C",
          "text": "64 km/h"
        },
        {
          "label": "D",
          "text": "72 km/h"
        }
      ],
      "correctIndex": 1,
      "explanation": "Convert time to hours: 1 hr 36 min = 1 + 36/60 = 1.6 hours (8/5 hr). Average speed = 96 / 1.6 = 60 km/h.",
      "memoryTip": "36 min = 36/60 = 0.6 hr (every 6 min = 0.1 hr), so 1 h 36 m = 1.6 hr = 8/5 hr ⇒ 96 × 5/8 = 60 km/h."
    },
    {
      "id": "apt-u-69",
      "number": 69,
      "topic": "Aptitude Questions (1–40)",
      "question": "A coin is tossed three times. What is the probability of getting exactly three tails?",
      "options": [
        {
          "label": "A",
          "text": "1/2"
        },
        {
          "label": "B",
          "text": "1/4"
        },
        {
          "label": "C",
          "text": "1/8"
        },
        {
          "label": "D",
          "text": "3/8"
        }
      ],
      "correctIndex": 2,
      "explanation": "Tossing a fair coin 3 times yields 2³ = 8 equally likely outcomes. Only 1 outcome (TTT) has three tails ⇒ P = 1/8.",
      "memoryTip": "Independent tosses multiply: P(T, T, T) = (1/2) × (1/2) × (1/2) = (1/2)³ = 1/8."
    },
    {
      "id": "apt-u-70",
      "number": 70,
      "topic": "Aptitude Questions (1–40)",
      "question": "One integer is selected from 1 to 10. What is the probability that it is a prime number?",
      "options": [
        {
          "label": "A",
          "text": "1/5"
        },
        {
          "label": "B",
          "text": "2/5"
        },
        {
          "label": "C",
          "text": "1/2"
        },
        {
          "label": "D",
          "text": "3/5"
        }
      ],
      "correctIndex": 1,
      "explanation": "Prime numbers from 1 to 10 are {2, 3, 5, 7} (4 primes; note 1 is neither prime nor composite). Probability = 4/10 = 2/5.",
      "memoryTip": "Classic exam trap: 1 is NOT prime and 2 IS the only even prime — always count {2, 3, 5, 7} carefully."
    },
    {
      "id": "apt-u-71",
      "number": 71,
      "topic": "Aptitude Questions (1–40)",
      "question": "Statements: All nurses are trained. Some trained people are volunteers. Conclusions: I. All nurses are trained. II. Some nurses are volunteers.",
      "options": [
        {
          "label": "A",
          "text": "Only I follows"
        },
        {
          "label": "B",
          "text": "Only II follows"
        },
        {
          "label": "C",
          "text": "Both follow"
        },
        {
          "label": "D",
          "text": "Neither follows"
        }
      ],
      "correctIndex": 0,
      "explanation": "Premise 1 directly guarantees Conclusion I (\"All nurses are trained\"). Conclusion II (\"Some nurses are volunteers\") does not follow because the trained volunteers need not overlap with nurses.",
      "memoryTip": "Draw two separate circles (Nurses, Volunteers) inside Trained — if a valid Venn diagram disproves a conclusion, it fails."
    },
    {
      "id": "apt-u-72",
      "number": 72,
      "topic": "Aptitude Questions (1–40)",
      "question": "Statement: The examination hall doors will close at 10:00 a.m. Conclusion: I. Candidates should arrive before 10:00 a.m. II. The examination is cancelled.",
      "options": [
        {
          "label": "A",
          "text": "Only I follows"
        },
        {
          "label": "B",
          "text": "Only II follows"
        },
        {
          "label": "C",
          "text": "Both follow"
        },
        {
          "label": "D",
          "text": "Neither follows"
        }
      ],
      "correctIndex": 0,
      "explanation": "Because the exam hall doors close at 10:00 a.m., candidates must arrive before 10:00 a.m. to enter (Conclusion I follows). Conclusion II (\"cancelled\") contradicts the statement.",
      "memoryTip": "In Statement–Conclusion questions, test if the conclusion is a direct practical consequence (I) vs an unsupported contradiction (II)."
    },
    {
      "id": "apt-u-73",
      "number": 73,
      "topic": "Aptitude Questions (1–40)",
      "question": "Statements: Some books are novels. All novels are fiction. Conclusions: I. Some books are fiction. II. All books are fiction.",
      "options": [
        {
          "label": "A",
          "text": "Only I follows"
        },
        {
          "label": "B",
          "text": "Only II follows"
        },
        {
          "label": "C",
          "text": "Both follow"
        },
        {
          "label": "D",
          "text": "Neither follows"
        }
      ],
      "correctIndex": 0,
      "explanation": "Books that are novels must also be fiction (since all novels are fiction), so Conclusion I (\"Some books are fiction\") follows. Conclusion II (\"All books are fiction\") fails because non-novel books can be non-fiction.",
      "memoryTip": "\"Some A are B\" + \"All B are C\" guarantees ONLY \"Some A are C\" — never upgrade \"Some\" to \"All\"."
    },
    {
      "id": "apt-u-74",
      "number": 74,
      "topic": "Aptitude Questions (1–40)",
      "question": "Statements: No metal is transparent. All glass objects are transparent. Conclusions: I. No glass object is metal. II. Some metals are glass objects.",
      "options": [
        {
          "label": "A",
          "text": "Only I follows"
        },
        {
          "label": "B",
          "text": "Only II follows"
        },
        {
          "label": "C",
          "text": "Both follow"
        },
        {
          "label": "D",
          "text": "Neither follows"
        }
      ],
      "correctIndex": 0,
      "explanation": "All glass objects lie inside Transparent, while Metal is completely disjoint from Transparent ⇒ Glass and Metal cannot overlap, so Conclusion I (\"No glass object is metal\") follows and II fails.",
      "memoryTip": "Re-order premises into a chain: \"All Glass are Transparent\" + \"No Transparent is Metal\" ⇒ \"No Glass is Metal\"."
    },
    {
      "id": "apt-u-75",
      "number": 75,
      "topic": "Aptitude Questions (1–40)",
      "question": "In a code, each letter is replaced by the next letter in the alphabet. How is PLANE coded?",
      "options": [
        {
          "label": "A",
          "text": "QMBOF"
        },
        {
          "label": "B",
          "text": "QLBOF"
        },
        {
          "label": "C",
          "text": "QMBNF"
        },
        {
          "label": "D",
          "text": "PMBOF"
        }
      ],
      "correctIndex": 0,
      "explanation": "Shifting each letter of PLANE forward by +1 gives: P→Q, L→M, A→B, N→O, E→F ⇒ QMBOF.",
      "memoryTip": "Write the target word vertically and step +1 letter by letter; cross-check the middle letters (L→M, N→O) against distractors."
    },
    {
      "id": "apt-u-76",
      "number": 76,
      "topic": "Aptitude Questions (1–40)",
      "question": "If each letter is moved two places forward, how is HOUSE coded?",
      "options": [
        {
          "label": "A",
          "text": "JQWUG"
        },
        {
          "label": "B",
          "text": "JQWTF"
        },
        {
          "label": "C",
          "text": "IQWUG"
        },
        {
          "label": "D",
          "text": "JPVUG"
        }
      ],
      "correctIndex": 0,
      "explanation": "Shifting each letter of HOUSE forward by +2 gives: H→J, O→Q, U→W, S→U, E→G ⇒ JQWUG.",
      "memoryTip": "Count +2 cleanly (skip one letter in between: H[i]J, O[p]Q, U[v]W, S[t]U, E[f]G) to avoid off-by-one slips."
    },
    {
      "id": "apt-u-77",
      "number": 77,
      "topic": "Aptitude Questions (1–40)",
      "question": "Facing south, Vikram turns left, then right, then right again. Which direction is he facing?",
      "options": [
        {
          "label": "A",
          "text": "North"
        },
        {
          "label": "B",
          "text": "South"
        },
        {
          "label": "C",
          "text": "East"
        },
        {
          "label": "D",
          "text": "West"
        }
      ],
      "correctIndex": 3,
      "explanation": "Starting at South: 1st turn Left → East; 2nd turn Right → South; 3rd turn Right → West.",
      "memoryTip": "Cancel opposite turns first! One Left + one Right = 0, leaving a single Right turn (90° CW) from South → West."
    },
    {
      "id": "apt-u-78",
      "number": 78,
      "topic": "Aptitude Questions (1–40)",
      "question": "A woman walks 11 m west, then 5 m south, then 11 m east. How far is she from her starting point?",
      "options": [
        {
          "label": "A",
          "text": "5 m"
        },
        {
          "label": "B",
          "text": "11 m"
        },
        {
          "label": "C",
          "text": "16 m"
        },
        {
          "label": "D",
          "text": "27 m"
        }
      ],
      "correctIndex": 0,
      "explanation": "Moving 11 m west and then 11 m east cancels out horizontal movement (11 − 11 = 0 m), leaving a net displacement of 5 m south from the start.",
      "memoryTip": "Equal opposite moves (11 m W and 11 m E) cancel completely — the answer is simply the remaining perpendicular leg (5 m)."
    },
    {
      "id": "apt-u-79",
      "number": 79,
      "topic": "Aptitude Questions (1–40)",
      "question": "Pooja is the daughter of Ramesh. Ramesh is the son of Kavita. How is Kavita related to Pooja?",
      "options": [
        {
          "label": "A",
          "text": "Aunt"
        },
        {
          "label": "B",
          "text": "Grandmother"
        },
        {
          "label": "C",
          "text": "Mother"
        },
        {
          "label": "D",
          "text": "Sister"
        }
      ],
      "correctIndex": 1,
      "explanation": "Ramesh is Pooja’s father, and Ramesh is Kavita’s son ⇒ Kavita is the mother of Pooja’s father, making Kavita Pooja’s Grandmother.",
      "memoryTip": "Count generations: Pooja (0) ↑ Ramesh (+1, father) ↑ Kavita (+2, female parent) ⇒ paternal Grandmother."
    },
    {
      "id": "apt-u-80",
      "number": 80,
      "topic": "Aptitude Questions (1–40)",
      "question": "Arun says, “The woman in the photograph is my father’s mother.” Who is the woman to Arun?",
      "options": [
        {
          "label": "A",
          "text": "Aunt"
        },
        {
          "label": "B",
          "text": "Mother"
        },
        {
          "label": "C",
          "text": "Grandmother"
        },
        {
          "label": "D",
          "text": "Sister"
        }
      ],
      "correctIndex": 2,
      "explanation": "Arun’s father’s mother is the female parent of Arun’s father — two generations above Arun on the paternal side — so she is Arun’s Grandmother.",
      "memoryTip": "Break possessive chains right-to-left: \"my father’s mother\" = parent of father = paternal Grandmother."
    },
    {
      "id": "apt-u-81",
      "number": 81,
      "topic": "Aptitude Questions (1–40)",
      "question": "A sum is shared in the ratio 2:3:5. If the largest share is ₹450, what is the total amount?",
      "options": [
        {
          "label": "A",
          "text": "₹800"
        },
        {
          "label": "B",
          "text": "₹850"
        },
        {
          "label": "C",
          "text": "₹900"
        },
        {
          "label": "D",
          "text": "₹950"
        }
      ],
      "correctIndex": 2,
      "explanation": "In ratio 2:3:5, the largest share is 5 parts = ₹450 ⇒ 1 part = 450 / 5 = ₹90. Total amount = (2 + 3 + 5) = 10 parts = 10 × ₹90 = ₹900.",
      "memoryTip": "Notice 5 is exactly half of (2 + 3 + 5 = 10), so the largest share is 50% of the total ⇒ Total = 2 × ₹450 = ₹900."
    },
    {
      "id": "apt-u-82",
      "number": 82,
      "topic": "Aptitude Questions (1–40)",
      "question": "An item costing ₹1,500 is sold at a loss of 12%. Find its selling price.",
      "options": [
        {
          "label": "A",
          "text": "₹1,280"
        },
        {
          "label": "B",
          "text": "₹1,300"
        },
        {
          "label": "C",
          "text": "₹1,320"
        },
        {
          "label": "D",
          "text": "₹1,350"
        }
      ],
      "correctIndex": 2,
      "explanation": "Loss = 12% of ₹1,500 = ₹180. Selling Price SP = CP × (1 − 0.12) = 1,500 × 0.88 = ₹1,320.",
      "memoryTip": "Compute 10% (150) + 2% (30) = 180 and subtract from CP (1,500 − 180 = ₹1,320) to avoid long decimal multiplication."
    },
    {
      "id": "apt-u-83",
      "number": 83,
      "topic": "Aptitude Questions (1–40)",
      "question": "The length and breadth of a rectangle are 15 cm and 8 cm. Find its diagonal.",
      "options": [
        {
          "label": "A",
          "text": "16 cm"
        },
        {
          "label": "B",
          "text": "17 cm"
        },
        {
          "label": "C",
          "text": "18 cm"
        },
        {
          "label": "D",
          "text": "19 cm"
        }
      ],
      "correctIndex": 1,
      "explanation": "By Pythagoras’ theorem, Diagonal = √(l² + b²) = √(15² + 8²) = √(225 + 64) = √289 = 17 cm.",
      "memoryTip": "Spot the standard (8, 15, 17) Pythagorean triple immediately — diagonal = 17 cm with zero calculation."
    },
    {
      "id": "apt-u-84",
      "number": 84,
      "topic": "Aptitude Questions (1–40)",
      "question": "A can finish a task in 20 days. After working alone for 5 days, what fraction of the task remains?",
      "options": [
        {
          "label": "A",
          "text": "1/4"
        },
        {
          "label": "B",
          "text": "1/2"
        },
        {
          "label": "C",
          "text": "3/4"
        },
        {
          "label": "D",
          "text": "4/5"
        }
      ],
      "correctIndex": 2,
      "explanation": "In 5 days, A completes 5/20 = 1/4 of the task. Remaining fraction = 1 − 1/4 = 3/4.",
      "memoryTip": "Read carefully whether the question asks for work DONE (t/T = 1/4) or work REMAINING (1 − t/T = 3/4)."
    },
    {
      "id": "apt-u-85",
      "number": 85,
      "topic": "Aptitude Questions (1–40)",
      "question": "A bus travels 210 km at 70 km/h. How long does it take?",
      "options": [
        {
          "label": "A",
          "text": "2 hours"
        },
        {
          "label": "B",
          "text": "2.5 hours"
        },
        {
          "label": "C",
          "text": "3 hours"
        },
        {
          "label": "D",
          "text": "3.5 hours"
        }
      ],
      "correctIndex": 2,
      "explanation": "Time = Distance / Speed = 210 km / 70 km/h = 3 hours.",
      "memoryTip": "Use the DST triangle (D = S × T): check that units match (km and km/h → hours), then divide 210 ÷ 70 = 3."
    },
    {
      "id": "apt-u-86",
      "number": 86,
      "topic": "Aptitude Questions (1–40)",
      "question": "A person travels equal distances at 30 km/h and 60 km/h. What is the average speed for the whole journey?",
      "options": [
        {
          "label": "A",
          "text": "35 km/h"
        },
        {
          "label": "B",
          "text": "40 km/h"
        },
        {
          "label": "C",
          "text": "45 km/h"
        },
        {
          "label": "D",
          "text": "50 km/h"
        }
      ],
      "correctIndex": 1,
      "explanation": "For two equal distances at speeds a = 30 and b = 60 km/h, Average Speed = 2ab/(a + b) = (2 × 30 × 60)/(30 + 60) = 3,600 / 90 = 40 km/h.",
      "memoryTip": "NEVER take the arithmetic mean (45 km/h) for equal distances! Always use the harmonic mean 2ab/(a + b), which is always smaller."
    },
    {
      "id": "apt-u-87",
      "number": 87,
      "topic": "Aptitude Questions (1–40)",
      "question": "The average of 5 consecutive even numbers is 26. What is the largest number?",
      "options": [
        {
          "label": "A",
          "text": "28"
        },
        {
          "label": "B",
          "text": "30"
        },
        {
          "label": "C",
          "text": "32"
        },
        {
          "label": "D",
          "text": "34"
        }
      ],
      "correctIndex": 1,
      "explanation": "For an odd count (5) of consecutive even numbers, the average equals the middle (3rd) number = 26. The sequence is 22, 24, 26, 28, 30 ⇒ largest = 30.",
      "memoryTip": "For n consecutive even/odd numbers with average M, Largest = M + (n − 1) and Smallest = M − (n − 1) ⇒ 26 + 4 = 30."
    },
    {
      "id": "apt-u-88",
      "number": 88,
      "topic": "Aptitude Questions (1–40)",
      "question": "A box has 7 orange and 5 purple balls. What is the probability of selecting a purple ball?",
      "options": [
        {
          "label": "A",
          "text": "5/12"
        },
        {
          "label": "B",
          "text": "7/12"
        },
        {
          "label": "C",
          "text": "1/3"
        },
        {
          "label": "D",
          "text": "1/2"
        }
      ],
      "correctIndex": 0,
      "explanation": "Total balls = 7 orange + 5 purple = 12. Probability of selecting a purple ball = 5/12.",
      "memoryTip": "Always sum ALL categories for the denominator first (7 + 5 = 12), not just the other colour."
    },
    {
      "id": "apt-u-89",
      "number": 89,
      "topic": "Aptitude Questions (1–40)",
      "question": "Statements: All athletes exercise daily. Some students are athletes. Conclusions: I. Some students exercise daily. II. All students exercise daily.",
      "options": [
        {
          "label": "A",
          "text": "Only I follows"
        },
        {
          "label": "B",
          "text": "Only II follows"
        },
        {
          "label": "C",
          "text": "Both follow"
        },
        {
          "label": "D",
          "text": "Neither follows"
        }
      ],
      "correctIndex": 0,
      "explanation": "Students who are athletes must exercise daily (since all athletes do), so Conclusion I (\"Some students exercise daily\") follows. Conclusion II (\"All students exercise daily\") fails because non-athlete students are not covered.",
      "memoryTip": "\"Some A are B\" + \"All B are C\" ALWAYS implies \"Some A are C\" — never \"All A are C\"."
    },
    {
      "id": "apt-u-90",
      "number": 90,
      "topic": "Aptitude Questions (1–40)",
      "question": "In a code, RAIN is written as SBJO. How is WIND written?",
      "options": [
        {
          "label": "A",
          "text": "XJOE"
        },
        {
          "label": "B",
          "text": "XJOF"
        },
        {
          "label": "C",
          "text": "VJME"
        },
        {
          "label": "D",
          "text": "XHOF"
        }
      ],
      "correctIndex": 0,
      "explanation": "Compare RAIN → SBJO: every letter shifts +1 (R→S, A→B, I→J, N→O). Applying +1 to WIND gives W→X, I→J, N→O, D→E ⇒ XJOE.",
      "memoryTip": "Verify the shift on the first and last letters (R→S, N→O ⇒ +1), then encode W→X and D→E to lock onto XJOE fast."
    },
    {
      "id": "apt-u-91",
      "number": 91,
      "topic": "Aptitude Questions (1–40)",
      "question": "M is the sister of N. N is the son of T. How is M related to T?",
      "options": [
        {
          "label": "A",
          "text": "Daughter"
        },
        {
          "label": "B",
          "text": "Mother"
        },
        {
          "label": "C",
          "text": "Aunt"
        },
        {
          "label": "D",
          "text": "Cousin"
        }
      ],
      "correctIndex": 0,
      "explanation": "N is T’s son and M is N’s sister (female sibling), so M is also T’s child — specifically, T’s Daughter.",
      "memoryTip": "Gender of T does not matter here: regardless of whether T is father or mother, the sister of T’s son is T’s Daughter."
    },
    {
      "id": "apt-u-92",
      "number": 92,
      "topic": "Aptitude Questions (1–40)",
      "question": "A person moves 6 km north, 8 km east and 6 km south. In which direction is the person from the starting point?",
      "options": [
        {
          "label": "A",
          "text": "North"
        },
        {
          "label": "B",
          "text": "South"
        },
        {
          "label": "C",
          "text": "East"
        },
        {
          "label": "D",
          "text": "West"
        }
      ],
      "correctIndex": 2,
      "explanation": "6 km north and 6 km south cancel vertically (0 km N–S), leaving the person 8 km due East of the starting point.",
      "memoryTip": "Watch the question phrasing: \"from the starting point\" asks where the person IS relative to start (East), not which way they face."
    },
    {
      "id": "apt-u-93",
      "number": 93,
      "topic": "Aptitude Questions (1–40)",
      "question": "A town has 2,400 households. If 15% use solar power, how many households use solar power?",
      "options": [
        {
          "label": "A",
          "text": "300"
        },
        {
          "label": "B",
          "text": "320"
        },
        {
          "label": "C",
          "text": "360"
        },
        {
          "label": "D",
          "text": "400"
        }
      ],
      "correctIndex": 2,
      "explanation": "Solar households = 15% of 2,400 = (15/100) × 2,400 = 15 × 24 = 360 households.",
      "memoryTip": "Split 15% into 10% + 5%: 10% of 2,400 = 240, half of that (5%) = 120 ⇒ 240 + 120 = 360."
    },
    {
      "id": "apt-u-94",
      "number": 94,
      "topic": "Aptitude Questions (1–40)",
      "question": "A trader buys 40 pens for ₹600 and sells each pen for ₹18. Find the total profit.",
      "options": [
        {
          "label": "A",
          "text": "₹100"
        },
        {
          "label": "B",
          "text": "₹120"
        },
        {
          "label": "C",
          "text": "₹140"
        },
        {
          "label": "D",
          "text": "₹160"
        }
      ],
      "correctIndex": 1,
      "explanation": "Total Cost Price CP = ₹600. Total Selling Price SP = 40 × ₹18 = ₹720. Total Profit = SP − CP = 720 − 600 = ₹120.",
      "memoryTip": "Or use per-unit profit: CP per pen = 600/40 = ₹15, profit/pen = 18 − 15 = ₹3 ⇒ 40 × 3 = ₹120."
    },
    {
      "id": "apt-u-95",
      "number": 95,
      "topic": "Aptitude Questions (1–40)",
      "question": "A principal of ₹2,500 earns ₹375 as simple interest in 3 years. Find the annual rate.",
      "options": [
        {
          "label": "A",
          "text": "4%"
        },
        {
          "label": "B",
          "text": "5%"
        },
        {
          "label": "C",
          "text": "6%"
        },
        {
          "label": "D",
          "text": "7%"
        }
      ],
      "correctIndex": 1,
      "explanation": "From SI = (P × R × T)/100, Rate R = (SI × 100)/(P × T) = (375 × 100)/(2,500 × 3) = 37,500 / 7,500 = 5% per annum.",
      "memoryTip": "Find 1-year interest first: 375 / 3 = ₹125/yr, then express as % of ₹2,500 ⇒ (125 / 2,500) × 100 = 5%."
    },
    {
      "id": "apt-u-96",
      "number": 96,
      "topic": "Aptitude Questions (1–40)",
      "question": "A boat's speed in still water is 12 km/h and stream speed is 3 km/h. Find its upstream speed.",
      "options": [
        {
          "label": "A",
          "text": "8 km/h"
        },
        {
          "label": "B",
          "text": "9 km/h"
        },
        {
          "label": "C",
          "text": "15 km/h"
        },
        {
          "label": "D",
          "text": "18 km/h"
        }
      ],
      "correctIndex": 1,
      "explanation": "Upstream speed = Speed in still water − Speed of stream = 12 − 3 = 9 km/h.",
      "memoryTip": "Upstream fights the current (u − v); Downstream rides the current (u + v). Watch out for the 15 km/h distractor!"
    },
    {
      "id": "apt-u-97",
      "number": 97,
      "topic": "Aptitude Questions (1–40)",
      "question": "If 9 machines produce 450 units in a day, how many units will 12 similar machines produce?",
      "options": [
        {
          "label": "A",
          "text": "500"
        },
        {
          "label": "B",
          "text": "550"
        },
        {
          "label": "C",
          "text": "600"
        },
        {
          "label": "D",
          "text": "650"
        }
      ],
      "correctIndex": 2,
      "explanation": "Output per machine = 450 / 9 = 50 units/day. For 12 similar machines: 12 × 50 = 600 units.",
      "memoryTip": "Direct proportion shortcut: machines scale by 12/9 = 4/3, so output = 450 × 4/3 = 600 units."
    },
    {
      "id": "apt-u-98",
      "number": 98,
      "topic": "Aptitude Questions (1–40)",
      "question": "A number is chosen from 1 to 12. What is the probability that it is a multiple of 4?",
      "options": [
        {
          "label": "A",
          "text": "1/6"
        },
        {
          "label": "B",
          "text": "1/4"
        },
        {
          "label": "C",
          "text": "1/3"
        },
        {
          "label": "D",
          "text": "1/2"
        }
      ],
      "correctIndex": 1,
      "explanation": "Multiples of 4 between 1 and 12 are {4, 8, 12} (3 numbers out of 12). Probability = 3/12 = 1/4.",
      "memoryTip": "Count multiples of k in 1..N quickly via floor(N / k) = floor(12 / 4) = 3, then divide by N ⇒ 3/12 = 1/4."
    },
    {
      "id": "apt-u-99",
      "number": 99,
      "topic": "Aptitude Questions (1–40)",
      "question": "Statements: All roses are plants. No plant is made of plastic. Conclusions: I. No rose is made of plastic. II. Some plastic objects are roses.",
      "options": [
        {
          "label": "A",
          "text": "Only I follows"
        },
        {
          "label": "B",
          "text": "Only II follows"
        },
        {
          "label": "C",
          "text": "Both follow"
        },
        {
          "label": "D",
          "text": "Neither follows"
        }
      ],
      "correctIndex": 0,
      "explanation": "Since Roses ⊂ Plants and Plants ∩ Plastic = ∅, no rose can be made of plastic (Conclusion I follows). Conclusion II directly contradicts Conclusion I and fails.",
      "memoryTip": "\"All A are B\" + \"No B is C\" ALWAYS yields \"No A is C\" — any positive overlap (\"Some C are A\") is automatically false."
    },
    {
      "id": "apt-u-100",
      "number": 100,
      "topic": "Aptitude Questions (1–40)",
      "question": "If each letter is replaced by the previous letter, how is MANGO coded?",
      "options": [
        {
          "label": "A",
          "text": "LZMFN"
        },
        {
          "label": "B",
          "text": "LZNGN"
        },
        {
          "label": "C",
          "text": "NZOHP"
        },
        {
          "label": "D",
          "text": "LZMFQ"
        }
      ],
      "correctIndex": 0,
      "explanation": "Shifting each letter of MANGO backward by −1 (with cyclic wrap A→Z): M→L, A→Z, N→M, G→F, O→N ⇒ LZMFN.",
      "memoryTip": "Remember cyclic wrap-around in alphabet coding: previous letter of A is Z, and next letter of Z is A."
    },
    {
      "id": "apt-u-101",
      "number": 101,
      "topic": "Section B – Data Interpretation (41–45)",
      "question": "Revenue was greatest in which year?",
      "options": [
        {
          "label": "A",
          "text": "2021"
        },
        {
          "label": "B",
          "text": "2022"
        },
        {
          "label": "C",
          "text": "2023"
        },
        {
          "label": "D",
          "text": "2024"
        }
      ],
      "correctIndex": 3,
      "explanation": "From the \"Year-wise Revenue\" line chart: 2021 = ₹45, 2022 = ₹54, 2023 = ₹48, 2024 = ₹72 lakh. Revenue peaked in 2024.",
      "image": "/images/aptitude/set-b-line-chart.png",
      "imageCaption": "Year-wise Revenue",
      "memoryTip": "Locate the highest point visually and confirm its printed label (72) directly above the marker."
    },
    {
      "id": "apt-u-102",
      "number": 102,
      "topic": "Section B – Data Interpretation (41–45)",
      "question": "What was the increase in revenue from 2021 to 2022?",
      "options": [
        {
          "label": "A",
          "text": "₹7 lakh"
        },
        {
          "label": "B",
          "text": "₹8 lakh"
        },
        {
          "label": "C",
          "text": "₹9 lakh"
        },
        {
          "label": "D",
          "text": "₹10 lakh"
        }
      ],
      "correctIndex": 2,
      "explanation": "From the line chart, 2021 revenue = ₹45 lakh and 2022 revenue = ₹54 lakh. Increase = 54 − 45 = ₹9 lakh.",
      "image": "/images/aptitude/set-b-line-chart.png",
      "imageCaption": "Year-wise Revenue",
      "memoryTip": "Absolute increase = Later − Earlier (₹9 lakh); only divide by 45 if the question explicitly asks for \"% increase\"."
    },
    {
      "id": "apt-u-103",
      "number": 103,
      "topic": "Section B – Data Interpretation (41–45)",
      "question": "What was the average revenue over the four years?",
      "options": [
        {
          "label": "A",
          "text": "₹54.5 lakh"
        },
        {
          "label": "B",
          "text": "₹54.75 lakh"
        },
        {
          "label": "C",
          "text": "₹55 lakh"
        },
        {
          "label": "D",
          "text": "₹57 lakh"
        }
      ],
      "correctIndex": 1,
      "explanation": "Sum of all 4 years = 45 + 54 + 48 + 72 = ₹219 lakh. Average = 219 / 4 = ₹54.75 lakh.",
      "image": "/images/aptitude/set-b-line-chart.png",
      "imageCaption": "Year-wise Revenue",
      "memoryTip": "Divide 219 by 4 cleanly as 200/4 (50) + 16/4 (4) + 3/4 (0.75) = 54.75 — never confuse 3/4 with 0.5."
    },
    {
      "id": "apt-u-104",
      "number": 104,
      "topic": "Section B – Data Interpretation (41–45)",
      "question": "What was the percentage rise from 2023 to 2024?",
      "options": [
        {
          "label": "A",
          "text": "40%"
        },
        {
          "label": "B",
          "text": "45%"
        },
        {
          "label": "C",
          "text": "50%"
        },
        {
          "label": "D",
          "text": "55%"
        }
      ],
      "correctIndex": 2,
      "explanation": "Revenue rose from ₹48 lakh (2023) to ₹72 lakh (2024), an increase of 24. % rise = (24 / 48) × 100 = 50%.",
      "image": "/images/aptitude/set-b-line-chart.png",
      "imageCaption": "Year-wise Revenue",
      "memoryTip": "Always use the STARTING year (2023 = 48) as the denominator: 24 is exactly half of 48 ⇒ 50%."
    },
    {
      "id": "apt-u-105",
      "number": 105,
      "topic": "Section B – Data Interpretation (41–45)",
      "question": "Which year recorded a fall compared with the previous year?",
      "options": [
        {
          "label": "A",
          "text": "2022"
        },
        {
          "label": "B",
          "text": "2023"
        },
        {
          "label": "C",
          "text": "2024"
        },
        {
          "label": "D",
          "text": "None"
        }
      ],
      "correctIndex": 1,
      "explanation": "Comparing consecutive years: 2021→2022 rose (45→54), 2022→2023 fell (54→48), and 2023→2024 rose (48→72). Only 2023 recorded a fall.",
      "image": "/images/aptitude/set-b-line-chart.png",
      "imageCaption": "Year-wise Revenue",
      "memoryTip": "Follow the line left-to-right: a downward slope always signals a drop in the year at the lower right end."
    },
    {
      "id": "apt-u-106",
      "number": 106,
      "topic": "Section C – Data Interpretation (46–50)",
      "question": "Which team processed the maximum units?",
      "options": [
        {
          "label": "A",
          "text": "Team A"
        },
        {
          "label": "B",
          "text": "Team B"
        },
        {
          "label": "C",
          "text": "Team C"
        },
        {
          "label": "D",
          "text": "Team D"
        }
      ],
      "correctIndex": 2,
      "explanation": "From the \"Units Processed by Teams\" bar chart: A = 32, B = 24, C = 40, D = 28, E = 36. Maximum is Team C (40 units).",
      "image": "/images/aptitude/set-b-bar-chart.png",
      "imageCaption": "Units Processed by Teams",
      "memoryTip": "Verify both the tallest bar and the exact team label beneath it on the X-axis (Team C = 40)."
    },
    {
      "id": "apt-u-107",
      "number": 107,
      "topic": "Section C – Data Interpretation (46–50)",
      "question": "How many units were processed by teams B and E together?",
      "options": [
        {
          "label": "A",
          "text": "56"
        },
        {
          "label": "B",
          "text": "58"
        },
        {
          "label": "C",
          "text": "60"
        },
        {
          "label": "D",
          "text": "64"
        }
      ],
      "correctIndex": 2,
      "explanation": "From the bar chart, Team B = 24 units and Team E = 36 units. Combined total = 24 + 36 = 60 units.",
      "image": "/images/aptitude/set-b-bar-chart.png",
      "imageCaption": "Units Processed by Teams",
      "memoryTip": "Double-check non-adjacent bars (B = 24, E = 36); their units digits 4 + 6 = 10 make the sum an exact round 60."
    },
    {
      "id": "apt-u-108",
      "number": 108,
      "topic": "Section C – Data Interpretation (46–50)",
      "question": "What is the difference between the highest and lowest team output?",
      "options": [
        {
          "label": "A",
          "text": "12"
        },
        {
          "label": "B",
          "text": "14"
        },
        {
          "label": "C",
          "text": "16"
        },
        {
          "label": "D",
          "text": "18"
        }
      ],
      "correctIndex": 2,
      "explanation": "From the bar chart, highest output = Team C (40) and lowest output = Team B (24). Range (difference) = 40 − 24 = 16 units.",
      "image": "/images/aptitude/set-b-bar-chart.png",
      "imageCaption": "Units Processed by Teams",
      "memoryTip": "Difference between highest and lowest is the Range = Max − Min; scan all 5 bars so you don’t miss a lower bar."
    },
    {
      "id": "apt-u-109",
      "number": 109,
      "topic": "Section C – Data Interpretation (46–50)",
      "question": "What is the average output per team?",
      "options": [
        {
          "label": "A",
          "text": "30"
        },
        {
          "label": "B",
          "text": "31"
        },
        {
          "label": "C",
          "text": "32"
        },
        {
          "label": "D",
          "text": "34"
        }
      ],
      "correctIndex": 2,
      "explanation": "Total output across 5 teams = 32 + 24 + 40 + 28 + 36 = 160 units. Average = 160 / 5 = 32 units.",
      "image": "/images/aptitude/set-b-bar-chart.png",
      "imageCaption": "Units Processed by Teams",
      "memoryTip": "Notice the sorted values 24, 28, 32, 36, 40 form an arithmetic progression (step +4) — the middle value (32) IS the exact average!"
    },
    {
      "id": "apt-u-110",
      "number": 110,
      "topic": "Section C – Data Interpretation (46–50)",
      "question": "How many more units did Team E process than Team B?",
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
          "text": "14"
        }
      ],
      "correctIndex": 2,
      "explanation": "From the bar chart, Team E = 36 units and Team B = 24 units. Difference = 36 − 24 = 12 units.",
      "image": "/images/aptitude/set-b-bar-chart.png",
      "imageCaption": "Units Processed by Teams",
      "memoryTip": "\"How many more than\" means plain subtraction (E − B = 12), whereas \"what % more\" would divide by B."
    },
    {
      "id": "apt-u-111",
      "number": 111,
      "topic": "Section D – Data Interpretation (51–55)",
      "question": "Which spending category represents one-fourth of the total?",
      "options": [
        {
          "label": "A",
          "text": "Rent only"
        },
        {
          "label": "B",
          "text": "Food only"
        },
        {
          "label": "C",
          "text": "Travel only"
        },
        {
          "label": "D",
          "text": "Food and travel"
        }
      ],
      "correctIndex": 3,
      "explanation": "One-fourth equals 25%. On the pie chart, Rent = 30%, Food = 25%, Travel = 25%, Other = 20% — both Food and Travel individually represent 25% (one-fourth), so \"Food and travel\" is the complete answer.",
      "image": "/images/aptitude/set-b-pie-chart.png",
      "imageCaption": "Monthly Spending Distribution",
      "memoryTip": "Always scan ALL slices before choosing an \"only\" option — two equal 25% slices eliminate both \"Food only\" and \"Travel only\"."
    },
    {
      "id": "apt-u-112",
      "number": 112,
      "topic": "Section D – Data Interpretation (51–55)",
      "question": "If total monthly spending is ₹32,000, what is the amount spent on rent?",
      "options": [
        {
          "label": "A",
          "text": "₹8,000"
        },
        {
          "label": "B",
          "text": "₹9,000"
        },
        {
          "label": "C",
          "text": "₹9,600"
        },
        {
          "label": "D",
          "text": "₹10,000"
        }
      ],
      "correctIndex": 2,
      "explanation": "From the pie chart, Rent = 30%. Rent amount = 30% of ₹32,000 = 0.30 × 32,000 = ₹9,600.",
      "image": "/images/aptitude/set-b-pie-chart.png",
      "imageCaption": "Monthly Spending Distribution",
      "memoryTip": "Compute 10% (₹3,200) × 3 = ₹9,600 mentally in 2 seconds."
    },
    {
      "id": "apt-u-113",
      "number": 113,
      "topic": "Section D – Data Interpretation (51–55)",
      "question": "What is the combined share of food and travel?",
      "options": [
        {
          "label": "A",
          "text": "40%"
        },
        {
          "label": "B",
          "text": "45%"
        },
        {
          "label": "C",
          "text": "50%"
        },
        {
          "label": "D",
          "text": "55%"
        }
      ],
      "correctIndex": 2,
      "explanation": "From the pie chart, Food = 25% and Travel = 25%. Combined share = 25% + 25% = 50%.",
      "image": "/images/aptitude/set-b-pie-chart.png",
      "imageCaption": "Monthly Spending Distribution",
      "memoryTip": "Two quarter-slices (25% + 25%) immediately equal half the pie (50% = 180°)."
    },
    {
      "id": "apt-u-114",
      "number": 114,
      "topic": "Section D – Data Interpretation (51–55)",
      "question": "What central angle represents the other expenses?",
      "options": [
        {
          "label": "A",
          "text": "54°"
        },
        {
          "label": "B",
          "text": "60°"
        },
        {
          "label": "C",
          "text": "72°"
        },
        {
          "label": "D",
          "text": "90°"
        }
      ],
      "correctIndex": 2,
      "explanation": "From the pie chart, Other = 20%. Central angle = 20% of 360° = (1/5) × 360° = 72°.",
      "image": "/images/aptitude/set-b-pie-chart.png",
      "imageCaption": "Monthly Spending Distribution",
      "memoryTip": "Use fraction equivalents on 360°: 25% = 90°, 20% = 72°, 10% = 36°, 5% = 18°, 1% = 3.6°."
    },
    {
      "id": "apt-u-115",
      "number": 115,
      "topic": "Section D – Data Interpretation (51–55)",
      "question": "If travel expenses are ₹8,000, what is the total spending?",
      "options": [
        {
          "label": "A",
          "text": "₹28,000"
        },
        {
          "label": "B",
          "text": "₹30,000"
        },
        {
          "label": "C",
          "text": "₹32,000"
        },
        {
          "label": "D",
          "text": "₹36,000"
        }
      ],
      "correctIndex": 2,
      "explanation": "From the pie chart, Travel = 25% = 1/4 of total spending. Since 25% = ₹8,000, Total spending = ₹8,000 × 4 = ₹32,000.",
      "image": "/images/aptitude/set-b-pie-chart.png",
      "imageCaption": "Monthly Spending Distribution",
      "memoryTip": "When a 25% (quarter) slice is given, simply multiply by 4 to recover the 100% total."
    },
    {
      "id": "apt-u-116",
      "number": 116,
      "topic": "Section E – Data Interpretation (56–60)",
      "question": "On which day were the most visitors recorded?\n\n| Period | Monday | Tuesday | Wednesday | Thursday |\n|---|---:|---:|---:|---:|\n| Orders / Visitors | 85 | 110 | 95 | 130 |",
      "options": [
        {
          "label": "A",
          "text": "Monday"
        },
        {
          "label": "B",
          "text": "Tuesday"
        },
        {
          "label": "C",
          "text": "Wednesday"
        },
        {
          "label": "D",
          "text": "Thursday"
        }
      ],
      "correctIndex": 3,
      "explanation": "From the table: Monday = 85, Tuesday = 110, Wednesday = 95, Thursday = 130. The highest visitor count was on Thursday (130).",
      "memoryTip": "Compare all entries in the row quickly; Thursday (130) clearly beats Tuesday (110)."
    },
    {
      "id": "apt-u-117",
      "number": 117,
      "topic": "Section E – Data Interpretation (56–60)",
      "question": "How many visitors came on Monday and Wednesday together?\n\n| Period | Monday | Tuesday | Wednesday | Thursday |\n|---|---:|---:|---:|---:|\n| Orders / Visitors | 85 | 110 | 95 | 130 |",
      "options": [
        {
          "label": "A",
          "text": "170"
        },
        {
          "label": "B",
          "text": "175"
        },
        {
          "label": "C",
          "text": "180"
        },
        {
          "label": "D",
          "text": "185"
        }
      ],
      "correctIndex": 2,
      "explanation": "From the table, Monday = 85 and Wednesday = 95 visitors. Together: 85 + 95 = 180 visitors.",
      "memoryTip": "Combine friendly endings first: (80 + 90) + (5 + 5) = 170 + 10 = 180."
    },
    {
      "id": "apt-u-118",
      "number": 118,
      "topic": "Section E – Data Interpretation (56–60)",
      "question": "What was the average daily visitor count?\n\n| Period | Monday | Tuesday | Wednesday | Thursday |\n|---|---:|---:|---:|---:|\n| Orders / Visitors | 85 | 110 | 95 | 130 |",
      "options": [
        {
          "label": "A",
          "text": "100"
        },
        {
          "label": "B",
          "text": "105"
        },
        {
          "label": "C",
          "text": "110"
        },
        {
          "label": "D",
          "text": "115"
        }
      ],
      "correctIndex": 1,
      "explanation": "Total over 4 days = 85 + 110 + 95 + 130 = 420 visitors. Average daily count = 420 / 4 = 105 visitors.",
      "memoryTip": "Pair sums to round hundreds: (85 + 95 = 180) + (110 + 130 = 240) = 420, then divide by 4 ⇒ 105."
    },
    {
      "id": "apt-u-119",
      "number": 119,
      "topic": "Section E – Data Interpretation (56–60)",
      "question": "By how many visitors did Thursday exceed Monday?\n\n| Period | Monday | Tuesday | Wednesday | Thursday |\n|---|---:|---:|---:|---:|\n| Orders / Visitors | 85 | 110 | 95 | 130 |",
      "options": [
        {
          "label": "A",
          "text": "35"
        },
        {
          "label": "B",
          "text": "40"
        },
        {
          "label": "C",
          "text": "45"
        },
        {
          "label": "D",
          "text": "50"
        }
      ],
      "correctIndex": 2,
      "explanation": "From the table, Thursday = 130 and Monday = 85 visitors. Excess = 130 − 85 = 45 visitors.",
      "memoryTip": "Count up from 85 to 100 (+15) and 100 to 130 (+30) ⇒ 15 + 30 = 45 with zero borrowing mistakes."
    },
    {
      "id": "apt-u-120",
      "number": 120,
      "topic": "Section E – Data Interpretation (56–60)",
      "question": "What is the ratio of Tuesday visitors to Thursday visitors?\n\n| Period | Monday | Tuesday | Wednesday | Thursday |\n|---|---:|---:|---:|---:|\n| Orders / Visitors | 85 | 110 | 95 | 130 |",
      "options": [
        {
          "label": "A",
          "text": "11:13"
        },
        {
          "label": "B",
          "text": "13:11"
        },
        {
          "label": "C",
          "text": "5:6"
        },
        {
          "label": "D",
          "text": "6:7"
        }
      ],
      "correctIndex": 0,
      "explanation": "From the table, Tuesday = 110 and Thursday = 130. Dividing both by 10 gives the ratio 110 : 130 = 11 : 13.",
      "memoryTip": "Keep the exact order (\"Tuesday to Thursday\" = 11:13, NOT 13:11) — reversed ratios are classic exam traps."
    },
    {
      "id": "apt-u-121",
      "number": 121,
      "topic": "Aptitude Questions (1–40)",
      "question": "A number is increased by 10% and then decreased by 10%. What is the net change?",
      "options": [
        {
          "label": "A",
          "text": "No change"
        },
        {
          "label": "B",
          "text": "1% decrease"
        },
        {
          "label": "C",
          "text": "1% increase"
        },
        {
          "label": "D",
          "text": "2% decrease"
        }
      ],
      "correctIndex": 1,
      "explanation": "Using successive % change x + y + xy/100 with x = +10 and y = −10: 10 − 10 + (10 × −10)/100 = −1%, i.e., a 1% decrease.",
      "memoryTip": "Equal +r% then −r% ALWAYS loses (r²/100)%: for 10%, 10²/100 = 1% decrease."
    },
    {
      "id": "apt-u-122",
      "number": 122,
      "topic": "Aptitude Questions (1–40)",
      "question": "The ratio of boys to girls in a class is 5:3. If there are 64 students, how many girls are there?",
      "options": [
        {
          "label": "A",
          "text": "20"
        },
        {
          "label": "B",
          "text": "24"
        },
        {
          "label": "C",
          "text": "32"
        },
        {
          "label": "D",
          "text": "40"
        }
      ],
      "correctIndex": 1,
      "explanation": "Total ratio parts = 5 + 3 = 8, so 1 part = 64 / 8 = 8 students. Girls = 3 parts = 3 × 8 = 24.",
      "memoryTip": "Check which group is asked (\"girls\" = 3 parts = 24, not \"boys\" = 5 parts = 40, which is also an option!)."
    },
    {
      "id": "apt-u-123",
      "number": 123,
      "topic": "Aptitude Questions (1–40)",
      "question": "A shopkeeper buys 12 pens for ₹180. What is the cost of 10 pens at the same rate?",
      "options": [
        {
          "label": "A",
          "text": "₹120"
        },
        {
          "label": "B",
          "text": "₹135"
        },
        {
          "label": "C",
          "text": "₹150"
        },
        {
          "label": "D",
          "text": "₹160"
        }
      ],
      "correctIndex": 2,
      "explanation": "Price of 1 pen = ₹180 / 12 = ₹15. Therefore, 10 pens cost 10 × ₹15 = ₹150.",
      "memoryTip": "Find the single-unit rate (180 ÷ 12 = 15) first, then multiply by the target count (×10 = ₹150)."
    },
    {
      "id": "apt-u-124",
      "number": 124,
      "topic": "Aptitude Questions (1–40)",
      "question": "The average of five numbers is 16. If one number, 20, is removed, what is the average of the remaining four numbers?",
      "options": [
        {
          "label": "A",
          "text": "14"
        },
        {
          "label": "B",
          "text": "15"
        },
        {
          "label": "C",
          "text": "16"
        },
        {
          "label": "D",
          "text": "18"
        }
      ],
      "correctIndex": 1,
      "explanation": "Sum of 5 numbers = 5 × 16 = 80. After removing 20, remaining sum = 80 − 20 = 60; new average = 60 / 4 = 15.",
      "memoryTip": "Deviation shortcut: removed value 20 is +4 above average 16, so each of the 4 remaining numbers drops by 4/4 = 1 ⇒ 15."
    },
    {
      "id": "apt-u-125",
      "number": 125,
      "topic": "Aptitude Questions (1–40)",
      "question": "A sum of ₹1,500 is invested at 8% simple interest per annum for 2 years. What is the total amount?",
      "options": [
        {
          "label": "A",
          "text": "₹1,620"
        },
        {
          "label": "B",
          "text": "₹1,700"
        },
        {
          "label": "C",
          "text": "₹1,740"
        },
        {
          "label": "D",
          "text": "₹1,800"
        }
      ],
      "correctIndex": 2,
      "explanation": "Simple Interest SI = (1,500 × 8 × 2)/100 = ₹240. Total Amount = Principal + SI = 1,500 + 240 = ₹1,740.",
      "memoryTip": "Read carefully whether \"interest\" (₹240) or \"total amount\" (P + SI = ₹1,740) is asked; total = P × (1 + RT/100) = 1.16 × 1,500."
    },
    {
      "id": "apt-u-126",
      "number": 126,
      "topic": "Aptitude Questions (1–40)",
      "question": "A can complete a job in 12 days and B can complete it in 18 days. How long will they take working together?",
      "options": [
        {
          "label": "A",
          "text": "6 days"
        },
        {
          "label": "B",
          "text": "7.2 days"
        },
        {
          "label": "C",
          "text": "8 days"
        },
        {
          "label": "D",
          "text": "9 days"
        }
      ],
      "correctIndex": 1,
      "explanation": "Combined 1-day work = 1/12 + 1/18 = (3 + 2)/36 = 5/36. Time taken together = 36 / 5 = 7.2 days.",
      "memoryTip": "Two-worker shortcut: Time = ab/(a + b) = (12 × 18)/(12 + 18) = 216/30 = 7.2 days."
    },
    {
      "id": "apt-u-127",
      "number": 127,
      "topic": "Aptitude Questions (1–40)",
      "question": "A 150 m train crosses a pole in 10 seconds. What is its speed in km/h?",
      "options": [
        {
          "label": "A",
          "text": "45 km/h"
        },
        {
          "label": "B",
          "text": "50 km/h"
        },
        {
          "label": "C",
          "text": "54 km/h"
        },
        {
          "label": "D",
          "text": "60 km/h"
        }
      ],
      "correctIndex": 2,
      "explanation": "Speed = 150 m / 10 s = 15 m/s. Converting to km/h: 15 × (18/5) = 54 km/h.",
      "memoryTip": "Memorize the benchmark 15 m/s = 54 km/h (and 5 m/s = 18 km/h) — it appears repeatedly in train problems."
    },
    {
      "id": "apt-u-128",
      "number": 128,
      "topic": "Aptitude Questions (1–40)",
      "question": "A person covers two-thirds of a journey by bus and the remaining 30 km by train. What is the total journey?",
      "options": [
        {
          "label": "A",
          "text": "60 km"
        },
        {
          "label": "B",
          "text": "75 km"
        },
        {
          "label": "C",
          "text": "90 km"
        },
        {
          "label": "D",
          "text": "120 km"
        }
      ],
      "correctIndex": 2,
      "explanation": "After covering 2/3 by bus, the remaining fraction is 1 − 2/3 = 1/3, which equals 30 km. Total journey = 30 × 3 = 90 km.",
      "memoryTip": "Translate \"two-thirds covered ⇒ one-third left\": if 1/3 = 30 km, simply multiply by 3 ⇒ 90 km."
    },
    {
      "id": "apt-u-129",
      "number": 129,
      "topic": "Aptitude Questions (1–40)",
      "question": "A box contains 4 red and 6 blue balls. One ball is selected randomly. What is the probability of selecting a red ball?",
      "options": [
        {
          "label": "A",
          "text": "1/5"
        },
        {
          "label": "B",
          "text": "2/5"
        },
        {
          "label": "C",
          "text": "3/5"
        },
        {
          "label": "D",
          "text": "4/5"
        }
      ],
      "correctIndex": 1,
      "explanation": "Total balls = 4 red + 6 blue = 10. Probability of selecting a red ball = 4/10 = 2/5.",
      "memoryTip": "Probability = Favourable / Total (never Favourable / Unfavourable, which would be odds 4:6)."
    },
    {
      "id": "apt-u-130",
      "number": 130,
      "topic": "Aptitude Questions (1–40)",
      "question": "Two dice are rolled together. What is the probability of getting a sum of 8?",
      "options": [
        {
          "label": "A",
          "text": "1/6"
        },
        {
          "label": "B",
          "text": "5/36"
        },
        {
          "label": "C",
          "text": "1/9"
        },
        {
          "label": "D",
          "text": "1/12"
        }
      ],
      "correctIndex": 1,
      "explanation": "Two dice have 6 × 6 = 36 total outcomes. Pairs summing to 8 are (2,6), (3,5), (4,4), (5,3), (6,2) = 5 pairs ⇒ P = 5/36.",
      "memoryTip": "Two-dice sum shortcut: ways(S) = 6 − |S − 7|, so for S = 8 ⇒ 6 − |8 − 7| = 5 ways ⇒ 5/36."
    },
    {
      "id": "apt-u-131",
      "number": 131,
      "topic": "Aptitude Questions (1–40)",
      "question": "Statements: All doctors are graduates. All graduates are educated. Conclusions: I. All doctors are educated. II. All educated people are doctors.",
      "options": [
        {
          "label": "A",
          "text": "Only conclusion I follows"
        },
        {
          "label": "B",
          "text": "Only conclusion II follows"
        },
        {
          "label": "C",
          "text": "Both conclusions follow"
        },
        {
          "label": "D",
          "text": "Neither conclusion follows"
        }
      ],
      "correctIndex": 0,
      "explanation": "By transitivity, Doctors ⊂ Graduates ⊂ Educated ⇒ all doctors are educated (Conclusion I follows). Conclusion II (\"All educated people are doctors\") is the invalid converse and does not follow.",
      "memoryTip": "Chain rule: \"All A are B\" + \"All B are C\" ⇒ \"All A are C\" (valid), never \"All C are A\" (converse fallacy)."
    },
    {
      "id": "apt-u-132",
      "number": 132,
      "topic": "Aptitude Questions (1–40)",
      "question": "Statement: The library will remain closed on Sunday. Conclusion: Students cannot borrow books from the library on Sunday.",
      "options": [
        {
          "label": "A",
          "text": "Conclusion follows"
        },
        {
          "label": "B",
          "text": "Conclusion does not follow"
        },
        {
          "label": "C",
          "text": "Both possibilities follow"
        },
        {
          "label": "D",
          "text": "None of these"
        }
      ],
      "correctIndex": 0,
      "explanation": "If the library is completely closed on Sunday, no lending service operates that day, so students cannot borrow books on Sunday — the conclusion directly follows.",
      "memoryTip": "Accept the given statement as 100% true and check whether the conclusion is an unavoidable consequence of it."
    },
    {
      "id": "apt-u-133",
      "number": 133,
      "topic": "Aptitude Questions (1–40)",
      "question": "Statements: Some athletes are students. All students are disciplined. Conclusions: I. Some athletes are disciplined. II. All athletes are disciplined.",
      "options": [
        {
          "label": "A",
          "text": "Only conclusion I follows"
        },
        {
          "label": "B",
          "text": "Only conclusion II follows"
        },
        {
          "label": "C",
          "text": "Both conclusions follow"
        },
        {
          "label": "D",
          "text": "Neither conclusion follows"
        }
      ],
      "correctIndex": 0,
      "explanation": "The athletes who are students must be disciplined (since all students are disciplined), so Conclusion I (\"Some athletes are disciplined\") follows. Conclusion II (\"All athletes are disciplined\") fails because non-student athletes may not be disciplined.",
      "memoryTip": "\"Some A are B\" + \"All B are C\" guarantees ONLY \"Some A are C\" — never \"All A are C\"."
    },
    {
      "id": "apt-u-134",
      "number": 134,
      "topic": "Aptitude Questions (1–40)",
      "question": "Five friends A, B, C, D and E are sitting in a row facing north. A sits at the extreme left. C sits immediately to the right of A. E sits at the extreme right. B sits immediately to the left of D. Who sits in the middle?",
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
          "text": "D"
        }
      ],
      "correctIndex": 1,
      "explanation": "Placing positions 1–5 left to right (facing north): Pos 1 = A (extreme left), Pos 2 = C (right of A), Pos 5 = E (extreme right). The remaining two spots (3, 4) with B immediately left of D must be Pos 3 = B, Pos 4 = D. Order: A–C–B–D–E ⇒ middle (Pos 3) is B.",
      "memoryTip": "Draw 5 numbered slots [1][2][3][4][5] and lock fixed extremes first (A at 1, E at 5) before fitting adjacent pairs like (B, D)."
    },
    {
      "id": "apt-u-135",
      "number": 135,
      "topic": "Aptitude Questions (1–40)",
      "question": "In a certain code, each letter is replaced by the next letter in the alphabet. How will TRAIN be coded?",
      "options": [
        {
          "label": "A",
          "text": "USBJO"
        },
        {
          "label": "B",
          "text": "UQBJO"
        },
        {
          "label": "C",
          "text": "TSBJO"
        },
        {
          "label": "D",
          "text": "VTCJO"
        }
      ],
      "correctIndex": 0,
      "explanation": "Shifting every letter of TRAIN forward by +1 gives: T→U, R→S, A→B, I→J, N→O ⇒ USBJO.",
      "memoryTip": "Check the second letter (R→S) and first letter (T→U) to distinguish USBJO from UQBJO and TSBJO immediately."
    },
    {
      "id": "apt-u-136",
      "number": 136,
      "topic": "Aptitude Questions (1–40)",
      "question": "In a certain code, each letter is replaced by the previous letter in the alphabet. How will HOUSE be coded?",
      "options": [
        {
          "label": "A",
          "text": "GNTRD"
        },
        {
          "label": "B",
          "text": "GNUSD"
        },
        {
          "label": "C",
          "text": "IPVTF"
        },
        {
          "label": "D",
          "text": "GNTSD"
        }
      ],
      "correctIndex": 0,
      "explanation": "Shifting every letter of HOUSE backward by −1 gives: H→G, O→N, U→T, S→R, E→D ⇒ GNTRD.",
      "memoryTip": "Double-check whether the prompt says \"next\" (+1, IPVTF) or \"previous\" (−1, GNTRD) — the opposite shift is always a trap option!"
    },
    {
      "id": "apt-u-137",
      "number": 137,
      "topic": "Aptitude Questions (1–40)",
      "question": "Rita is facing west. She turns 90° clockwise and then 180° anticlockwise. Which direction is she facing now?",
      "options": [
        {
          "label": "A",
          "text": "North"
        },
        {
          "label": "B",
          "text": "South"
        },
        {
          "label": "C",
          "text": "East"
        },
        {
          "label": "D",
          "text": "West"
        }
      ],
      "correctIndex": 1,
      "explanation": "Starting at West, turning 90° clockwise leads to North, and turning 180° anticlockwise from North reverses direction to South.",
      "memoryTip": "Net angle = +90° CW − 180° ACW = 90° ACW; one quarter-turn anticlockwise from West lands directly on South."
    },
    {
      "id": "apt-u-138",
      "number": 138,
      "topic": "Aptitude Questions (1–40)",
      "question": "A person walks 8 m north, then 6 m west and finally 8 m south. How far is the person from the starting point?",
      "options": [
        {
          "label": "A",
          "text": "6 m"
        },
        {
          "label": "B",
          "text": "8 m"
        },
        {
          "label": "C",
          "text": "12 m"
        },
        {
          "label": "D",
          "text": "16 m"
        }
      ],
      "correctIndex": 0,
      "explanation": "Walking 8 m north and 8 m south cancels vertical displacement (8 − 8 = 0 m), leaving a net displacement of 6 m west from the starting point.",
      "memoryTip": "Equal north and south legs always cancel — shortest distance equals the remaining east/west leg (6 m)."
    },
    {
      "id": "apt-u-139",
      "number": 139,
      "topic": "Aptitude Questions (1–40)",
      "question": "A sum of money is divided among three people in the ratio 2:3:5. If the largest share is ₹450, what is the total amount?",
      "options": [
        {
          "label": "A",
          "text": "₹800"
        },
        {
          "label": "B",
          "text": "₹850"
        },
        {
          "label": "C",
          "text": "₹900"
        },
        {
          "label": "D",
          "text": "₹950"
        }
      ],
      "correctIndex": 2,
      "explanation": "In ratio 2:3:5, the largest share is 5 parts = ₹450 ⇒ 1 part = 450 / 5 = ₹90. Total = (2 + 3 + 5) = 10 parts = 10 × ₹90 = ₹900.",
      "memoryTip": "Total parts (10) is double the largest share (5), so Total = 2 × ₹450 = ₹900 in one mental step."
    },
    {
      "id": "apt-u-140",
      "number": 140,
      "topic": "Aptitude Questions (1–40)",
      "question": "The average of five consecutive even numbers is 26. What is the largest number?",
      "options": [
        {
          "label": "A",
          "text": "28"
        },
        {
          "label": "B",
          "text": "30"
        },
        {
          "label": "C",
          "text": "32"
        },
        {
          "label": "D",
          "text": "34"
        }
      ],
      "correctIndex": 1,
      "explanation": "For 5 consecutive even numbers, the average (26) is the middle (3rd) number. The five numbers are 22, 24, 26, 28, 30 ⇒ largest = 30.",
      "memoryTip": "For n consecutive even/odd integers, Average = Median, and Largest = Average + (n − 1) ⇒ 26 + 4 = 30."
    },
    {
      "id": "apt-u-141",
      "number": 141,
      "topic": "Section B – Data Interpretation (41–45)",
      "question": "What was the increase in production from 2021 to 2022?",
      "options": [
        {
          "label": "A",
          "text": "10 thousand units"
        },
        {
          "label": "B",
          "text": "15 thousand units"
        },
        {
          "label": "C",
          "text": "20 thousand units"
        },
        {
          "label": "D",
          "text": "25 thousand units"
        }
      ],
      "correctIndex": 1,
      "explanation": "From the \"Annual Production of a Factory\" line chart: 2021 = 40 and 2022 = 55 thousand units. Increase = 55 − 40 = 15 thousand units.",
      "image": "/images/aptitude/setc-line-chart.png",
      "imageCaption": "Annual Production of a Factory",
      "memoryTip": "Read exact printed markers (40 and 55) rather than estimating from gridlines, and keep the Y-axis scale (\"thousand units\")."
    },
    {
      "id": "apt-u-142",
      "number": 142,
      "topic": "Section B – Data Interpretation (41–45)",
      "question": "What was the combined production in 2022 and 2023?",
      "options": [
        {
          "label": "A",
          "text": "95 thousand units"
        },
        {
          "label": "B",
          "text": "100 thousand units"
        },
        {
          "label": "C",
          "text": "105 thousand units"
        },
        {
          "label": "D",
          "text": "110 thousand units"
        }
      ],
      "correctIndex": 2,
      "explanation": "From the line chart, 2022 = 55 thousand units and 2023 = 50 thousand units. Combined production = 55 + 50 = 105 thousand units.",
      "image": "/images/aptitude/setc-line-chart.png",
      "imageCaption": "Annual Production of a Factory",
      "memoryTip": "Verify the exact two years requested (2022 & 2023, not 2021 & 2022) before summing their printed labels."
    },
    {
      "id": "apt-u-143",
      "number": 143,
      "topic": "Section B – Data Interpretation (41–45)",
      "question": "What was the ratio of production in 2021 to production in 2024?",
      "options": [
        {
          "label": "A",
          "text": "2:5"
        },
        {
          "label": "B",
          "text": "4:7"
        },
        {
          "label": "C",
          "text": "5:7"
        },
        {
          "label": "D",
          "text": "7:4"
        }
      ],
      "correctIndex": 1,
      "explanation": "From the line chart, 2021 = 40 thousand units and 2024 = 70 thousand units. Ratio 2021 : 2024 = 40 : 70 = 4 : 7.",
      "image": "/images/aptitude/setc-line-chart.png",
      "imageCaption": "Annual Production of a Factory",
      "memoryTip": "Keep the stated order (\"2021 to 2024\" ⇒ 4:7, not 7:4); common unit (\"thousand units\") cancels automatically in ratios."
    },
    {
      "id": "apt-u-144",
      "number": 144,
      "topic": "Section B – Data Interpretation (41–45)",
      "question": "Which year recorded a decrease in production compared with the previous year?",
      "options": [
        {
          "label": "A",
          "text": "2022"
        },
        {
          "label": "B",
          "text": "2023"
        },
        {
          "label": "C",
          "text": "2024"
        },
        {
          "label": "D",
          "text": "No decrease"
        }
      ],
      "correctIndex": 1,
      "explanation": "Year-to-year production: 2021→2022 rose (40→55), 2022→2023 fell (55→50), and 2023→2024 rose (50→70). Only 2023 recorded a decrease.",
      "image": "/images/aptitude/setc-line-chart.png",
      "imageCaption": "Annual Production of a Factory",
      "memoryTip": "Look for the downward-sloping segment on the line chart; the year at its right end (2023) is the year of decrease."
    },
    {
      "id": "apt-u-145",
      "number": 145,
      "topic": "Section C – Data Interpretation (46–50)",
      "question": "Which team processed the second-highest number of units?",
      "options": [
        {
          "label": "A",
          "text": "Team A"
        },
        {
          "label": "B",
          "text": "Team B"
        },
        {
          "label": "C",
          "text": "Team C"
        },
        {
          "label": "D",
          "text": "Team E"
        }
      ],
      "correctIndex": 1,
      "explanation": "From the \"Units Processed by Five Teams\" bar chart: A = 24, B = 30, C = 18, D = 36, E = 27. Ranking descending: D (36), B (30), E (27), A (24), C (18) ⇒ second-highest is Team B.",
      "image": "/images/aptitude/setc-bar-chart.png",
      "imageCaption": "Units Processed by Five Teams",
      "memoryTip": "Watch keywords like \"second-highest\" — Team D (36) is highest, so Team B (30) is the right answer."
    },
    {
      "id": "apt-u-146",
      "number": 146,
      "topic": "Section C – Data Interpretation (46–50)",
      "question": "How many units were processed by Teams A and C together?",
      "options": [
        {
          "label": "A",
          "text": "38"
        },
        {
          "label": "B",
          "text": "40"
        },
        {
          "label": "C",
          "text": "42"
        },
        {
          "label": "D",
          "text": "45"
        }
      ],
      "correctIndex": 2,
      "explanation": "From the bar chart, Team A = 24 units and Team C = 18 units. Together: 24 + 18 = 42 units.",
      "image": "/images/aptitude/setc-bar-chart.png",
      "imageCaption": "Units Processed by Five Teams",
      "memoryTip": "Add friendly parts mentally: 24 + 18 = (24 + 16) + 2 = 42."
    },
    {
      "id": "apt-u-147",
      "number": 147,
      "topic": "Section C – Data Interpretation (46–50)",
      "question": "What was the total number of units processed by all five teams?",
      "options": [
        {
          "label": "A",
          "text": "125"
        },
        {
          "label": "B",
          "text": "130"
        },
        {
          "label": "C",
          "text": "135"
        },
        {
          "label": "D",
          "text": "140"
        }
      ],
      "correctIndex": 2,
      "explanation": "Summing all five bars: A (24) + B (30) + C (18) + D (36) + E (27) = 135 units.",
      "image": "/images/aptitude/setc-bar-chart.png",
      "imageCaption": "Units Processed by Five Teams",
      "memoryTip": "Group multiples of 10 or 30 first: (24 + 36 = 60) + 30 + (18 + 27 = 45) = 135 to prevent addition slips."
    },
    {
      "id": "apt-u-148",
      "number": 148,
      "topic": "Section C – Data Interpretation (46–50)",
      "question": "What is the difference between the highest and lowest team outputs?",
      "options": [
        {
          "label": "A",
          "text": "12"
        },
        {
          "label": "B",
          "text": "15"
        },
        {
          "label": "C",
          "text": "18"
        },
        {
          "label": "D",
          "text": "20"
        }
      ],
      "correctIndex": 2,
      "explanation": "From the bar chart, highest output = Team D (36) and lowest output = Team C (18). Difference = 36 − 18 = 18 units.",
      "image": "/images/aptitude/setc-bar-chart.png",
      "imageCaption": "Units Processed by Five Teams",
      "memoryTip": "Range = Max − Min; check every bar top so you pick C (18) as the true minimum, not A (24)."
    },
    {
      "id": "apt-u-149",
      "number": 149,
      "topic": "Section C – Data Interpretation (46–50)",
      "question": "How many more units did Team D process than Team E?",
      "options": [
        {
          "label": "A",
          "text": "6"
        },
        {
          "label": "B",
          "text": "9"
        },
        {
          "label": "C",
          "text": "12"
        },
        {
          "label": "D",
          "text": "15"
        }
      ],
      "correctIndex": 1,
      "explanation": "From the bar chart, Team D = 36 units and Team E = 27 units. Difference = 36 − 27 = 9 units.",
      "image": "/images/aptitude/setc-bar-chart.png",
      "imageCaption": "Units Processed by Five Teams",
      "memoryTip": "All five bar heights here are multiples of 3 (24, 30, 18, 36, 27), so any difference must also be a multiple of 3."
    },
    {
      "id": "apt-u-150",
      "number": 150,
      "topic": "Section D – Data Interpretation (51–55)",
      "question": "What is the combined percentage spent on rent and education?",
      "options": [
        {
          "label": "A",
          "text": "25%"
        },
        {
          "label": "B",
          "text": "30%"
        },
        {
          "label": "C",
          "text": "35%"
        },
        {
          "label": "D",
          "text": "40%"
        }
      ],
      "correctIndex": 2,
      "explanation": "From the \"Monthly Expenses of a Student\" pie chart: Food = 35%, Rent = 25%, Travel = 20%, Education = 10%, Others = 10%. Rent + Education = 25% + 10% = 35%.",
      "image": "/images/aptitude/setc-pie-chart.png",
      "imageCaption": "Monthly Expenses of a Student",
      "memoryTip": "Add slice percentages directly when the answer is asked as a percentage of the same total pie."
    },
    {
      "id": "apt-u-151",
      "number": 151,
      "topic": "Section D – Data Interpretation (51–55)",
      "question": "If the total monthly expense is ₹24,000, how much is spent on travel?",
      "options": [
        {
          "label": "A",
          "text": "₹3,600"
        },
        {
          "label": "B",
          "text": "₹4,000"
        },
        {
          "label": "C",
          "text": "₹4,800"
        },
        {
          "label": "D",
          "text": "₹6,000"
        }
      ],
      "correctIndex": 2,
      "explanation": "From the pie chart, Travel = 20%. Travel spending = 20% of ₹24,000 = (1/5) × 24,000 = ₹4,800.",
      "image": "/images/aptitude/setc-pie-chart.png",
      "imageCaption": "Monthly Expenses of a Student",
      "memoryTip": "Compute 10% (₹2,400) × 2 = ₹4,800 (or divide by 5 since 20% = 1/5)."
    },
    {
      "id": "apt-u-152",
      "number": 152,
      "topic": "Section D – Data Interpretation (51–55)",
      "question": "What is the difference between the percentage spent on food and travel?",
      "options": [
        {
          "label": "A",
          "text": "10 percentage points"
        },
        {
          "label": "B",
          "text": "15 percentage points"
        },
        {
          "label": "C",
          "text": "20 percentage points"
        },
        {
          "label": "D",
          "text": "25 percentage points"
        }
      ],
      "correctIndex": 1,
      "explanation": "From the pie chart, Food = 35% and Travel = 20%. Difference = 35% − 20% = 15 percentage points.",
      "image": "/images/aptitude/setc-pie-chart.png",
      "imageCaption": "Monthly Expenses of a Student",
      "memoryTip": "\"Difference between percentages\" = plain subtraction (percentage points), NOT relative % more ((35−20)/20 = 75%)."
    },
    {
      "id": "apt-u-153",
      "number": 153,
      "topic": "Section D – Data Interpretation (51–55)",
      "question": "What is the central angle for the rent category?",
      "options": [
        {
          "label": "A",
          "text": "72°"
        },
        {
          "label": "B",
          "text": "80°"
        },
        {
          "label": "C",
          "text": "90°"
        },
        {
          "label": "D",
          "text": "108°"
        }
      ],
      "correctIndex": 2,
      "explanation": "From the pie chart, Rent = 25% = 1/4 of the circle. Central angle = 25% of 360° = 360° / 4 = 90°.",
      "image": "/images/aptitude/setc-pie-chart.png",
      "imageCaption": "Monthly Expenses of a Student",
      "memoryTip": "Anchor angles on a pie chart: 25% = 90° (right angle), 50% = 180°, 10% = 36°, 1% = 3.6°."
    },
    {
      "id": "apt-u-154",
      "number": 154,
      "topic": "Section D – Data Interpretation (51–55)",
      "question": "What percentage of the total expense is spent on education and other expenses together?",
      "options": [
        {
          "label": "A",
          "text": "10%"
        },
        {
          "label": "B",
          "text": "15%"
        },
        {
          "label": "C",
          "text": "20%"
        },
        {
          "label": "D",
          "text": "25%"
        }
      ],
      "correctIndex": 2,
      "explanation": "From the pie chart, Education = 10% and Others = 10%. Combined share = 10% + 10% = 20%.",
      "image": "/images/aptitude/setc-pie-chart.png",
      "imageCaption": "Monthly Expenses of a Student",
      "memoryTip": "Quick sanity check: remaining slices are Food (35%) + Rent (25%) + Travel (20%) = 80%, confirming 100% − 80% = 20%."
    },
    {
      "id": "apt-u-155",
      "number": 155,
      "topic": "Section E – Data Interpretation (56–60)",
      "question": "How many orders were received in Q2 and Q4 together?\n\n| Quarter | Orders Received |\n|---|---:|\n| Q1 | 110 |\n| Q2 | 140 |\n| Q3 | 130 |\n| Q4 | 180 |",
      "options": [
        {
          "label": "A",
          "text": "300"
        },
        {
          "label": "B",
          "text": "310"
        },
        {
          "label": "C",
          "text": "320"
        },
        {
          "label": "D",
          "text": "330"
        }
      ],
      "correctIndex": 2,
      "explanation": "From the \"Quarterly Orders Received by a Shop\" table: Q1 = 110, Q2 = 140, Q3 = 130, Q4 = 180. Q2 + Q4 = 140 + 180 = 320 orders.",
      "image": "/images/aptitude/setc-data-table.png",
      "imageCaption": "Quarterly Orders Received by a Shop",
      "memoryTip": "Add tens cleanly (14 + 18 = 32) and re-attach the zero ⇒ 320."
    },
    {
      "id": "apt-u-156",
      "number": 156,
      "topic": "Section E – Data Interpretation (56–60)",
      "question": "What was the difference between the orders received in Q4 and Q3?\n\n| Quarter | Orders Received |\n|---|---:|\n| Q1 | 110 |\n| Q2 | 140 |\n| Q3 | 130 |\n| Q4 | 180 |",
      "options": [
        {
          "label": "A",
          "text": "40"
        },
        {
          "label": "B",
          "text": "45"
        },
        {
          "label": "C",
          "text": "50"
        },
        {
          "label": "D",
          "text": "55"
        }
      ],
      "correctIndex": 2,
      "explanation": "From the table, Q4 = 180 orders and Q3 = 130 orders. Difference = 180 − 130 = 50 orders.",
      "image": "/images/aptitude/setc-data-table.png",
      "imageCaption": "Quarterly Orders Received by a Shop",
      "memoryTip": "Check adjacent column labels carefully (Q4 = 180, Q3 = 130) before subtracting."
    },
    {
      "id": "apt-u-157",
      "number": 157,
      "topic": "Section E – Data Interpretation (56–60)",
      "question": "What was the average number of orders received per quarter?\n\n| Quarter | Orders Received |\n|---|---:|\n| Q1 | 110 |\n| Q2 | 140 |\n| Q3 | 130 |\n| Q4 | 180 |",
      "options": [
        {
          "label": "A",
          "text": "130"
        },
        {
          "label": "B",
          "text": "135"
        },
        {
          "label": "C",
          "text": "140"
        },
        {
          "label": "D",
          "text": "145"
        }
      ],
      "correctIndex": 2,
      "explanation": "Total orders across 4 quarters = 110 + 140 + 130 + 180 = 560. Average per quarter = 560 / 4 = 140 orders.",
      "image": "/images/aptitude/setc-data-table.png",
      "imageCaption": "Quarterly Orders Received by a Shop",
      "memoryTip": "Assumed-mean check at 140: deviations are (−30) + 0 + (−10) + (+40) = 0, proving average = 140 instantly."
    },
    {
      "id": "apt-u-158",
      "number": 158,
      "topic": "Section E – Data Interpretation (56–60)",
      "question": "What is the ratio of orders received in Q2 to Q3?\n\n| Quarter | Orders Received |\n|---|---:|\n| Q1 | 110 |\n| Q2 | 140 |\n| Q3 | 130 |\n| Q4 | 180 |",
      "options": [
        {
          "label": "A",
          "text": "13:14"
        },
        {
          "label": "B",
          "text": "14:13"
        },
        {
          "label": "C",
          "text": "7:6"
        },
        {
          "label": "D",
          "text": "6:7"
        }
      ],
      "correctIndex": 1,
      "explanation": "From the table, Q2 = 140 and Q3 = 130. Dividing both by 10 gives the ratio Q2 : Q3 = 140 : 130 = 14 : 13.",
      "image": "/images/aptitude/setc-data-table.png",
      "imageCaption": "Quarterly Orders Received by a Shop",
      "memoryTip": "Verify the exact order asked (\"Q2 to Q3\" ⇒ 14:13, NOT 13:14) — option A is the classic reversed-ratio trap!"
    },
    {
      "id": "apt-u-159",
      "number": 159,
      "topic": "Section E – Data Interpretation (56–60)",
      "question": "How many more orders were received in Q4 than in Q1?\n\n| Quarter | Orders Received |\n|---|---:|\n| Q1 | 110 |\n| Q2 | 140 |\n| Q3 | 130 |\n| Q4 | 180 |",
      "options": [
        {
          "label": "A",
          "text": "60"
        },
        {
          "label": "B",
          "text": "65"
        },
        {
          "label": "C",
          "text": "70"
        },
        {
          "label": "D",
          "text": "75"
        }
      ],
      "correctIndex": 2,
      "explanation": "From the table, Q4 = 180 orders and Q1 = 110 orders. Excess = 180 − 110 = 70 orders.",
      "image": "/images/aptitude/setc-data-table.png",
      "imageCaption": "Quarterly Orders Received by a Shop",
      "memoryTip": "\"How many more than\" = direct subtraction (Q4 − Q1 = 70), matching the exact unit (orders)."
    },
    {
      "id": "apt-u-160",
      "number": 160,
      "topic": "Section B – Data Interpretation (41–45)",
      "question": "What was the average annual production of the factory over the four years?",
      "options": [
        {
          "label": "A",
          "text": "50 thousand units"
        },
        {
          "label": "B",
          "text": "52.5 thousand units"
        },
        {
          "label": "C",
          "text": "53.75 thousand units"
        },
        {
          "label": "D",
          "text": "55 thousand units"
        }
      ],
      "correctIndex": 2,
      "explanation": "From the \"Annual Production of a Factory\" line chart: 2021 = 40, 2022 = 55, 2023 = 50, 2024 = 70 thousand units. Average = (40 + 55 + 50 + 70) / 4 = 215 / 4 = 53.75 thousand units.",
      "image": "/images/aptitude/setc-line-chart.png",
      "imageCaption": "Annual Production of a Factory",
      "memoryTip": "Group friendly pairs first (40 + 70 = 110; 55 + 50 = 105; sum = 215), then divide 215 ÷ 4 = 53 remainder 3 ⇒ 53.75."
    }
  ],
  "threeMarks": [],
  "sixMarks": [],
  "samplePapers": [],
  "aptitudeSets": [
    {
      "id": "set-1",
      "title": "Practice Set 1",
      "subtitle": "40 Aptitude + 20 Data Interpretation MCQs",
      "isOfficialEndSem": false,
      "sections": [
        {
          "id": "set-1-sec-1",
          "title": "Section A – Aptitude Questions (1–40)",
          "questions": [
            {
              "id": "apt-set-1-q1",
              "number": 1,
              "topic": "Aptitude Questions (1–40)",
              "question": "A number is increased by 20% and then decreased by 20%. What is the net change?",
              "options": [
                {
                  "label": "A",
                  "text": "No change"
                },
                {
                  "label": "B",
                  "text": "4% decrease"
                },
                {
                  "label": "C",
                  "text": "4% increase"
                },
                {
                  "label": "D",
                  "text": "2% decrease"
                }
              ],
              "correctIndex": 1,
              "explanation": "Apply the successive percentage formula x + y + (xy)/100 with x = +20 and y = −20: 20 − 20 + (20 × −20)/100 = −4%, which is a 4% decrease.",
              "memoryTip": "Equal +r% then −r% ALWAYS gives a net decrease of (r²/100)% — never \"no change\" (here 20²/100 = 4% decrease)."
            },
            {
              "id": "apt-set-1-q2",
              "number": 2,
              "topic": "Aptitude Questions (1–40)",
              "question": "The ratio of boys to girls in a group is 7:5. If there are 48 students, how many are girls?",
              "options": [
                {
                  "label": "A",
                  "text": "18"
                },
                {
                  "label": "B",
                  "text": "20"
                },
                {
                  "label": "C",
                  "text": "24"
                },
                {
                  "label": "D",
                  "text": "28"
                }
              ],
              "correctIndex": 1,
              "explanation": "Total ratio parts = 7 + 5 = 12, so 1 part = 48 / 12 = 4 students. Girls = 5 parts = 5 × 4 = 20.",
              "memoryTip": "Divide total by sum of ratio parts to get 1 unit, then multiply by the target part: Target = Total × (part / sum)."
            },
            {
              "id": "apt-set-1-q3",
              "number": 3,
              "topic": "Aptitude Questions (1–40)",
              "question": "A shopkeeper buys 15 notebooks for ₹450. What is the cost of 8 notebooks at the same rate?",
              "options": [
                {
                  "label": "A",
                  "text": "₹220"
                },
                {
                  "label": "B",
                  "text": "₹240"
                },
                {
                  "label": "C",
                  "text": "₹260"
                },
                {
                  "label": "D",
                  "text": "₹280"
                }
              ],
              "correctIndex": 1,
              "explanation": "Unit price = ₹450 / 15 = ₹30 per notebook. Therefore, 8 notebooks cost 8 × ₹30 = ₹240.",
              "memoryTip": "Unitary method: Cost of n items = (Total cost / given qty) × n; always find the 1-unit price first."
            },
            {
              "id": "apt-set-1-q4",
              "number": 4,
              "topic": "Aptitude Questions (1–40)",
              "question": "The average of six numbers is 18. If one number is 28, what is the average of the remaining five?",
              "options": [
                {
                  "label": "A",
                  "text": "16"
                },
                {
                  "label": "B",
                  "text": "17"
                },
                {
                  "label": "C",
                  "text": "18"
                },
                {
                  "label": "D",
                  "text": "19"
                }
              ],
              "correctIndex": 0,
              "explanation": "Sum of 6 numbers = 6 × 18 = 108. After removing 28, remaining sum = 108 − 28 = 80, so new average = 80 / 5 = 16.",
              "memoryTip": "Shortcut: Removed number is +10 above the old average (28 − 18), so the remaining 5 drop by 10/5 = 2 ⇒ 18 − 2 = 16."
            },
            {
              "id": "apt-set-1-q5",
              "number": 5,
              "topic": "Aptitude Questions (1–40)",
              "question": "A sum becomes ₹1,265 after 2 years at 5% simple interest per annum. What was the principal?",
              "options": [
                {
                  "label": "A",
                  "text": "₹1,100"
                },
                {
                  "label": "B",
                  "text": "₹1,150"
                },
                {
                  "label": "C",
                  "text": "₹1,200"
                },
                {
                  "label": "D",
                  "text": "₹1,250"
                }
              ],
              "correctIndex": 1,
              "explanation": "For simple interest, Amount A = P(1 + RT/100). Here 1,265 = P(1 + 5×2/100) = 1.10P ⇒ P = 1,265 / 1.10 = ₹1,150.",
              "memoryTip": "SI amount is always (100 + R×T)% of Principal: here 110% = ₹1,265 ⇒ 10% = ₹115 ⇒ 100% = ₹1,150."
            },
            {
              "id": "apt-set-1-q6",
              "number": 6,
              "topic": "Aptitude Questions (1–40)",
              "question": "A and B can complete a task in 15 and 10 days respectively. How long will they take together?",
              "options": [
                {
                  "label": "A",
                  "text": "5 days"
                },
                {
                  "label": "B",
                  "text": "6 days"
                },
                {
                  "label": "C",
                  "text": "7 days"
                },
                {
                  "label": "D",
                  "text": "8 days"
                }
              ],
              "correctIndex": 1,
              "explanation": "Combined 1-day work = 1/15 + 1/10 = (2 + 3)/30 = 5/30 = 1/6 of the task. Thus together they finish in 6 days.",
              "memoryTip": "Two workers together take ab / (a + b) days: (15 × 10) / (15 + 10) = 150 / 25 = 6 days."
            },
            {
              "id": "apt-set-1-q7",
              "number": 7,
              "topic": "Aptitude Questions (1–40)",
              "question": "A 180 m train crosses a pole in 12 seconds. What is its speed?",
              "options": [
                {
                  "label": "A",
                  "text": "45 km/h"
                },
                {
                  "label": "B",
                  "text": "48 km/h"
                },
                {
                  "label": "C",
                  "text": "54 km/h"
                },
                {
                  "label": "D",
                  "text": "60 km/h"
                }
              ],
              "correctIndex": 2,
              "explanation": "Crossing a pole covers the train’s own length: Speed = 180 m / 12 s = 15 m/s. Converting to km/h: 15 × (18/5) = 54 km/h.",
              "memoryTip": "Memorize m/s ↔ km/h: multiply by 18/5 to get km/h, and by 5/18 to get m/s (5 m/s = 18 km/h, 15 m/s = 54 km/h)."
            },
            {
              "id": "apt-set-1-q8",
              "number": 8,
              "topic": "Aptitude Questions (1–40)",
              "question": "A person covers 3/5 of a journey by bus and the remaining 24 km by train. What is the total journey?",
              "options": [
                {
                  "label": "A",
                  "text": "48 km"
                },
                {
                  "label": "B",
                  "text": "54 km"
                },
                {
                  "label": "C",
                  "text": "60 km"
                },
                {
                  "label": "D",
                  "text": "64 km"
                }
              ],
              "correctIndex": 2,
              "explanation": "Remaining fraction after 3/5 by bus = 1 − 3/5 = 2/5, which equals 24 km. Total journey = 24 × (5/2) = 60 km.",
              "memoryTip": "Invert the remaining fraction to get the whole: if a/b of total = D, then Total = D × (b/a)."
            },
            {
              "id": "apt-set-1-q9",
              "number": 9,
              "topic": "Aptitude Questions (1–40)",
              "question": "A box contains 4 white and 6 black counters. One counter is picked randomly. What is the probability it is white?",
              "options": [
                {
                  "label": "A",
                  "text": "1/5"
                },
                {
                  "label": "B",
                  "text": "2/5"
                },
                {
                  "label": "C",
                  "text": "3/5"
                },
                {
                  "label": "D",
                  "text": "4/5"
                }
              ],
              "correctIndex": 1,
              "explanation": "Total counters = 4 white + 6 black = 10. Probability of picking white = Favourable / Total = 4/10 = 2/5.",
              "memoryTip": "Basic probability: P(E) = Favourable outcomes / Total outcomes; always reduce the fraction to lowest terms."
            },
            {
              "id": "apt-set-1-q10",
              "number": 10,
              "topic": "Aptitude Questions (1–40)",
              "question": "Two dice are rolled. What is the probability that their sum is 7?",
              "options": [
                {
                  "label": "A",
                  "text": "1/12"
                },
                {
                  "label": "B",
                  "text": "1/9"
                },
                {
                  "label": "C",
                  "text": "1/6"
                },
                {
                  "label": "D",
                  "text": "1/4"
                }
              ],
              "correctIndex": 2,
              "explanation": "Two dice give 6 × 6 = 36 equally likely pairs. Pairs summing to 7 are (1,6), (2,5), (3,4), (4,3), (5,2), (6,1) = 6 pairs ⇒ P = 6/36 = 1/6.",
              "memoryTip": "Two-dice sum counts peak at 7 (6 ways) and drop by 1 for each step away from 7: ways(S) = 6 − |S − 7|."
            },
            {
              "id": "apt-set-1-q11",
              "number": 11,
              "topic": "Aptitude Questions (1–40)",
              "question": "Statements: All architects are creative. Some creative people are musicians. Conclusions: I. All architects are creative. II. Some architects are musicians.",
              "options": [
                {
                  "label": "A",
                  "text": "Only I follows"
                },
                {
                  "label": "B",
                  "text": "Only II follows"
                },
                {
                  "label": "C",
                  "text": "Both follow"
                },
                {
                  "label": "D",
                  "text": "Neither follows"
                }
              ],
              "correctIndex": 0,
              "explanation": "Premise 1 directly guarantees Conclusion I (\"All architects are creative\"). Conclusion II does not follow because \"Some creative people are musicians\" allows musicians to lie completely outside the architects subset.",
              "memoryTip": "In \"All A are B; Some B are C\", middle term B is undistributed — no definite link between A and C follows."
            },
            {
              "id": "apt-set-1-q12",
              "number": 12,
              "topic": "Aptitude Questions (1–40)",
              "question": "Statement: The campus canteen will open one hour later tomorrow. Conclusion: I. The canteen will open tomorrow. II. The canteen is permanently closed.",
              "options": [
                {
                  "label": "A",
                  "text": "Only I follows"
                },
                {
                  "label": "B",
                  "text": "Only II follows"
                },
                {
                  "label": "C",
                  "text": "Both follow"
                },
                {
                  "label": "D",
                  "text": "Neither follows"
                }
              ],
              "correctIndex": 0,
              "explanation": "Opening \"one hour later tomorrow\" presupposes that the canteen will indeed open tomorrow (Conclusion I follows). Conclusion II (\"permanently closed\") directly contradicts the statement.",
              "memoryTip": "A valid conclusion must strictly follow from the given statement alone — immediately eliminate any option that contradicts it."
            },
            {
              "id": "apt-set-1-q13",
              "number": 13,
              "topic": "Aptitude Questions (1–40)",
              "question": "Statements: All laptops are electronic devices. No electronic device is edible. Conclusions: I. No laptop is edible. II. Some edible things are laptops.",
              "options": [
                {
                  "label": "A",
                  "text": "Only I follows"
                },
                {
                  "label": "B",
                  "text": "Only II follows"
                },
                {
                  "label": "C",
                  "text": "Both follow"
                },
                {
                  "label": "D",
                  "text": "Neither follows"
                }
              ],
              "correctIndex": 0,
              "explanation": "Since Laptops ⊂ Electronic devices and Electronic devices ∩ Edible = ∅, no laptop can be edible (Conclusion I follows). Conclusion II directly contradicts Conclusion I and fails.",
              "memoryTip": "Syllogism rule: \"All A are B\" + \"No B is C\" ALWAYS yields \"No A is C\" (universal negative)."
            },
            {
              "id": "apt-set-1-q14",
              "number": 14,
              "topic": "Aptitude Questions (1–40)",
              "question": "Statements: Some dancers are singers. All singers are performers. Conclusions: I. Some dancers are performers. II. All performers are singers.",
              "options": [
                {
                  "label": "A",
                  "text": "Only I follows"
                },
                {
                  "label": "B",
                  "text": "Only II follows"
                },
                {
                  "label": "C",
                  "text": "Both follow"
                },
                {
                  "label": "D",
                  "text": "Neither follows"
                }
              ],
              "correctIndex": 0,
              "explanation": "The dancers who are singers must also be performers (since all singers are performers), so Conclusion I follows. Conclusion II (\"All performers are singers\") fails because \"All A are B\" never implies \"All B are A\".",
              "memoryTip": "Syllogism rule: \"Some A are B\" + \"All B are C\" ⇒ \"Some A are C\"; never reverse an \"All\" statement into its converse."
            },
            {
              "id": "apt-set-1-q15",
              "number": 15,
              "topic": "Aptitude Questions (1–40)",
              "question": "In a code, CLOUD is written as DMPVE. How is TRAIN written in the same code?",
              "options": [
                {
                  "label": "A",
                  "text": "USBJO"
                },
                {
                  "label": "B",
                  "text": "UQBJO"
                },
                {
                  "label": "C",
                  "text": "SSBJM"
                },
                {
                  "label": "D",
                  "text": "VTCJO"
                }
              ],
              "correctIndex": 0,
              "explanation": "Compare CLOUD → DMPVE: each letter shifts +1 (C→D, L→M, O→P, U→V, D→E). Applying +1 to TRAIN gives T→U, R→S, A→B, I→J, N→O ⇒ USBJO.",
              "memoryTip": "Check the first and last letters first (T→U, N→O) to eliminate wrong options in 3 seconds, then verify the middle."
            },
            {
              "id": "apt-set-1-q16",
              "number": 16,
              "topic": "Aptitude Questions (1–40)",
              "question": "If each letter is replaced by the next letter in the alphabet, how will MARKET be coded?",
              "options": [
                {
                  "label": "A",
                  "text": "NBSLFU"
                },
                {
                  "label": "B",
                  "text": "NBRLFU"
                },
                {
                  "label": "C",
                  "text": "LZQJDS"
                },
                {
                  "label": "D",
                  "text": "NCSLFU"
                }
              ],
              "correctIndex": 0,
              "explanation": "Replacing each letter of MARKET with the next alphabet letter (+1): M→N, A→B, R→S, K→L, E→F, T→U ⇒ NBSLFU.",
              "memoryTip": "For uniform +1 shifts, scan option diffs (e.g., 3rd letter R→S) to avoid reading every option letter-by-letter."
            },
            {
              "id": "apt-set-1-q17",
              "number": 17,
              "topic": "Aptitude Questions (1–40)",
              "question": "Rita faces west. She turns 90° clockwise, then 180° anticlockwise. Which direction is she facing?",
              "options": [
                {
                  "label": "A",
                  "text": "North"
                },
                {
                  "label": "B",
                  "text": "South"
                },
                {
                  "label": "C",
                  "text": "East"
                },
                {
                  "label": "D",
                  "text": "West"
                }
              ],
              "correctIndex": 1,
              "explanation": "Starting at West, turning 90° clockwise faces North; turning 180° anticlockwise from North faces South.",
              "memoryTip": "Combine turns first: +90° CW − 180° ACW = −90° (one 90° anticlockwise turn from West → South)."
            },
            {
              "id": "apt-set-1-q18",
              "number": 18,
              "topic": "Aptitude Questions (1–40)",
              "question": "A person walks 7 m north, 9 m west and then 7 m south. How far is the person from the starting point?",
              "options": [
                {
                  "label": "A",
                  "text": "7 m"
                },
                {
                  "label": "B",
                  "text": "9 m"
                },
                {
                  "label": "C",
                  "text": "14 m"
                },
                {
                  "label": "D",
                  "text": "16 m"
                }
              ],
              "correctIndex": 1,
              "explanation": "Walking 7 m north and 7 m south cancels vertical displacement (7 − 7 = 0 m), leaving a net displacement of 9 m west from the start.",
              "memoryTip": "Pair opposite axes directly: Net N–S = |N − S|, Net E–W = |E − W|; shortest distance = √(ΔN–S² + ΔE–W²)."
            },
            {
              "id": "apt-set-1-q19",
              "number": 19,
              "topic": "Aptitude Questions (1–40)",
              "question": "Karan is the brother of Meera. Meera is the mother of Dev. How is Karan related to Dev?",
              "options": [
                {
                  "label": "A",
                  "text": "Father"
                },
                {
                  "label": "B",
                  "text": "Uncle"
                },
                {
                  "label": "C",
                  "text": "Brother"
                },
                {
                  "label": "D",
                  "text": "Grandfather"
                }
              ],
              "correctIndex": 1,
              "explanation": "Meera is Dev’s mother and Karan is Meera’s brother. A mother’s brother is a maternal uncle, so Karan is Dev’s Uncle.",
              "memoryTip": "Sketch a 2-level tree (↑ parent, ↔ sibling): Karan ↔ Meera ↓ Dev makes \"mother’s brother = Uncle\" instant."
            },
            {
              "id": "apt-set-1-q20",
              "number": 20,
              "topic": "Aptitude Questions (1–40)",
              "question": "Pointing to a man, Nisha says, “His sister is the only daughter of my mother.” How is the man related to Nisha?",
              "options": [
                {
                  "label": "A",
                  "text": "Brother"
                },
                {
                  "label": "B",
                  "text": "Father"
                },
                {
                  "label": "C",
                  "text": "Son"
                },
                {
                  "label": "D",
                  "text": "Uncle"
                }
              ],
              "correctIndex": 0,
              "explanation": "Spoken by Nisha, \"the only daughter of my mother\" refers to Nisha herself. Since the man’s sister is Nisha, the man is Nisha’s Brother.",
              "memoryTip": "In \"pointing to\" puzzles, decode backwards from \"my\": \"only daughter of my mother\" = speaker herself (if female)."
            },
            {
              "id": "apt-set-1-q21",
              "number": 21,
              "topic": "Aptitude Questions (1–40)",
              "question": "A sum of money is divided between P and Q in the ratio 4:7. If Q receives ₹630, what is the total sum?",
              "options": [
                {
                  "label": "A",
                  "text": "₹900"
                },
                {
                  "label": "B",
                  "text": "₹990"
                },
                {
                  "label": "C",
                  "text": "₹1,080"
                },
                {
                  "label": "D",
                  "text": "₹1,120"
                }
              ],
              "correctIndex": 1,
              "explanation": "In ratio P:Q = 4:7, Q’s 7 parts = ₹630 ⇒ 1 part = 630 / 7 = ₹90. Total sum = (4 + 7) = 11 parts = 11 × ₹90 = ₹990.",
              "memoryTip": "Find 1-part value from the known share, then multiply by total parts: Total = Known × (Sum of parts / Known part)."
            },
            {
              "id": "apt-set-1-q22",
              "number": 22,
              "topic": "Aptitude Questions (1–40)",
              "question": "A product marked at ₹2,400 is sold after successive discounts of 10% and 5%. Find the selling price.",
              "options": [
                {
                  "label": "A",
                  "text": "₹2,040"
                },
                {
                  "label": "B",
                  "text": "₹2,052"
                },
                {
                  "label": "C",
                  "text": "₹2,080"
                },
                {
                  "label": "D",
                  "text": "₹2,100"
                }
              ],
              "correctIndex": 1,
              "explanation": "After a 10% discount: ₹2,400 × 0.90 = ₹2,160. After a further 5% discount: ₹2,160 × 0.95 = ₹2,052.",
              "memoryTip": "Never add successive discounts (10% + 5% ≠ 15%); multiply remaining fractions: SP = MP × (1 − d₁)(1 − d₂)."
            },
            {
              "id": "apt-set-1-q23",
              "number": 23,
              "topic": "Aptitude Questions (1–40)",
              "question": "The perimeter of a square is 68 cm. What is its area?",
              "options": [
                {
                  "label": "A",
                  "text": "256 cm²"
                },
                {
                  "label": "B",
                  "text": "272 cm²"
                },
                {
                  "label": "C",
                  "text": "289 cm²"
                },
                {
                  "label": "D",
                  "text": "324 cm²"
                }
              ],
              "correctIndex": 2,
              "explanation": "Perimeter of a square = 4 × side = 68 cm ⇒ side = 68 / 4 = 17 cm. Area = side² = 17² = 289 cm².",
              "memoryTip": "Square shortcut: Area = (Perimeter / 4)²; memorizing squares up to 25² (17² = 289) saves precious exam seconds."
            },
            {
              "id": "apt-set-1-q24",
              "number": 24,
              "topic": "Aptitude Questions (1–40)",
              "question": "A tap fills a tank in 8 hours. A leak empties a full tank in 24 hours. If both are open, how long will the tank take to fill?",
              "options": [
                {
                  "label": "A",
                  "text": "10 hours"
                },
                {
                  "label": "B",
                  "text": "12 hours"
                },
                {
                  "label": "C",
                  "text": "14 hours"
                },
                {
                  "label": "D",
                  "text": "16 hours"
                }
              ],
              "correctIndex": 1,
              "explanation": "Filling rate = +1/8 tank/hr and leak rate = −1/24 tank/hr. Net rate = 1/8 − 1/24 = (3 − 1)/24 = 2/24 = 1/12 tank/hr ⇒ 12 hours.",
              "memoryTip": "Inlet + leak net fill time = (a × b) / (b − a) = (8 × 24) / (24 − 8) = 192 / 16 = 12 hours."
            },
            {
              "id": "apt-set-1-q25",
              "number": 25,
              "topic": "Aptitude Questions (1–40)",
              "question": "A cyclist travels at 18 km/h for 40 minutes. How far does the cyclist travel?",
              "options": [
                {
                  "label": "A",
                  "text": "10 km"
                },
                {
                  "label": "B",
                  "text": "12 km"
                },
                {
                  "label": "C",
                  "text": "14 km"
                },
                {
                  "label": "D",
                  "text": "16 km"
                }
              ],
              "correctIndex": 1,
              "explanation": "Convert time to hours: 40 min = 40/60 = 2/3 hr. Distance = Speed × Time = 18 × (2/3) = 12 km.",
              "memoryTip": "Always match speed and time units before multiplying: minutes ÷ 60 = hours (40 min = 2/3 hr, 45 min = 3/4 hr)."
            },
            {
              "id": "apt-set-1-q26",
              "number": 26,
              "topic": "Aptitude Questions (1–40)",
              "question": "A train leaves at 9:20 a.m. and reaches at 12:05 p.m. How long is the journey?",
              "options": [
                {
                  "label": "A",
                  "text": "2 h 35 min"
                },
                {
                  "label": "B",
                  "text": "2 h 45 min"
                },
                {
                  "label": "C",
                  "text": "2 h 55 min"
                },
                {
                  "label": "D",
                  "text": "3 h 5 min"
                }
              ],
              "correctIndex": 1,
              "explanation": "From 9:20 a.m. to 11:20 a.m. is 2 hours; from 11:20 a.m. to 12:05 p.m. is 45 minutes. Total journey = 2 h 45 min.",
              "memoryTip": "Jump to the same minute mark first (9:20 → 12:20 = 3 h), then adjust the difference (−15 min = 2 h 45 min)."
            },
            {
              "id": "apt-set-1-q27",
              "number": 27,
              "topic": "Aptitude Questions (1–40)",
              "question": "The mean of 14, 18, 21 and x is 19. Find x.",
              "options": [
                {
                  "label": "A",
                  "text": "21"
                },
                {
                  "label": "B",
                  "text": "22"
                },
                {
                  "label": "C",
                  "text": "23"
                },
                {
                  "label": "D",
                  "text": "24"
                }
              ],
              "correctIndex": 2,
              "explanation": "Mean of 4 values is 19 ⇒ Total sum = 4 × 19 = 76. Sum of known values = 14 + 18 + 21 = 53 ⇒ x = 76 − 53 = 23.",
              "memoryTip": "Deviation trick: sum of deviations from mean 19 must be 0 ⇒ (−5) + (−1) + (+2) + (x − 19) = 0 ⇒ x = 19 + 4 = 23."
            },
            {
              "id": "apt-set-1-q28",
              "number": 28,
              "topic": "Aptitude Questions (1–40)",
              "question": "A card is drawn from a standard deck. What is the probability of drawing a face card?",
              "options": [
                {
                  "label": "A",
                  "text": "3/13"
                },
                {
                  "label": "B",
                  "text": "4/13"
                },
                {
                  "label": "C",
                  "text": "1/4"
                },
                {
                  "label": "D",
                  "text": "1/13"
                }
              ],
              "correctIndex": 0,
              "explanation": "A standard 52-card deck has 12 face cards (Jack, Queen, King across 4 suits). Probability = 12/52 = 3/13.",
              "memoryTip": "Every suit has identical composition (3 face cards out of 13), so P(face card) = 3/13 without even multiplying by 4."
            },
            {
              "id": "apt-set-1-q29",
              "number": 29,
              "topic": "Aptitude Questions (1–40)",
              "question": "Statements: No poets are careless. Some writers are poets. Conclusions: I. Some writers are not careless. II. All writers are poets.",
              "options": [
                {
                  "label": "A",
                  "text": "Only I follows"
                },
                {
                  "label": "B",
                  "text": "Only II follows"
                },
                {
                  "label": "C",
                  "text": "Both follow"
                },
                {
                  "label": "D",
                  "text": "Neither follows"
                }
              ],
              "correctIndex": 0,
              "explanation": "Those writers who are poets cannot be careless (since no poet is careless), so Conclusion I (\"Some writers are not careless\") follows. Conclusion II (\"All writers are poets\") overgeneralizes from \"some\" and does not follow.",
              "memoryTip": "Syllogism rule: \"Some A are B\" + \"No B is C\" ⇒ \"Some A are not C\"; \"Some\" never implies \"All\"."
            },
            {
              "id": "apt-set-1-q30",
              "number": 30,
              "topic": "Aptitude Questions (1–40)",
              "question": "In a certain code, FISH is written as HKUJ. How is BIRD written?",
              "options": [
                {
                  "label": "A",
                  "text": "DKTF"
                },
                {
                  "label": "B",
                  "text": "DKSE"
                },
                {
                  "label": "C",
                  "text": "CJSE"
                },
                {
                  "label": "D",
                  "text": "DJSF"
                }
              ],
              "correctIndex": 0,
              "explanation": "Compare FISH → HKUJ: each letter shifts +2 (F→H, I→K, S→U, H→J). Applying +2 to BIRD gives B→D, I→K, R→T, D→F ⇒ DKTF.",
              "memoryTip": "Use EJOTY (5-10-15-20-25) letter positions to spot shifts fast: F(6)→H(8) means +2, so D(4)→F(6) confirms DKTF."
            },
            {
              "id": "apt-set-1-q31",
              "number": 31,
              "topic": "Aptitude Questions (1–40)",
              "question": "A is the father of B. C is the wife of A. D is the brother of B. How is C related to D?",
              "options": [
                {
                  "label": "A",
                  "text": "Sister"
                },
                {
                  "label": "B",
                  "text": "Mother"
                },
                {
                  "label": "C",
                  "text": "Aunt"
                },
                {
                  "label": "D",
                  "text": "Grandmother"
                }
              ],
              "correctIndex": 1,
              "explanation": "A is the father of B, and D is B’s brother, so A is D’s father as well. Since C is A’s wife, C is D’s Mother.",
              "memoryTip": "Siblings share the same parents: once A is father of B and B ↔ D, A’s wife C is automatically mother of both."
            },
            {
              "id": "apt-set-1-q32",
              "number": 32,
              "topic": "Aptitude Questions (1–40)",
              "question": "A man walks 4 km east, then 3 km north. What is the shortest distance from his starting point?",
              "options": [
                {
                  "label": "A",
                  "text": "5 km"
                },
                {
                  "label": "B",
                  "text": "6 km"
                },
                {
                  "label": "C",
                  "text": "7 km"
                },
                {
                  "label": "D",
                  "text": "8 km"
                }
              ],
              "correctIndex": 0,
              "explanation": "Moving 4 km east and 3 km north forms a right-angled triangle. Shortest distance = √(4² + 3²) = √(16 + 9) = √25 = 5 km.",
              "memoryTip": "Recognize classic Pythagorean triples instantly: (3,4,5), (5,12,13), (8,15,17) — no square-root arithmetic needed."
            },
            {
              "id": "apt-set-1-q33",
              "number": 33,
              "topic": "Aptitude Questions (1–40)",
              "question": "A shop sold 240 items in a week. If 35% were sold on Saturday, how many items were sold on Saturday?",
              "options": [
                {
                  "label": "A",
                  "text": "72"
                },
                {
                  "label": "B",
                  "text": "78"
                },
                {
                  "label": "C",
                  "text": "84"
                },
                {
                  "label": "D",
                  "text": "90"
                }
              ],
              "correctIndex": 2,
              "explanation": "Items sold on Saturday = 35% of 240 = (35/100) × 240 = 0.35 × 240 = 84 items.",
              "memoryTip": "Split percentages mentally: 35% of 240 = 30% (72) + 5% (12) = 84."
            },
            {
              "id": "apt-set-1-q34",
              "number": 34,
              "topic": "Aptitude Questions (1–40)",
              "question": "A worker's salary rises from ₹18,000 to ₹19,800. Find the percentage increase.",
              "options": [
                {
                  "label": "A",
                  "text": "8%"
                },
                {
                  "label": "B",
                  "text": "9%"
                },
                {
                  "label": "C",
                  "text": "10%"
                },
                {
                  "label": "D",
                  "text": "12%"
                }
              ],
              "correctIndex": 2,
              "explanation": "Salary increase = ₹19,800 − ₹18,000 = ₹1,800. Percentage increase = (1,800 / 18,000) × 100 = 10%.",
              "memoryTip": "Always divide by the ORIGINAL (base) value: % change = [(New − Old) / Old] × 100."
            },
            {
              "id": "apt-set-1-q35",
              "number": 35,
              "topic": "Aptitude Questions (1–40)",
              "question": "A and B invest ₹6,000 and ₹8,000 respectively. What is B's share of a profit of ₹7,000?",
              "options": [
                {
                  "label": "A",
                  "text": "₹3,000"
                },
                {
                  "label": "B",
                  "text": "₹3,500"
                },
                {
                  "label": "C",
                  "text": "₹4,000"
                },
                {
                  "label": "D",
                  "text": "₹4,500"
                }
              ],
              "correctIndex": 2,
              "explanation": "Investment ratio A:B = 6,000:8,000 = 3:4 (total 7 parts). B’s share = (4/7) × ₹7,000 = ₹4,000.",
              "memoryTip": "For equal investment durations, profit splits in the exact capital ratio; cancel common zeros first (6:8 → 3:4)."
            },
            {
              "id": "apt-set-1-q36",
              "number": 36,
              "topic": "Aptitude Questions (1–40)",
              "question": "A boat travels 30 km downstream in 2 hours. What is its downstream speed?",
              "options": [
                {
                  "label": "A",
                  "text": "12 km/h"
                },
                {
                  "label": "B",
                  "text": "15 km/h"
                },
                {
                  "label": "C",
                  "text": "18 km/h"
                },
                {
                  "label": "D",
                  "text": "20 km/h"
                }
              ],
              "correctIndex": 1,
              "explanation": "Downstream speed = Distance / Time = 30 km / 2 hours = 15 km/h.",
              "memoryTip": "Downstream speed = still-water speed + stream speed (u + v), and whenever total distance & time are given, just use D/T."
            },
            {
              "id": "apt-set-1-q37",
              "number": 37,
              "topic": "Aptitude Questions (1–40)",
              "question": "A job is completed by 8 people in 15 days. How many people are needed to complete it in 10 days at the same rate?",
              "options": [
                {
                  "label": "A",
                  "text": "10"
                },
                {
                  "label": "B",
                  "text": "12"
                },
                {
                  "label": "C",
                  "text": "14"
                },
                {
                  "label": "D",
                  "text": "16"
                }
              ],
              "correctIndex": 1,
              "explanation": "Total work (People × Days) stays constant: 8 × 15 = N × 10 ⇒ 120 = 10N ⇒ N = 12 people.",
              "memoryTip": "Inverse proportion rule (M₁D₁ = M₂D₂): cutting days to 2/3 requires 3/2 as many workers (8 × 3/2 = 12)."
            },
            {
              "id": "apt-set-1-q38",
              "number": 38,
              "topic": "Aptitude Questions (1–40)",
              "question": "A bag has 3 yellow, 5 green and 2 blue balls. What is the probability of not picking a blue ball?",
              "options": [
                {
                  "label": "A",
                  "text": "1/5"
                },
                {
                  "label": "B",
                  "text": "2/5"
                },
                {
                  "label": "C",
                  "text": "3/5"
                },
                {
                  "label": "D",
                  "text": "4/5"
                }
              ],
              "correctIndex": 3,
              "explanation": "Total balls = 3 + 5 + 2 = 10. Non-blue balls = 3 yellow + 5 green = 8, so P(not blue) = 8/10 = 4/5.",
              "memoryTip": "Complement rule: P(not E) = 1 − P(E) = 1 − 2/10 = 8/10 = 4/5."
            },
            {
              "id": "apt-set-1-q39",
              "number": 39,
              "topic": "Aptitude Questions (1–40)",
              "question": "Statements: All rivers are water bodies. Some water bodies are polluted. Conclusions: I. All rivers are water bodies. II. Some rivers are polluted.",
              "options": [
                {
                  "label": "A",
                  "text": "Only I follows"
                },
                {
                  "label": "B",
                  "text": "Only II follows"
                },
                {
                  "label": "C",
                  "text": "Both follow"
                },
                {
                  "label": "D",
                  "text": "Neither follows"
                }
              ],
              "correctIndex": 0,
              "explanation": "Premise 1 directly guarantees Conclusion I (\"All rivers are water bodies\"). Conclusion II (\"Some rivers are polluted\") does not follow because the polluted water bodies could all be lakes or seas outside rivers.",
              "memoryTip": "Beware the undistributed middle term (\"water bodies\"): \"All A are B; Some B are C\" never guarantees \"Some A are C\"."
            },
            {
              "id": "apt-set-1-q40",
              "number": 40,
              "topic": "Aptitude Questions (1–40)",
              "question": "If NORTH is coded as OPSUI, how is SOUTH coded using the same rule?",
              "options": [
                {
                  "label": "A",
                  "text": "TPVUI"
                },
                {
                  "label": "B",
                  "text": "TPVTH"
                },
                {
                  "label": "C",
                  "text": "RNTUG"
                },
                {
                  "label": "D",
                  "text": "TQWUI"
                }
              ],
              "correctIndex": 0,
              "explanation": "Compare NORTH → OPSUI: every letter shifts +1 (N→O, O→P, R→S, T→U, H→I). Applying +1 to SOUTH gives S→T, O→P, U→V, T→U, H→I ⇒ TPVUI.",
              "memoryTip": "NORTH and SOUTH share their last 3 letters (-RTH vs -UTH); checking just S→T and U→V narrows the answer immediately."
            }
          ]
        },
        {
          "id": "set-1-sec-2",
          "title": "Section B – Data Interpretation (41–45): Line Chart",
          "questions": [
            {
              "id": "apt-set-1-q41",
              "number": 41,
              "topic": "Section B – Data Interpretation (41–45)",
              "question": "The production was highest in which year?",
              "options": [
                {
                  "label": "A",
                  "text": "2021"
                },
                {
                  "label": "B",
                  "text": "2022"
                },
                {
                  "label": "C",
                  "text": "2023"
                },
                {
                  "label": "D",
                  "text": "2024"
                }
              ],
              "correctIndex": 3,
              "explanation": "From the \"Year-wise Production\" line chart: 2021 = 32, 2022 = 46, 2023 = 42, and 2024 = 62 thousand units. The highest peak is in 2024.",
              "image": "/images/aptitude/set-a-line-chart.png",
              "imageCaption": "Year-wise Production",
              "memoryTip": "For highest/lowest line-chart questions, scan the vertical peak directly and double-check its printed data label."
            },
            {
              "id": "apt-set-1-q42",
              "number": 42,
              "topic": "Section B – Data Interpretation (41–45)",
              "question": "What was the total production in 2021 and 2023?",
              "options": [
                {
                  "label": "A",
                  "text": "70 thousand"
                },
                {
                  "label": "B",
                  "text": "74 thousand"
                },
                {
                  "label": "C",
                  "text": "78 thousand"
                },
                {
                  "label": "D",
                  "text": "82 thousand"
                }
              ],
              "correctIndex": 1,
              "explanation": "From the line chart, 2021 = 32 thousand units and 2023 = 42 thousand units. Combined total = 32 + 42 = 74 thousand.",
              "image": "/images/aptitude/set-a-line-chart.png",
              "imageCaption": "Year-wise Production",
              "memoryTip": "Always check the Y-axis unit label (\"thousand units\") before matching your sum to the options."
            },
            {
              "id": "apt-set-1-q43",
              "number": 43,
              "topic": "Section B – Data Interpretation (41–45)",
              "question": "What was the average production over the four years?",
              "options": [
                {
                  "label": "A",
                  "text": "43 thousand"
                },
                {
                  "label": "B",
                  "text": "44 thousand"
                },
                {
                  "label": "C",
                  "text": "45.5 thousand"
                },
                {
                  "label": "D",
                  "text": "46 thousand"
                }
              ],
              "correctIndex": 2,
              "explanation": "From the \"Year-wise Production\" line chart, values are 32, 46, 42, and 62 thousand. Average = (32 + 46 + 42 + 62) / 4 = 182 / 4 = 45.5 thousand.",
              "image": "/images/aptitude/set-a-line-chart.png",
              "imageCaption": "Year-wise Production",
              "memoryTip": "Group friendly pairs first (32 + 62 = 94; 46 + 42 = 88; 94 + 88 = 182) and halve twice to divide by 4 cleanly."
            },
            {
              "id": "apt-set-1-q44",
              "number": 44,
              "topic": "Section B – Data Interpretation (41–45)",
              "question": "What was the percentage increase from 2021 to 2024?",
              "options": [
                {
                  "label": "A",
                  "text": "75%"
                },
                {
                  "label": "B",
                  "text": "87.5%"
                },
                {
                  "label": "C",
                  "text": "90%"
                },
                {
                  "label": "D",
                  "text": "93.75%"
                }
              ],
              "correctIndex": 3,
              "explanation": "Production rose from 32 (2021) to 62 (2024), an increase of 30. % increase = (30 / 32) × 100 = (15 / 16) × 100 = 93.75%.",
              "image": "/images/aptitude/set-a-line-chart.png",
              "imageCaption": "Year-wise Production",
              "memoryTip": "Use fraction complements: 30/32 = 1 − 2/32 = 1 − 1/16 = 100% − 6.25% = 93.75% (no long division needed!)."
            },
            {
              "id": "apt-set-1-q45",
              "number": 45,
              "topic": "Section B – Data Interpretation (41–45)",
              "question": "In which year did production fall compared with the previous year?",
              "options": [
                {
                  "label": "A",
                  "text": "2022"
                },
                {
                  "label": "B",
                  "text": "2023"
                },
                {
                  "label": "C",
                  "text": "2024"
                },
                {
                  "label": "D",
                  "text": "No decrease"
                }
              ],
              "correctIndex": 1,
              "explanation": "Year-to-year changes: 2021→2022 rose (32→46), 2022→2023 fell (46→42), and 2023→2024 rose (42→62). Only 2023 recorded a fall.",
              "image": "/images/aptitude/set-a-line-chart.png",
              "imageCaption": "Year-wise Production",
              "memoryTip": "On a line chart, any downward-sloping segment marks a year-over-year decrease at its right endpoint."
            }
          ],
          "image": "/images/aptitude/set-a-line-chart.png",
          "imageCaption": "Year-wise Production"
        },
        {
          "id": "set-1-sec-3",
          "title": "Section C – Data Interpretation (46–50): Bar Chart",
          "questions": [
            {
              "id": "apt-set-1-q46",
              "number": 46,
              "topic": "Section C – Data Interpretation (46–50)",
              "question": "Which team processed the greatest number of units?",
              "options": [
                {
                  "label": "A",
                  "text": "P"
                },
                {
                  "label": "B",
                  "text": "Q"
                },
                {
                  "label": "C",
                  "text": "R"
                },
                {
                  "label": "D",
                  "text": "S"
                }
              ],
              "correctIndex": 3,
              "explanation": "From the \"Units Processed by Teams\" bar chart: P = 28, Q = 35, R = 22, S = 40, T = 25. Team S processed the greatest number (40 units).",
              "image": "/images/aptitude/set-a-bar-chart.png",
              "imageCaption": "Units Processed by Teams",
              "memoryTip": "Read the tallest bar and verify its exact numeric label on top to avoid visual parallax errors."
            },
            {
              "id": "apt-set-1-q47",
              "number": 47,
              "topic": "Section C – Data Interpretation (46–50)",
              "question": "How many units were processed by teams P and T together?",
              "options": [
                {
                  "label": "A",
                  "text": "48"
                },
                {
                  "label": "B",
                  "text": "50"
                },
                {
                  "label": "C",
                  "text": "53"
                },
                {
                  "label": "D",
                  "text": "55"
                }
              ],
              "correctIndex": 2,
              "explanation": "From the bar chart, Team P = 28 units and Team T = 25 units. Combined total = 28 + 25 = 53 units.",
              "image": "/images/aptitude/set-a-bar-chart.png",
              "imageCaption": "Units Processed by Teams",
              "memoryTip": "Double-check team letters along the X-axis (P is 1st, T is 5th) before adding bar heights."
            },
            {
              "id": "apt-set-1-q48",
              "number": 48,
              "topic": "Section C – Data Interpretation (46–50)",
              "question": "What is the difference between the output of teams S and R?",
              "options": [
                {
                  "label": "A",
                  "text": "15"
                },
                {
                  "label": "B",
                  "text": "16"
                },
                {
                  "label": "C",
                  "text": "18"
                },
                {
                  "label": "D",
                  "text": "20"
                }
              ],
              "correctIndex": 2,
              "explanation": "From the bar chart, Team S = 40 units and Team R = 22 units. Difference = 40 − 22 = 18 units.",
              "image": "/images/aptitude/set-a-bar-chart.png",
              "imageCaption": "Units Processed by Teams",
              "memoryTip": "Bar-chart difference questions simply subtract the two exact bar labels: always verify you picked the right letters."
            },
            {
              "id": "apt-set-1-q49",
              "number": 49,
              "topic": "Section C – Data Interpretation (46–50)",
              "question": "What is the average output of the five teams?",
              "options": [
                {
                  "label": "A",
                  "text": "28"
                },
                {
                  "label": "B",
                  "text": "29"
                },
                {
                  "label": "C",
                  "text": "30"
                },
                {
                  "label": "D",
                  "text": "31"
                }
              ],
              "correctIndex": 2,
              "explanation": "Total across all 5 teams = 28 + 35 + 22 + 40 + 25 = 150 units. Average = 150 / 5 = 30 units.",
              "image": "/images/aptitude/set-a-bar-chart.png",
              "imageCaption": "Units Processed by Teams",
              "memoryTip": "Pair complementary digits (28+22=50, 35+25=60, +40=150) — dividing by 5 is just doubling and dropping a zero."
            },
            {
              "id": "apt-set-1-q50",
              "number": 50,
              "topic": "Section C – Data Interpretation (46–50)",
              "question": "Which team processed 7 units more than team P?",
              "options": [
                {
                  "label": "A",
                  "text": "Q"
                },
                {
                  "label": "B",
                  "text": "R"
                },
                {
                  "label": "C",
                  "text": "S"
                },
                {
                  "label": "D",
                  "text": "T"
                }
              ],
              "correctIndex": 0,
              "explanation": "Team P processed 28 units, so 7 units more is 28 + 7 = 35 units, which matches Team Q on the bar chart.",
              "image": "/images/aptitude/set-a-bar-chart.png",
              "imageCaption": "Units Processed by Teams",
              "memoryTip": "Compute the target value first (28 + 7 = 35), then scan the bar tops for that exact number."
            }
          ],
          "image": "/images/aptitude/set-a-bar-chart.png",
          "imageCaption": "Units Processed by Teams"
        },
        {
          "id": "set-1-sec-4",
          "title": "Section D – Data Interpretation (51–55): Pie Chart",
          "questions": [
            {
              "id": "apt-set-1-q51",
              "number": 51,
              "topic": "Section D – Data Interpretation (51–55)",
              "question": "Which spending category has the largest share?",
              "options": [
                {
                  "label": "A",
                  "text": "Transport"
                },
                {
                  "label": "B",
                  "text": "Food"
                },
                {
                  "label": "C",
                  "text": "Books"
                },
                {
                  "label": "D",
                  "text": "Other"
                }
              ],
              "correctIndex": 0,
              "explanation": "From the \"Monthly Spending Distribution\" pie chart: Transport = 35%, Food = 30%, Books = 20%, Other = 15%. Transport has the largest share (35%).",
              "image": "/images/aptitude/set-a-pie-chart.png",
              "imageCaption": "Monthly Spending Distribution",
              "memoryTip": "Always verify the pie slices sum to 100% (35 + 30 + 20 + 15 = 100%) and trust printed % labels over visual slice size."
            },
            {
              "id": "apt-set-1-q52",
              "number": 52,
              "topic": "Section D – Data Interpretation (51–55)",
              "question": "If monthly spending is ₹24,000, how much is spent on food?",
              "options": [
                {
                  "label": "A",
                  "text": "₹6,000"
                },
                {
                  "label": "B",
                  "text": "₹7,200"
                },
                {
                  "label": "C",
                  "text": "₹8,000"
                },
                {
                  "label": "D",
                  "text": "₹8,400"
                }
              ],
              "correctIndex": 1,
              "explanation": "From the pie chart, Food accounts for 30%. Food spending = 30% of ₹24,000 = 0.30 × 24,000 = ₹7,200.",
              "image": "/images/aptitude/set-a-pie-chart.png",
              "imageCaption": "Monthly Spending Distribution",
              "memoryTip": "Find 10% first (drop one zero: ₹2,400), then multiply by 3 for 30% ⇒ ₹7,200 in 2 seconds."
            },
            {
              "id": "apt-set-1-q53",
              "number": 53,
              "topic": "Section D – Data Interpretation (51–55)",
              "question": "What is the combined percentage for books and other expenses?",
              "options": [
                {
                  "label": "A",
                  "text": "30%"
                },
                {
                  "label": "B",
                  "text": "35%"
                },
                {
                  "label": "C",
                  "text": "40%"
                },
                {
                  "label": "D",
                  "text": "45%"
                }
              ],
              "correctIndex": 1,
              "explanation": "From the pie chart, Books = 20% and Other = 15%. Combined share = 20% + 15% = 35%.",
              "image": "/images/aptitude/set-a-pie-chart.png",
              "imageCaption": "Monthly Spending Distribution",
              "memoryTip": "Combined pie-chart percentages add directly — no need to convert to rupee amounts unless asked."
            },
            {
              "id": "apt-set-1-q54",
              "number": 54,
              "topic": "Section D – Data Interpretation (51–55)",
              "question": "What is the central angle for transport expenses?",
              "options": [
                {
                  "label": "A",
                  "text": "108°"
                },
                {
                  "label": "B",
                  "text": "120°"
                },
                {
                  "label": "C",
                  "text": "126°"
                },
                {
                  "label": "D",
                  "text": "144°"
                }
              ],
              "correctIndex": 2,
              "explanation": "From the pie chart, Transport = 35%. Central angle = 35% of 360° = (35/100) × 360° = 35 × 3.6° = 126°.",
              "image": "/images/aptitude/set-a-pie-chart.png",
              "imageCaption": "Monthly Spending Distribution",
              "memoryTip": "Pie-chart golden rule: 1% = 3.6° (and 5% = 18°, 10% = 36°), so 35% = 7 × 18° = 126°."
            },
            {
              "id": "apt-set-1-q55",
              "number": 55,
              "topic": "Section D – Data Interpretation (51–55)",
              "question": "If books account for ₹4,800, what is the total monthly spending?",
              "options": [
                {
                  "label": "A",
                  "text": "₹20,000"
                },
                {
                  "label": "B",
                  "text": "₹22,000"
                },
                {
                  "label": "C",
                  "text": "₹24,000"
                },
                {
                  "label": "D",
                  "text": "₹26,000"
                }
              ],
              "correctIndex": 2,
              "explanation": "From the pie chart, Books = 20% = 1/5 of total spending. Since 20% = ₹4,800, Total = ₹4,800 × 5 = ₹24,000.",
              "image": "/images/aptitude/set-a-pie-chart.png",
              "imageCaption": "Monthly Spending Distribution",
              "memoryTip": "To recover 100% from a slice, multiply by (100 / slice%): 20% ⇒ ×5, 25% ⇒ ×4, 10% ⇒ ×10."
            }
          ],
          "image": "/images/aptitude/set-a-pie-chart.png",
          "imageCaption": "Monthly Spending Distribution"
        },
        {
          "id": "set-1-sec-5",
          "title": "Section E – Data Interpretation (56–60): Table",
          "questions": [
            {
              "id": "apt-set-1-q56",
              "number": 56,
              "topic": "Section E – Data Interpretation (56–60)",
              "question": "In which quarter were the most orders recorded?",
              "options": [
                {
                  "label": "A",
                  "text": "Q1"
                },
                {
                  "label": "B",
                  "text": "Q2"
                },
                {
                  "label": "C",
                  "text": "Q3"
                },
                {
                  "label": "D",
                  "text": "Q4"
                }
              ],
              "correctIndex": 3,
              "explanation": "From the table: Q1 = 140, Q2 = 160, Q3 = 150, Q4 = 190. The highest number of orders was recorded in Q4 (190).",
              "memoryTip": "Scan the full row left-to-right before locking in the max so you don’t miss a higher value in the final column."
            },
            {
              "id": "apt-set-1-q57",
              "number": 57,
              "topic": "Section E – Data Interpretation (56–60)",
              "question": "How many orders were recorded in Q1 and Q3 together?",
              "options": [
                {
                  "label": "A",
                  "text": "280"
                },
                {
                  "label": "B",
                  "text": "290"
                },
                {
                  "label": "C",
                  "text": "300"
                },
                {
                  "label": "D",
                  "text": "310"
                }
              ],
              "correctIndex": 1,
              "explanation": "From the table, Q1 = 140 orders and Q3 = 150 orders. Together: 140 + 150 = 290 orders.",
              "memoryTip": "Watch non-adjacent columns (Q1 and Q3) carefully so you don’t accidentally add Q1 and Q2."
            },
            {
              "id": "apt-set-1-q58",
              "number": 58,
              "topic": "Section E – Data Interpretation (56–60)",
              "question": "What is the average number of orders per quarter?",
              "options": [
                {
                  "label": "A",
                  "text": "155"
                },
                {
                  "label": "B",
                  "text": "160"
                },
                {
                  "label": "C",
                  "text": "165"
                },
                {
                  "label": "D",
                  "text": "170"
                }
              ],
              "correctIndex": 1,
              "explanation": "Sum of all 4 quarters = 140 + 160 + 150 + 190 = 640 orders. Average per quarter = 640 / 4 = 160 orders.",
              "memoryTip": "Assumed-mean shortcut around 160: deviations are (−20) + 0 + (−10) + (+30) = 0, proving average = 160 instantly."
            },
            {
              "id": "apt-set-1-q59",
              "number": 59,
              "topic": "Section E – Data Interpretation (56–60)",
              "question": "By how many orders did Q4 exceed Q2?",
              "options": [
                {
                  "label": "A",
                  "text": "20"
                },
                {
                  "label": "B",
                  "text": "25"
                },
                {
                  "label": "C",
                  "text": "30"
                },
                {
                  "label": "D",
                  "text": "35"
                }
              ],
              "correctIndex": 2,
              "explanation": "From the table, Q4 = 190 orders and Q2 = 160 orders. Excess = 190 − 160 = 30 orders.",
              "memoryTip": "\"By how many did A exceed B\" means absolute difference (A − B), NOT percentage difference."
            },
            {
              "id": "apt-set-1-q60",
              "number": 60,
              "topic": "Section E – Data Interpretation (56–60)",
              "question": "What is the ratio of Q1 orders to Q4 orders?",
              "options": [
                {
                  "label": "A",
                  "text": "14:19"
                },
                {
                  "label": "B",
                  "text": "9:7"
                },
                {
                  "label": "C",
                  "text": "3:4"
                },
                {
                  "label": "D",
                  "text": "4:5"
                }
              ],
              "correctIndex": 0,
              "explanation": "From the table, Q1 = 140 and Q4 = 190. Dividing both by 10 gives the simplified ratio 140 : 190 = 14 : 19.",
              "memoryTip": "Preserve the exact order asked (\"Q1 to Q4\" = Q1 : Q4) and divide by the GCD (here 10; 19 is prime so 14:19 is lowest)."
            }
          ],
          "tableMarkdown": "| Period | Q1 | Q2 | Q3 | Q4 |\n|---|---:|---:|---:|---:|\n| Orders / Visitors | 140 | 160 | 150 | 190 |"
        }
      ]
    },
    {
      "id": "set-2",
      "title": "Practice Set 2",
      "subtitle": "40 Aptitude + 20 Data Interpretation MCQs",
      "isOfficialEndSem": false,
      "sections": [
        {
          "id": "set-2-sec-1",
          "title": "Section A – Aptitude Questions (1–40)",
          "questions": [
            {
              "id": "apt-set-2-q1",
              "number": 1,
              "topic": "Aptitude Questions (1–40)",
              "question": "A price of ₹750 is reduced by 8%. What is the new price?",
              "options": [
                {
                  "label": "A",
                  "text": "₹680"
                },
                {
                  "label": "B",
                  "text": "₹690"
                },
                {
                  "label": "C",
                  "text": "₹700"
                },
                {
                  "label": "D",
                  "text": "₹710"
                }
              ],
              "correctIndex": 1,
              "explanation": "Discount = 8% of ₹750 = (8/100) × 750 = ₹60. New price = ₹750 − ₹60 = ₹690.",
              "memoryTip": "Percentage symmetry trick: 8% of 750 = 750% of 8 = 7.5 × 8 = 60, then subtract from 750 ⇒ ₹690."
            },
            {
              "id": "apt-set-2-q2",
              "number": 2,
              "topic": "Aptitude Questions (1–40)",
              "question": "The ratio of red to blue flags is 3:8. If there are 55 flags, how many are red?",
              "options": [
                {
                  "label": "A",
                  "text": "12"
                },
                {
                  "label": "B",
                  "text": "15"
                },
                {
                  "label": "C",
                  "text": "18"
                },
                {
                  "label": "D",
                  "text": "20"
                }
              ],
              "correctIndex": 1,
              "explanation": "Total ratio parts = 3 + 8 = 11, so 1 part = 55 / 11 = 5 flags. Red flags = 3 parts = 3 × 5 = 15.",
              "memoryTip": "Red = Total × [red / (red + blue)] = 55 × (3/11) = 15; check that 15 + 40 = 55."
            },
            {
              "id": "apt-set-2-q3",
              "number": 3,
              "topic": "Aptitude Questions (1–40)",
              "question": "A dozen eggs cost ₹72. What is the cost of 20 eggs at the same rate?",
              "options": [
                {
                  "label": "A",
                  "text": "₹100"
                },
                {
                  "label": "B",
                  "text": "₹110"
                },
                {
                  "label": "C",
                  "text": "₹120"
                },
                {
                  "label": "D",
                  "text": "₹125"
                }
              ],
              "correctIndex": 2,
              "explanation": "1 dozen = 12 eggs costing ₹72 ⇒ 1 egg = 72 / 12 = ₹6. Therefore, 20 eggs cost 20 × ₹6 = ₹120.",
              "memoryTip": "Remember 1 dozen = 12 (1 score = 20, 1 gross = 144); find unit cost first, then scale by the new quantity."
            },
            {
              "id": "apt-set-2-q4",
              "number": 4,
              "topic": "Aptitude Questions (1–40)",
              "question": "The average of 7 values is 24. If one value 30 is replaced by 16, what is the new average?",
              "options": [
                {
                  "label": "A",
                  "text": "21"
                },
                {
                  "label": "B",
                  "text": "22"
                },
                {
                  "label": "C",
                  "text": "23"
                },
                {
                  "label": "D",
                  "text": "24"
                }
              ],
              "correctIndex": 1,
              "explanation": "Replacing 30 with 16 changes the sum by 16 − 30 = −14. Across 7 values, average shifts by −14 / 7 = −2 ⇒ 24 − 2 = 22.",
              "memoryTip": "Replacement shortcut: New Avg = Old Avg + (New Value − Old Value) / n — never waste time computing the full sum."
            },
            {
              "id": "apt-set-2-q5",
              "number": 5,
              "topic": "Aptitude Questions (1–40)",
              "question": "Find the simple interest on ₹3,600 at 7.5% per annum for 2 years.",
              "options": [
                {
                  "label": "A",
                  "text": "₹480"
                },
                {
                  "label": "B",
                  "text": "₹510"
                },
                {
                  "label": "C",
                  "text": "₹540"
                },
                {
                  "label": "D",
                  "text": "₹560"
                }
              ],
              "correctIndex": 2,
              "explanation": "Simple Interest SI = (P × R × T) / 100 = (3,600 × 7.5 × 2) / 100 = 36 × 15 = ₹540.",
              "memoryTip": "Multiply R × T first (7.5 × 2 = 15%): 15% of 3,600 = 10% (360) + 5% (180) = ₹540."
            },
            {
              "id": "apt-set-2-q6",
              "number": 6,
              "topic": "Aptitude Questions (1–40)",
              "question": "A pipe fills a reservoir in 6 hours and another in 12 hours. How long will both take together?",
              "options": [
                {
                  "label": "A",
                  "text": "3 hours"
                },
                {
                  "label": "B",
                  "text": "4 hours"
                },
                {
                  "label": "C",
                  "text": "5 hours"
                },
                {
                  "label": "D",
                  "text": "6 hours"
                }
              ],
              "correctIndex": 1,
              "explanation": "Combined 1-hour fill rate = 1/6 + 1/12 = (2 + 1)/12 = 3/12 = 1/4 of the reservoir. Time together = 4 hours.",
              "memoryTip": "When one pipe takes twice as long as another (a and 2a), together they always take (2/3)a: (2/3) × 6 = 4 hours."
            },
            {
              "id": "apt-set-2-q7",
              "number": 7,
              "topic": "Aptitude Questions (1–40)",
              "question": "A 240 m train passes a signal post in 16 seconds. Find its speed in km/h.",
              "options": [
                {
                  "label": "A",
                  "text": "45"
                },
                {
                  "label": "B",
                  "text": "50"
                },
                {
                  "label": "C",
                  "text": "54"
                },
                {
                  "label": "D",
                  "text": "60"
                }
              ],
              "correctIndex": 2,
              "explanation": "Speed = Distance / Time = 240 m / 16 s = 15 m/s. Converting to km/h: 15 × (18/5) = 54 km/h.",
              "memoryTip": "A signal post has negligible width, so distance = train length; multiply m/s by 18/5 to get km/h."
            },
            {
              "id": "apt-set-2-q8",
              "number": 8,
              "topic": "Aptitude Questions (1–40)",
              "question": "A car covers 96 km in 1 hour 36 minutes. Find its average speed.",
              "options": [
                {
                  "label": "A",
                  "text": "54 km/h"
                },
                {
                  "label": "B",
                  "text": "60 km/h"
                },
                {
                  "label": "C",
                  "text": "64 km/h"
                },
                {
                  "label": "D",
                  "text": "72 km/h"
                }
              ],
              "correctIndex": 1,
              "explanation": "Convert time to hours: 1 hr 36 min = 1 + 36/60 = 1.6 hours (8/5 hr). Average speed = 96 / 1.6 = 60 km/h.",
              "memoryTip": "36 min = 36/60 = 0.6 hr (every 6 min = 0.1 hr), so 1 h 36 m = 1.6 hr = 8/5 hr ⇒ 96 × 5/8 = 60 km/h."
            },
            {
              "id": "apt-set-2-q9",
              "number": 9,
              "topic": "Aptitude Questions (1–40)",
              "question": "A coin is tossed three times. What is the probability of getting exactly three tails?",
              "options": [
                {
                  "label": "A",
                  "text": "1/2"
                },
                {
                  "label": "B",
                  "text": "1/4"
                },
                {
                  "label": "C",
                  "text": "1/8"
                },
                {
                  "label": "D",
                  "text": "3/8"
                }
              ],
              "correctIndex": 2,
              "explanation": "Tossing a fair coin 3 times yields 2³ = 8 equally likely outcomes. Only 1 outcome (TTT) has three tails ⇒ P = 1/8.",
              "memoryTip": "Independent tosses multiply: P(T, T, T) = (1/2) × (1/2) × (1/2) = (1/2)³ = 1/8."
            },
            {
              "id": "apt-set-2-q10",
              "number": 10,
              "topic": "Aptitude Questions (1–40)",
              "question": "One integer is selected from 1 to 10. What is the probability that it is a prime number?",
              "options": [
                {
                  "label": "A",
                  "text": "1/5"
                },
                {
                  "label": "B",
                  "text": "2/5"
                },
                {
                  "label": "C",
                  "text": "1/2"
                },
                {
                  "label": "D",
                  "text": "3/5"
                }
              ],
              "correctIndex": 1,
              "explanation": "Prime numbers from 1 to 10 are {2, 3, 5, 7} (4 primes; note 1 is neither prime nor composite). Probability = 4/10 = 2/5.",
              "memoryTip": "Classic exam trap: 1 is NOT prime and 2 IS the only even prime — always count {2, 3, 5, 7} carefully."
            },
            {
              "id": "apt-set-2-q11",
              "number": 11,
              "topic": "Aptitude Questions (1–40)",
              "question": "Statements: All nurses are trained. Some trained people are volunteers. Conclusions: I. All nurses are trained. II. Some nurses are volunteers.",
              "options": [
                {
                  "label": "A",
                  "text": "Only I follows"
                },
                {
                  "label": "B",
                  "text": "Only II follows"
                },
                {
                  "label": "C",
                  "text": "Both follow"
                },
                {
                  "label": "D",
                  "text": "Neither follows"
                }
              ],
              "correctIndex": 0,
              "explanation": "Premise 1 directly guarantees Conclusion I (\"All nurses are trained\"). Conclusion II (\"Some nurses are volunteers\") does not follow because the trained volunteers need not overlap with nurses.",
              "memoryTip": "Draw two separate circles (Nurses, Volunteers) inside Trained — if a valid Venn diagram disproves a conclusion, it fails."
            },
            {
              "id": "apt-set-2-q12",
              "number": 12,
              "topic": "Aptitude Questions (1–40)",
              "question": "Statement: The examination hall doors will close at 10:00 a.m. Conclusion: I. Candidates should arrive before 10:00 a.m. II. The examination is cancelled.",
              "options": [
                {
                  "label": "A",
                  "text": "Only I follows"
                },
                {
                  "label": "B",
                  "text": "Only II follows"
                },
                {
                  "label": "C",
                  "text": "Both follow"
                },
                {
                  "label": "D",
                  "text": "Neither follows"
                }
              ],
              "correctIndex": 0,
              "explanation": "Because the exam hall doors close at 10:00 a.m., candidates must arrive before 10:00 a.m. to enter (Conclusion I follows). Conclusion II (\"cancelled\") contradicts the statement.",
              "memoryTip": "In Statement–Conclusion questions, test if the conclusion is a direct practical consequence (I) vs an unsupported contradiction (II)."
            },
            {
              "id": "apt-set-2-q13",
              "number": 13,
              "topic": "Aptitude Questions (1–40)",
              "question": "Statements: Some books are novels. All novels are fiction. Conclusions: I. Some books are fiction. II. All books are fiction.",
              "options": [
                {
                  "label": "A",
                  "text": "Only I follows"
                },
                {
                  "label": "B",
                  "text": "Only II follows"
                },
                {
                  "label": "C",
                  "text": "Both follow"
                },
                {
                  "label": "D",
                  "text": "Neither follows"
                }
              ],
              "correctIndex": 0,
              "explanation": "Books that are novels must also be fiction (since all novels are fiction), so Conclusion I (\"Some books are fiction\") follows. Conclusion II (\"All books are fiction\") fails because non-novel books can be non-fiction.",
              "memoryTip": "\"Some A are B\" + \"All B are C\" guarantees ONLY \"Some A are C\" — never upgrade \"Some\" to \"All\"."
            },
            {
              "id": "apt-set-2-q14",
              "number": 14,
              "topic": "Aptitude Questions (1–40)",
              "question": "Statements: No metal is transparent. All glass objects are transparent. Conclusions: I. No glass object is metal. II. Some metals are glass objects.",
              "options": [
                {
                  "label": "A",
                  "text": "Only I follows"
                },
                {
                  "label": "B",
                  "text": "Only II follows"
                },
                {
                  "label": "C",
                  "text": "Both follow"
                },
                {
                  "label": "D",
                  "text": "Neither follows"
                }
              ],
              "correctIndex": 0,
              "explanation": "All glass objects lie inside Transparent, while Metal is completely disjoint from Transparent ⇒ Glass and Metal cannot overlap, so Conclusion I (\"No glass object is metal\") follows and II fails.",
              "memoryTip": "Re-order premises into a chain: \"All Glass are Transparent\" + \"No Transparent is Metal\" ⇒ \"No Glass is Metal\"."
            },
            {
              "id": "apt-set-2-q15",
              "number": 15,
              "topic": "Aptitude Questions (1–40)",
              "question": "In a code, each letter is replaced by the next letter in the alphabet. How is PLANE coded?",
              "options": [
                {
                  "label": "A",
                  "text": "QMBOF"
                },
                {
                  "label": "B",
                  "text": "QLBOF"
                },
                {
                  "label": "C",
                  "text": "QMBNF"
                },
                {
                  "label": "D",
                  "text": "PMBOF"
                }
              ],
              "correctIndex": 0,
              "explanation": "Shifting each letter of PLANE forward by +1 gives: P→Q, L→M, A→B, N→O, E→F ⇒ QMBOF.",
              "memoryTip": "Write the target word vertically and step +1 letter by letter; cross-check the middle letters (L→M, N→O) against distractors."
            },
            {
              "id": "apt-set-2-q16",
              "number": 16,
              "topic": "Aptitude Questions (1–40)",
              "question": "If each letter is moved two places forward, how is HOUSE coded?",
              "options": [
                {
                  "label": "A",
                  "text": "JQWUG"
                },
                {
                  "label": "B",
                  "text": "JQWTF"
                },
                {
                  "label": "C",
                  "text": "IQWUG"
                },
                {
                  "label": "D",
                  "text": "JPVUG"
                }
              ],
              "correctIndex": 0,
              "explanation": "Shifting each letter of HOUSE forward by +2 gives: H→J, O→Q, U→W, S→U, E→G ⇒ JQWUG.",
              "memoryTip": "Count +2 cleanly (skip one letter in between: H[i]J, O[p]Q, U[v]W, S[t]U, E[f]G) to avoid off-by-one slips."
            },
            {
              "id": "apt-set-2-q17",
              "number": 17,
              "topic": "Aptitude Questions (1–40)",
              "question": "Facing south, Vikram turns left, then right, then right again. Which direction is he facing?",
              "options": [
                {
                  "label": "A",
                  "text": "North"
                },
                {
                  "label": "B",
                  "text": "South"
                },
                {
                  "label": "C",
                  "text": "East"
                },
                {
                  "label": "D",
                  "text": "West"
                }
              ],
              "correctIndex": 3,
              "explanation": "Starting at South: 1st turn Left → East; 2nd turn Right → South; 3rd turn Right → West.",
              "memoryTip": "Cancel opposite turns first! One Left + one Right = 0, leaving a single Right turn (90° CW) from South → West."
            },
            {
              "id": "apt-set-2-q18",
              "number": 18,
              "topic": "Aptitude Questions (1–40)",
              "question": "A woman walks 11 m west, then 5 m south, then 11 m east. How far is she from her starting point?",
              "options": [
                {
                  "label": "A",
                  "text": "5 m"
                },
                {
                  "label": "B",
                  "text": "11 m"
                },
                {
                  "label": "C",
                  "text": "16 m"
                },
                {
                  "label": "D",
                  "text": "27 m"
                }
              ],
              "correctIndex": 0,
              "explanation": "Moving 11 m west and then 11 m east cancels out horizontal movement (11 − 11 = 0 m), leaving a net displacement of 5 m south from the start.",
              "memoryTip": "Equal opposite moves (11 m W and 11 m E) cancel completely — the answer is simply the remaining perpendicular leg (5 m)."
            },
            {
              "id": "apt-set-2-q19",
              "number": 19,
              "topic": "Aptitude Questions (1–40)",
              "question": "Pooja is the daughter of Ramesh. Ramesh is the son of Kavita. How is Kavita related to Pooja?",
              "options": [
                {
                  "label": "A",
                  "text": "Aunt"
                },
                {
                  "label": "B",
                  "text": "Grandmother"
                },
                {
                  "label": "C",
                  "text": "Mother"
                },
                {
                  "label": "D",
                  "text": "Sister"
                }
              ],
              "correctIndex": 1,
              "explanation": "Ramesh is Pooja’s father, and Ramesh is Kavita’s son ⇒ Kavita is the mother of Pooja’s father, making Kavita Pooja’s Grandmother.",
              "memoryTip": "Count generations: Pooja (0) ↑ Ramesh (+1, father) ↑ Kavita (+2, female parent) ⇒ paternal Grandmother."
            },
            {
              "id": "apt-set-2-q20",
              "number": 20,
              "topic": "Aptitude Questions (1–40)",
              "question": "Arun says, “The woman in the photograph is my father’s mother.” Who is the woman to Arun?",
              "options": [
                {
                  "label": "A",
                  "text": "Aunt"
                },
                {
                  "label": "B",
                  "text": "Mother"
                },
                {
                  "label": "C",
                  "text": "Grandmother"
                },
                {
                  "label": "D",
                  "text": "Sister"
                }
              ],
              "correctIndex": 2,
              "explanation": "Arun’s father’s mother is the female parent of Arun’s father — two generations above Arun on the paternal side — so she is Arun’s Grandmother.",
              "memoryTip": "Break possessive chains right-to-left: \"my father’s mother\" = parent of father = paternal Grandmother."
            },
            {
              "id": "apt-set-2-q21",
              "number": 21,
              "topic": "Aptitude Questions (1–40)",
              "question": "A sum is shared in the ratio 2:3:5. If the largest share is ₹450, what is the total amount?",
              "options": [
                {
                  "label": "A",
                  "text": "₹800"
                },
                {
                  "label": "B",
                  "text": "₹850"
                },
                {
                  "label": "C",
                  "text": "₹900"
                },
                {
                  "label": "D",
                  "text": "₹950"
                }
              ],
              "correctIndex": 2,
              "explanation": "In ratio 2:3:5, the largest share is 5 parts = ₹450 ⇒ 1 part = 450 / 5 = ₹90. Total amount = (2 + 3 + 5) = 10 parts = 10 × ₹90 = ₹900.",
              "memoryTip": "Notice 5 is exactly half of (2 + 3 + 5 = 10), so the largest share is 50% of the total ⇒ Total = 2 × ₹450 = ₹900."
            },
            {
              "id": "apt-set-2-q22",
              "number": 22,
              "topic": "Aptitude Questions (1–40)",
              "question": "An item costing ₹1,500 is sold at a loss of 12%. Find its selling price.",
              "options": [
                {
                  "label": "A",
                  "text": "₹1,280"
                },
                {
                  "label": "B",
                  "text": "₹1,300"
                },
                {
                  "label": "C",
                  "text": "₹1,320"
                },
                {
                  "label": "D",
                  "text": "₹1,350"
                }
              ],
              "correctIndex": 2,
              "explanation": "Loss = 12% of ₹1,500 = ₹180. Selling Price SP = CP × (1 − 0.12) = 1,500 × 0.88 = ₹1,320.",
              "memoryTip": "Compute 10% (150) + 2% (30) = 180 and subtract from CP (1,500 − 180 = ₹1,320) to avoid long decimal multiplication."
            },
            {
              "id": "apt-set-2-q23",
              "number": 23,
              "topic": "Aptitude Questions (1–40)",
              "question": "The length and breadth of a rectangle are 15 cm and 8 cm. Find its diagonal.",
              "options": [
                {
                  "label": "A",
                  "text": "16 cm"
                },
                {
                  "label": "B",
                  "text": "17 cm"
                },
                {
                  "label": "C",
                  "text": "18 cm"
                },
                {
                  "label": "D",
                  "text": "19 cm"
                }
              ],
              "correctIndex": 1,
              "explanation": "By Pythagoras’ theorem, Diagonal = √(l² + b²) = √(15² + 8²) = √(225 + 64) = √289 = 17 cm.",
              "memoryTip": "Spot the standard (8, 15, 17) Pythagorean triple immediately — diagonal = 17 cm with zero calculation."
            },
            {
              "id": "apt-set-2-q24",
              "number": 24,
              "topic": "Aptitude Questions (1–40)",
              "question": "A can finish a task in 20 days. After working alone for 5 days, what fraction of the task remains?",
              "options": [
                {
                  "label": "A",
                  "text": "1/4"
                },
                {
                  "label": "B",
                  "text": "1/2"
                },
                {
                  "label": "C",
                  "text": "3/4"
                },
                {
                  "label": "D",
                  "text": "4/5"
                }
              ],
              "correctIndex": 2,
              "explanation": "In 5 days, A completes 5/20 = 1/4 of the task. Remaining fraction = 1 − 1/4 = 3/4.",
              "memoryTip": "Read carefully whether the question asks for work DONE (t/T = 1/4) or work REMAINING (1 − t/T = 3/4)."
            },
            {
              "id": "apt-set-2-q25",
              "number": 25,
              "topic": "Aptitude Questions (1–40)",
              "question": "A bus travels 210 km at 70 km/h. How long does it take?",
              "options": [
                {
                  "label": "A",
                  "text": "2 hours"
                },
                {
                  "label": "B",
                  "text": "2.5 hours"
                },
                {
                  "label": "C",
                  "text": "3 hours"
                },
                {
                  "label": "D",
                  "text": "3.5 hours"
                }
              ],
              "correctIndex": 2,
              "explanation": "Time = Distance / Speed = 210 km / 70 km/h = 3 hours.",
              "memoryTip": "Use the DST triangle (D = S × T): check that units match (km and km/h → hours), then divide 210 ÷ 70 = 3."
            },
            {
              "id": "apt-set-2-q26",
              "number": 26,
              "topic": "Aptitude Questions (1–40)",
              "question": "A person travels equal distances at 30 km/h and 60 km/h. What is the average speed for the whole journey?",
              "options": [
                {
                  "label": "A",
                  "text": "35 km/h"
                },
                {
                  "label": "B",
                  "text": "40 km/h"
                },
                {
                  "label": "C",
                  "text": "45 km/h"
                },
                {
                  "label": "D",
                  "text": "50 km/h"
                }
              ],
              "correctIndex": 1,
              "explanation": "For two equal distances at speeds a = 30 and b = 60 km/h, Average Speed = 2ab/(a + b) = (2 × 30 × 60)/(30 + 60) = 3,600 / 90 = 40 km/h.",
              "memoryTip": "NEVER take the arithmetic mean (45 km/h) for equal distances! Always use the harmonic mean 2ab/(a + b), which is always smaller."
            },
            {
              "id": "apt-set-2-q27",
              "number": 27,
              "topic": "Aptitude Questions (1–40)",
              "question": "The average of 5 consecutive even numbers is 26. What is the largest number?",
              "options": [
                {
                  "label": "A",
                  "text": "28"
                },
                {
                  "label": "B",
                  "text": "30"
                },
                {
                  "label": "C",
                  "text": "32"
                },
                {
                  "label": "D",
                  "text": "34"
                }
              ],
              "correctIndex": 1,
              "explanation": "For an odd count (5) of consecutive even numbers, the average equals the middle (3rd) number = 26. The sequence is 22, 24, 26, 28, 30 ⇒ largest = 30.",
              "memoryTip": "For n consecutive even/odd numbers with average M, Largest = M + (n − 1) and Smallest = M − (n − 1) ⇒ 26 + 4 = 30."
            },
            {
              "id": "apt-set-2-q28",
              "number": 28,
              "topic": "Aptitude Questions (1–40)",
              "question": "A box has 7 orange and 5 purple balls. What is the probability of selecting a purple ball?",
              "options": [
                {
                  "label": "A",
                  "text": "5/12"
                },
                {
                  "label": "B",
                  "text": "7/12"
                },
                {
                  "label": "C",
                  "text": "1/3"
                },
                {
                  "label": "D",
                  "text": "1/2"
                }
              ],
              "correctIndex": 0,
              "explanation": "Total balls = 7 orange + 5 purple = 12. Probability of selecting a purple ball = 5/12.",
              "memoryTip": "Always sum ALL categories for the denominator first (7 + 5 = 12), not just the other colour."
            },
            {
              "id": "apt-set-2-q29",
              "number": 29,
              "topic": "Aptitude Questions (1–40)",
              "question": "Statements: All athletes exercise daily. Some students are athletes. Conclusions: I. Some students exercise daily. II. All students exercise daily.",
              "options": [
                {
                  "label": "A",
                  "text": "Only I follows"
                },
                {
                  "label": "B",
                  "text": "Only II follows"
                },
                {
                  "label": "C",
                  "text": "Both follow"
                },
                {
                  "label": "D",
                  "text": "Neither follows"
                }
              ],
              "correctIndex": 0,
              "explanation": "Students who are athletes must exercise daily (since all athletes do), so Conclusion I (\"Some students exercise daily\") follows. Conclusion II (\"All students exercise daily\") fails because non-athlete students are not covered.",
              "memoryTip": "\"Some A are B\" + \"All B are C\" ALWAYS implies \"Some A are C\" — never \"All A are C\"."
            },
            {
              "id": "apt-set-2-q30",
              "number": 30,
              "topic": "Aptitude Questions (1–40)",
              "question": "In a code, RAIN is written as SBJO. How is WIND written?",
              "options": [
                {
                  "label": "A",
                  "text": "XJOE"
                },
                {
                  "label": "B",
                  "text": "XJOF"
                },
                {
                  "label": "C",
                  "text": "VJME"
                },
                {
                  "label": "D",
                  "text": "XHOF"
                }
              ],
              "correctIndex": 0,
              "explanation": "Compare RAIN → SBJO: every letter shifts +1 (R→S, A→B, I→J, N→O). Applying +1 to WIND gives W→X, I→J, N→O, D→E ⇒ XJOE.",
              "memoryTip": "Verify the shift on the first and last letters (R→S, N→O ⇒ +1), then encode W→X and D→E to lock onto XJOE fast."
            },
            {
              "id": "apt-set-2-q31",
              "number": 31,
              "topic": "Aptitude Questions (1–40)",
              "question": "M is the sister of N. N is the son of T. How is M related to T?",
              "options": [
                {
                  "label": "A",
                  "text": "Daughter"
                },
                {
                  "label": "B",
                  "text": "Mother"
                },
                {
                  "label": "C",
                  "text": "Aunt"
                },
                {
                  "label": "D",
                  "text": "Cousin"
                }
              ],
              "correctIndex": 0,
              "explanation": "N is T’s son and M is N’s sister (female sibling), so M is also T’s child — specifically, T’s Daughter.",
              "memoryTip": "Gender of T does not matter here: regardless of whether T is father or mother, the sister of T’s son is T’s Daughter."
            },
            {
              "id": "apt-set-2-q32",
              "number": 32,
              "topic": "Aptitude Questions (1–40)",
              "question": "A person moves 6 km north, 8 km east and 6 km south. In which direction is the person from the starting point?",
              "options": [
                {
                  "label": "A",
                  "text": "North"
                },
                {
                  "label": "B",
                  "text": "South"
                },
                {
                  "label": "C",
                  "text": "East"
                },
                {
                  "label": "D",
                  "text": "West"
                }
              ],
              "correctIndex": 2,
              "explanation": "6 km north and 6 km south cancel vertically (0 km N–S), leaving the person 8 km due East of the starting point.",
              "memoryTip": "Watch the question phrasing: \"from the starting point\" asks where the person IS relative to start (East), not which way they face."
            },
            {
              "id": "apt-set-2-q33",
              "number": 33,
              "topic": "Aptitude Questions (1–40)",
              "question": "A town has 2,400 households. If 15% use solar power, how many households use solar power?",
              "options": [
                {
                  "label": "A",
                  "text": "300"
                },
                {
                  "label": "B",
                  "text": "320"
                },
                {
                  "label": "C",
                  "text": "360"
                },
                {
                  "label": "D",
                  "text": "400"
                }
              ],
              "correctIndex": 2,
              "explanation": "Solar households = 15% of 2,400 = (15/100) × 2,400 = 15 × 24 = 360 households.",
              "memoryTip": "Split 15% into 10% + 5%: 10% of 2,400 = 240, half of that (5%) = 120 ⇒ 240 + 120 = 360."
            },
            {
              "id": "apt-set-2-q34",
              "number": 34,
              "topic": "Aptitude Questions (1–40)",
              "question": "A trader buys 40 pens for ₹600 and sells each pen for ₹18. Find the total profit.",
              "options": [
                {
                  "label": "A",
                  "text": "₹100"
                },
                {
                  "label": "B",
                  "text": "₹120"
                },
                {
                  "label": "C",
                  "text": "₹140"
                },
                {
                  "label": "D",
                  "text": "₹160"
                }
              ],
              "correctIndex": 1,
              "explanation": "Total Cost Price CP = ₹600. Total Selling Price SP = 40 × ₹18 = ₹720. Total Profit = SP − CP = 720 − 600 = ₹120.",
              "memoryTip": "Or use per-unit profit: CP per pen = 600/40 = ₹15, profit/pen = 18 − 15 = ₹3 ⇒ 40 × 3 = ₹120."
            },
            {
              "id": "apt-set-2-q35",
              "number": 35,
              "topic": "Aptitude Questions (1–40)",
              "question": "A principal of ₹2,500 earns ₹375 as simple interest in 3 years. Find the annual rate.",
              "options": [
                {
                  "label": "A",
                  "text": "4%"
                },
                {
                  "label": "B",
                  "text": "5%"
                },
                {
                  "label": "C",
                  "text": "6%"
                },
                {
                  "label": "D",
                  "text": "7%"
                }
              ],
              "correctIndex": 1,
              "explanation": "From SI = (P × R × T)/100, Rate R = (SI × 100)/(P × T) = (375 × 100)/(2,500 × 3) = 37,500 / 7,500 = 5% per annum.",
              "memoryTip": "Find 1-year interest first: 375 / 3 = ₹125/yr, then express as % of ₹2,500 ⇒ (125 / 2,500) × 100 = 5%."
            },
            {
              "id": "apt-set-2-q36",
              "number": 36,
              "topic": "Aptitude Questions (1–40)",
              "question": "A boat's speed in still water is 12 km/h and stream speed is 3 km/h. Find its upstream speed.",
              "options": [
                {
                  "label": "A",
                  "text": "8 km/h"
                },
                {
                  "label": "B",
                  "text": "9 km/h"
                },
                {
                  "label": "C",
                  "text": "15 km/h"
                },
                {
                  "label": "D",
                  "text": "18 km/h"
                }
              ],
              "correctIndex": 1,
              "explanation": "Upstream speed = Speed in still water − Speed of stream = 12 − 3 = 9 km/h.",
              "memoryTip": "Upstream fights the current (u − v); Downstream rides the current (u + v). Watch out for the 15 km/h distractor!"
            },
            {
              "id": "apt-set-2-q37",
              "number": 37,
              "topic": "Aptitude Questions (1–40)",
              "question": "If 9 machines produce 450 units in a day, how many units will 12 similar machines produce?",
              "options": [
                {
                  "label": "A",
                  "text": "500"
                },
                {
                  "label": "B",
                  "text": "550"
                },
                {
                  "label": "C",
                  "text": "600"
                },
                {
                  "label": "D",
                  "text": "650"
                }
              ],
              "correctIndex": 2,
              "explanation": "Output per machine = 450 / 9 = 50 units/day. For 12 similar machines: 12 × 50 = 600 units.",
              "memoryTip": "Direct proportion shortcut: machines scale by 12/9 = 4/3, so output = 450 × 4/3 = 600 units."
            },
            {
              "id": "apt-set-2-q38",
              "number": 38,
              "topic": "Aptitude Questions (1–40)",
              "question": "A number is chosen from 1 to 12. What is the probability that it is a multiple of 4?",
              "options": [
                {
                  "label": "A",
                  "text": "1/6"
                },
                {
                  "label": "B",
                  "text": "1/4"
                },
                {
                  "label": "C",
                  "text": "1/3"
                },
                {
                  "label": "D",
                  "text": "1/2"
                }
              ],
              "correctIndex": 1,
              "explanation": "Multiples of 4 between 1 and 12 are {4, 8, 12} (3 numbers out of 12). Probability = 3/12 = 1/4.",
              "memoryTip": "Count multiples of k in 1..N quickly via floor(N / k) = floor(12 / 4) = 3, then divide by N ⇒ 3/12 = 1/4."
            },
            {
              "id": "apt-set-2-q39",
              "number": 39,
              "topic": "Aptitude Questions (1–40)",
              "question": "Statements: All roses are plants. No plant is made of plastic. Conclusions: I. No rose is made of plastic. II. Some plastic objects are roses.",
              "options": [
                {
                  "label": "A",
                  "text": "Only I follows"
                },
                {
                  "label": "B",
                  "text": "Only II follows"
                },
                {
                  "label": "C",
                  "text": "Both follow"
                },
                {
                  "label": "D",
                  "text": "Neither follows"
                }
              ],
              "correctIndex": 0,
              "explanation": "Since Roses ⊂ Plants and Plants ∩ Plastic = ∅, no rose can be made of plastic (Conclusion I follows). Conclusion II directly contradicts Conclusion I and fails.",
              "memoryTip": "\"All A are B\" + \"No B is C\" ALWAYS yields \"No A is C\" — any positive overlap (\"Some C are A\") is automatically false."
            },
            {
              "id": "apt-set-2-q40",
              "number": 40,
              "topic": "Aptitude Questions (1–40)",
              "question": "If each letter is replaced by the previous letter, how is MANGO coded?",
              "options": [
                {
                  "label": "A",
                  "text": "LZMFN"
                },
                {
                  "label": "B",
                  "text": "LZNGN"
                },
                {
                  "label": "C",
                  "text": "NZOHP"
                },
                {
                  "label": "D",
                  "text": "LZMFQ"
                }
              ],
              "correctIndex": 0,
              "explanation": "Shifting each letter of MANGO backward by −1 (with cyclic wrap A→Z): M→L, A→Z, N→M, G→F, O→N ⇒ LZMFN.",
              "memoryTip": "Remember cyclic wrap-around in alphabet coding: previous letter of A is Z, and next letter of Z is A."
            }
          ]
        },
        {
          "id": "set-2-sec-2",
          "title": "Section B – Data Interpretation (41–45): Line Chart",
          "questions": [
            {
              "id": "apt-set-2-q41",
              "number": 41,
              "topic": "Section B – Data Interpretation (41–45)",
              "question": "Revenue was greatest in which year?",
              "options": [
                {
                  "label": "A",
                  "text": "2021"
                },
                {
                  "label": "B",
                  "text": "2022"
                },
                {
                  "label": "C",
                  "text": "2023"
                },
                {
                  "label": "D",
                  "text": "2024"
                }
              ],
              "correctIndex": 3,
              "explanation": "From the \"Year-wise Revenue\" line chart: 2021 = ₹45, 2022 = ₹54, 2023 = ₹48, 2024 = ₹72 lakh. Revenue peaked in 2024.",
              "image": "/images/aptitude/set-b-line-chart.png",
              "imageCaption": "Year-wise Revenue",
              "memoryTip": "Locate the highest point visually and confirm its printed label (72) directly above the marker."
            },
            {
              "id": "apt-set-2-q42",
              "number": 42,
              "topic": "Section B – Data Interpretation (41–45)",
              "question": "What was the increase in revenue from 2021 to 2022?",
              "options": [
                {
                  "label": "A",
                  "text": "₹7 lakh"
                },
                {
                  "label": "B",
                  "text": "₹8 lakh"
                },
                {
                  "label": "C",
                  "text": "₹9 lakh"
                },
                {
                  "label": "D",
                  "text": "₹10 lakh"
                }
              ],
              "correctIndex": 2,
              "explanation": "From the line chart, 2021 revenue = ₹45 lakh and 2022 revenue = ₹54 lakh. Increase = 54 − 45 = ₹9 lakh.",
              "image": "/images/aptitude/set-b-line-chart.png",
              "imageCaption": "Year-wise Revenue",
              "memoryTip": "Absolute increase = Later − Earlier (₹9 lakh); only divide by 45 if the question explicitly asks for \"% increase\"."
            },
            {
              "id": "apt-set-2-q43",
              "number": 43,
              "topic": "Section B – Data Interpretation (41–45)",
              "question": "What was the average revenue over the four years?",
              "options": [
                {
                  "label": "A",
                  "text": "₹54.5 lakh"
                },
                {
                  "label": "B",
                  "text": "₹54.75 lakh"
                },
                {
                  "label": "C",
                  "text": "₹55 lakh"
                },
                {
                  "label": "D",
                  "text": "₹57 lakh"
                }
              ],
              "correctIndex": 1,
              "explanation": "Sum of all 4 years = 45 + 54 + 48 + 72 = ₹219 lakh. Average = 219 / 4 = ₹54.75 lakh.",
              "image": "/images/aptitude/set-b-line-chart.png",
              "imageCaption": "Year-wise Revenue",
              "memoryTip": "Divide 219 by 4 cleanly as 200/4 (50) + 16/4 (4) + 3/4 (0.75) = 54.75 — never confuse 3/4 with 0.5."
            },
            {
              "id": "apt-set-2-q44",
              "number": 44,
              "topic": "Section B – Data Interpretation (41–45)",
              "question": "What was the percentage rise from 2023 to 2024?",
              "options": [
                {
                  "label": "A",
                  "text": "40%"
                },
                {
                  "label": "B",
                  "text": "45%"
                },
                {
                  "label": "C",
                  "text": "50%"
                },
                {
                  "label": "D",
                  "text": "55%"
                }
              ],
              "correctIndex": 2,
              "explanation": "Revenue rose from ₹48 lakh (2023) to ₹72 lakh (2024), an increase of 24. % rise = (24 / 48) × 100 = 50%.",
              "image": "/images/aptitude/set-b-line-chart.png",
              "imageCaption": "Year-wise Revenue",
              "memoryTip": "Always use the STARTING year (2023 = 48) as the denominator: 24 is exactly half of 48 ⇒ 50%."
            },
            {
              "id": "apt-set-2-q45",
              "number": 45,
              "topic": "Section B – Data Interpretation (41–45)",
              "question": "Which year recorded a fall compared with the previous year?",
              "options": [
                {
                  "label": "A",
                  "text": "2022"
                },
                {
                  "label": "B",
                  "text": "2023"
                },
                {
                  "label": "C",
                  "text": "2024"
                },
                {
                  "label": "D",
                  "text": "None"
                }
              ],
              "correctIndex": 1,
              "explanation": "Comparing consecutive years: 2021→2022 rose (45→54), 2022→2023 fell (54→48), and 2023→2024 rose (48→72). Only 2023 recorded a fall.",
              "image": "/images/aptitude/set-b-line-chart.png",
              "imageCaption": "Year-wise Revenue",
              "memoryTip": "Follow the line left-to-right: a downward slope always signals a drop in the year at the lower right end."
            }
          ],
          "image": "/images/aptitude/set-b-line-chart.png",
          "imageCaption": "Year-wise Revenue"
        },
        {
          "id": "set-2-sec-3",
          "title": "Section C – Data Interpretation (46–50): Bar Chart",
          "questions": [
            {
              "id": "apt-set-2-q46",
              "number": 46,
              "topic": "Section C – Data Interpretation (46–50)",
              "question": "Which team processed the maximum units?",
              "options": [
                {
                  "label": "A",
                  "text": "Team A"
                },
                {
                  "label": "B",
                  "text": "Team B"
                },
                {
                  "label": "C",
                  "text": "Team C"
                },
                {
                  "label": "D",
                  "text": "Team D"
                }
              ],
              "correctIndex": 2,
              "explanation": "From the \"Units Processed by Teams\" bar chart: A = 32, B = 24, C = 40, D = 28, E = 36. Maximum is Team C (40 units).",
              "image": "/images/aptitude/set-b-bar-chart.png",
              "imageCaption": "Units Processed by Teams",
              "memoryTip": "Verify both the tallest bar and the exact team label beneath it on the X-axis (Team C = 40)."
            },
            {
              "id": "apt-set-2-q47",
              "number": 47,
              "topic": "Section C – Data Interpretation (46–50)",
              "question": "How many units were processed by teams B and E together?",
              "options": [
                {
                  "label": "A",
                  "text": "56"
                },
                {
                  "label": "B",
                  "text": "58"
                },
                {
                  "label": "C",
                  "text": "60"
                },
                {
                  "label": "D",
                  "text": "64"
                }
              ],
              "correctIndex": 2,
              "explanation": "From the bar chart, Team B = 24 units and Team E = 36 units. Combined total = 24 + 36 = 60 units.",
              "image": "/images/aptitude/set-b-bar-chart.png",
              "imageCaption": "Units Processed by Teams",
              "memoryTip": "Double-check non-adjacent bars (B = 24, E = 36); their units digits 4 + 6 = 10 make the sum an exact round 60."
            },
            {
              "id": "apt-set-2-q48",
              "number": 48,
              "topic": "Section C – Data Interpretation (46–50)",
              "question": "What is the difference between the highest and lowest team output?",
              "options": [
                {
                  "label": "A",
                  "text": "12"
                },
                {
                  "label": "B",
                  "text": "14"
                },
                {
                  "label": "C",
                  "text": "16"
                },
                {
                  "label": "D",
                  "text": "18"
                }
              ],
              "correctIndex": 2,
              "explanation": "From the bar chart, highest output = Team C (40) and lowest output = Team B (24). Range (difference) = 40 − 24 = 16 units.",
              "image": "/images/aptitude/set-b-bar-chart.png",
              "imageCaption": "Units Processed by Teams",
              "memoryTip": "Difference between highest and lowest is the Range = Max − Min; scan all 5 bars so you don’t miss a lower bar."
            },
            {
              "id": "apt-set-2-q49",
              "number": 49,
              "topic": "Section C – Data Interpretation (46–50)",
              "question": "What is the average output per team?",
              "options": [
                {
                  "label": "A",
                  "text": "30"
                },
                {
                  "label": "B",
                  "text": "31"
                },
                {
                  "label": "C",
                  "text": "32"
                },
                {
                  "label": "D",
                  "text": "34"
                }
              ],
              "correctIndex": 2,
              "explanation": "Total output across 5 teams = 32 + 24 + 40 + 28 + 36 = 160 units. Average = 160 / 5 = 32 units.",
              "image": "/images/aptitude/set-b-bar-chart.png",
              "imageCaption": "Units Processed by Teams",
              "memoryTip": "Notice the sorted values 24, 28, 32, 36, 40 form an arithmetic progression (step +4) — the middle value (32) IS the exact average!"
            },
            {
              "id": "apt-set-2-q50",
              "number": 50,
              "topic": "Section C – Data Interpretation (46–50)",
              "question": "How many more units did Team E process than Team B?",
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
                  "text": "14"
                }
              ],
              "correctIndex": 2,
              "explanation": "From the bar chart, Team E = 36 units and Team B = 24 units. Difference = 36 − 24 = 12 units.",
              "image": "/images/aptitude/set-b-bar-chart.png",
              "imageCaption": "Units Processed by Teams",
              "memoryTip": "\"How many more than\" means plain subtraction (E − B = 12), whereas \"what % more\" would divide by B."
            }
          ],
          "image": "/images/aptitude/set-b-bar-chart.png",
          "imageCaption": "Units Processed by Teams"
        },
        {
          "id": "set-2-sec-4",
          "title": "Section D – Data Interpretation (51–55): Pie Chart",
          "questions": [
            {
              "id": "apt-set-2-q51",
              "number": 51,
              "topic": "Section D – Data Interpretation (51–55)",
              "question": "Which spending category represents one-fourth of the total?",
              "options": [
                {
                  "label": "A",
                  "text": "Rent only"
                },
                {
                  "label": "B",
                  "text": "Food only"
                },
                {
                  "label": "C",
                  "text": "Travel only"
                },
                {
                  "label": "D",
                  "text": "Food and travel"
                }
              ],
              "correctIndex": 3,
              "explanation": "One-fourth equals 25%. On the pie chart, Rent = 30%, Food = 25%, Travel = 25%, Other = 20% — both Food and Travel individually represent 25% (one-fourth), so \"Food and travel\" is the complete answer.",
              "image": "/images/aptitude/set-b-pie-chart.png",
              "imageCaption": "Monthly Spending Distribution",
              "memoryTip": "Always scan ALL slices before choosing an \"only\" option — two equal 25% slices eliminate both \"Food only\" and \"Travel only\"."
            },
            {
              "id": "apt-set-2-q52",
              "number": 52,
              "topic": "Section D – Data Interpretation (51–55)",
              "question": "If total monthly spending is ₹32,000, what is the amount spent on rent?",
              "options": [
                {
                  "label": "A",
                  "text": "₹8,000"
                },
                {
                  "label": "B",
                  "text": "₹9,000"
                },
                {
                  "label": "C",
                  "text": "₹9,600"
                },
                {
                  "label": "D",
                  "text": "₹10,000"
                }
              ],
              "correctIndex": 2,
              "explanation": "From the pie chart, Rent = 30%. Rent amount = 30% of ₹32,000 = 0.30 × 32,000 = ₹9,600.",
              "image": "/images/aptitude/set-b-pie-chart.png",
              "imageCaption": "Monthly Spending Distribution",
              "memoryTip": "Compute 10% (₹3,200) × 3 = ₹9,600 mentally in 2 seconds."
            },
            {
              "id": "apt-set-2-q53",
              "number": 53,
              "topic": "Section D – Data Interpretation (51–55)",
              "question": "What is the combined share of food and travel?",
              "options": [
                {
                  "label": "A",
                  "text": "40%"
                },
                {
                  "label": "B",
                  "text": "45%"
                },
                {
                  "label": "C",
                  "text": "50%"
                },
                {
                  "label": "D",
                  "text": "55%"
                }
              ],
              "correctIndex": 2,
              "explanation": "From the pie chart, Food = 25% and Travel = 25%. Combined share = 25% + 25% = 50%.",
              "image": "/images/aptitude/set-b-pie-chart.png",
              "imageCaption": "Monthly Spending Distribution",
              "memoryTip": "Two quarter-slices (25% + 25%) immediately equal half the pie (50% = 180°)."
            },
            {
              "id": "apt-set-2-q54",
              "number": 54,
              "topic": "Section D – Data Interpretation (51–55)",
              "question": "What central angle represents the other expenses?",
              "options": [
                {
                  "label": "A",
                  "text": "54°"
                },
                {
                  "label": "B",
                  "text": "60°"
                },
                {
                  "label": "C",
                  "text": "72°"
                },
                {
                  "label": "D",
                  "text": "90°"
                }
              ],
              "correctIndex": 2,
              "explanation": "From the pie chart, Other = 20%. Central angle = 20% of 360° = (1/5) × 360° = 72°.",
              "image": "/images/aptitude/set-b-pie-chart.png",
              "imageCaption": "Monthly Spending Distribution",
              "memoryTip": "Use fraction equivalents on 360°: 25% = 90°, 20% = 72°, 10% = 36°, 5% = 18°, 1% = 3.6°."
            },
            {
              "id": "apt-set-2-q55",
              "number": 55,
              "topic": "Section D – Data Interpretation (51–55)",
              "question": "If travel expenses are ₹8,000, what is the total spending?",
              "options": [
                {
                  "label": "A",
                  "text": "₹28,000"
                },
                {
                  "label": "B",
                  "text": "₹30,000"
                },
                {
                  "label": "C",
                  "text": "₹32,000"
                },
                {
                  "label": "D",
                  "text": "₹36,000"
                }
              ],
              "correctIndex": 2,
              "explanation": "From the pie chart, Travel = 25% = 1/4 of total spending. Since 25% = ₹8,000, Total spending = ₹8,000 × 4 = ₹32,000.",
              "image": "/images/aptitude/set-b-pie-chart.png",
              "imageCaption": "Monthly Spending Distribution",
              "memoryTip": "When a 25% (quarter) slice is given, simply multiply by 4 to recover the 100% total."
            }
          ],
          "image": "/images/aptitude/set-b-pie-chart.png",
          "imageCaption": "Monthly Spending Distribution"
        },
        {
          "id": "set-2-sec-5",
          "title": "Section E – Data Interpretation (56–60): Table",
          "questions": [
            {
              "id": "apt-set-2-q56",
              "number": 56,
              "topic": "Section E – Data Interpretation (56–60)",
              "question": "On which day were the most visitors recorded?",
              "options": [
                {
                  "label": "A",
                  "text": "Monday"
                },
                {
                  "label": "B",
                  "text": "Tuesday"
                },
                {
                  "label": "C",
                  "text": "Wednesday"
                },
                {
                  "label": "D",
                  "text": "Thursday"
                }
              ],
              "correctIndex": 3,
              "explanation": "From the table: Monday = 85, Tuesday = 110, Wednesday = 95, Thursday = 130. The highest visitor count was on Thursday (130).",
              "memoryTip": "Compare all entries in the row quickly; Thursday (130) clearly beats Tuesday (110)."
            },
            {
              "id": "apt-set-2-q57",
              "number": 57,
              "topic": "Section E – Data Interpretation (56–60)",
              "question": "How many visitors came on Monday and Wednesday together?",
              "options": [
                {
                  "label": "A",
                  "text": "170"
                },
                {
                  "label": "B",
                  "text": "175"
                },
                {
                  "label": "C",
                  "text": "180"
                },
                {
                  "label": "D",
                  "text": "185"
                }
              ],
              "correctIndex": 2,
              "explanation": "From the table, Monday = 85 and Wednesday = 95 visitors. Together: 85 + 95 = 180 visitors.",
              "memoryTip": "Combine friendly endings first: (80 + 90) + (5 + 5) = 170 + 10 = 180."
            },
            {
              "id": "apt-set-2-q58",
              "number": 58,
              "topic": "Section E – Data Interpretation (56–60)",
              "question": "What was the average daily visitor count?",
              "options": [
                {
                  "label": "A",
                  "text": "100"
                },
                {
                  "label": "B",
                  "text": "105"
                },
                {
                  "label": "C",
                  "text": "110"
                },
                {
                  "label": "D",
                  "text": "115"
                }
              ],
              "correctIndex": 1,
              "explanation": "Total over 4 days = 85 + 110 + 95 + 130 = 420 visitors. Average daily count = 420 / 4 = 105 visitors.",
              "memoryTip": "Pair sums to round hundreds: (85 + 95 = 180) + (110 + 130 = 240) = 420, then divide by 4 ⇒ 105."
            },
            {
              "id": "apt-set-2-q59",
              "number": 59,
              "topic": "Section E – Data Interpretation (56–60)",
              "question": "By how many visitors did Thursday exceed Monday?",
              "options": [
                {
                  "label": "A",
                  "text": "35"
                },
                {
                  "label": "B",
                  "text": "40"
                },
                {
                  "label": "C",
                  "text": "45"
                },
                {
                  "label": "D",
                  "text": "50"
                }
              ],
              "correctIndex": 2,
              "explanation": "From the table, Thursday = 130 and Monday = 85 visitors. Excess = 130 − 85 = 45 visitors.",
              "memoryTip": "Count up from 85 to 100 (+15) and 100 to 130 (+30) ⇒ 15 + 30 = 45 with zero borrowing mistakes."
            },
            {
              "id": "apt-set-2-q60",
              "number": 60,
              "topic": "Section E – Data Interpretation (56–60)",
              "question": "What is the ratio of Tuesday visitors to Thursday visitors?",
              "options": [
                {
                  "label": "A",
                  "text": "11:13"
                },
                {
                  "label": "B",
                  "text": "13:11"
                },
                {
                  "label": "C",
                  "text": "5:6"
                },
                {
                  "label": "D",
                  "text": "6:7"
                }
              ],
              "correctIndex": 0,
              "explanation": "From the table, Tuesday = 110 and Thursday = 130. Dividing both by 10 gives the ratio 110 : 130 = 11 : 13.",
              "memoryTip": "Keep the exact order (\"Tuesday to Thursday\" = 11:13, NOT 13:11) — reversed ratios are classic exam traps."
            }
          ],
          "tableMarkdown": "| Period | Monday | Tuesday | Wednesday | Thursday |\n|---|---:|---:|---:|---:|\n| Orders / Visitors | 85 | 110 | 95 | 130 |"
        }
      ]
    },
    {
      "id": "set-3",
      "title": "End-Sem Practice Paper (Set 3)",
      "subtitle": "Official End-Sem Format: 40 Aptitude + 20 DI MCQs",
      "isOfficialEndSem": true,
      "sections": [
        {
          "id": "set-3-sec-1",
          "title": "Section A – Aptitude Questions (1–40)",
          "questions": [
            {
              "id": "apt-set-3-q1",
              "number": 1,
              "topic": "Aptitude Questions (1–40)",
              "question": "A number is increased by 10% and then decreased by 10%. What is the net change?",
              "options": [
                {
                  "label": "A",
                  "text": "No change"
                },
                {
                  "label": "B",
                  "text": "1% decrease"
                },
                {
                  "label": "C",
                  "text": "1% increase"
                },
                {
                  "label": "D",
                  "text": "2% decrease"
                }
              ],
              "correctIndex": 1,
              "explanation": "Using successive % change x + y + xy/100 with x = +10 and y = −10: 10 − 10 + (10 × −10)/100 = −1%, i.e., a 1% decrease.",
              "memoryTip": "Equal +r% then −r% ALWAYS loses (r²/100)%: for 10%, 10²/100 = 1% decrease."
            },
            {
              "id": "apt-set-3-q2",
              "number": 2,
              "topic": "Aptitude Questions (1–40)",
              "question": "The ratio of boys to girls in a class is 5:3. If there are 64 students, how many girls are there?",
              "options": [
                {
                  "label": "A",
                  "text": "20"
                },
                {
                  "label": "B",
                  "text": "24"
                },
                {
                  "label": "C",
                  "text": "32"
                },
                {
                  "label": "D",
                  "text": "40"
                }
              ],
              "correctIndex": 1,
              "explanation": "Total ratio parts = 5 + 3 = 8, so 1 part = 64 / 8 = 8 students. Girls = 3 parts = 3 × 8 = 24.",
              "memoryTip": "Check which group is asked (\"girls\" = 3 parts = 24, not \"boys\" = 5 parts = 40, which is also an option!)."
            },
            {
              "id": "apt-set-3-q3",
              "number": 3,
              "topic": "Aptitude Questions (1–40)",
              "question": "A shopkeeper buys 12 pens for ₹180. What is the cost of 10 pens at the same rate?",
              "options": [
                {
                  "label": "A",
                  "text": "₹120"
                },
                {
                  "label": "B",
                  "text": "₹135"
                },
                {
                  "label": "C",
                  "text": "₹150"
                },
                {
                  "label": "D",
                  "text": "₹160"
                }
              ],
              "correctIndex": 2,
              "explanation": "Price of 1 pen = ₹180 / 12 = ₹15. Therefore, 10 pens cost 10 × ₹15 = ₹150.",
              "memoryTip": "Find the single-unit rate (180 ÷ 12 = 15) first, then multiply by the target count (×10 = ₹150)."
            },
            {
              "id": "apt-set-3-q4",
              "number": 4,
              "topic": "Aptitude Questions (1–40)",
              "question": "The average of five numbers is 16. If one number, 20, is removed, what is the average of the remaining four numbers?",
              "options": [
                {
                  "label": "A",
                  "text": "14"
                },
                {
                  "label": "B",
                  "text": "15"
                },
                {
                  "label": "C",
                  "text": "16"
                },
                {
                  "label": "D",
                  "text": "18"
                }
              ],
              "correctIndex": 1,
              "explanation": "Sum of 5 numbers = 5 × 16 = 80. After removing 20, remaining sum = 80 − 20 = 60; new average = 60 / 4 = 15.",
              "memoryTip": "Deviation shortcut: removed value 20 is +4 above average 16, so each of the 4 remaining numbers drops by 4/4 = 1 ⇒ 15."
            },
            {
              "id": "apt-set-3-q5",
              "number": 5,
              "topic": "Aptitude Questions (1–40)",
              "question": "A sum of ₹1,500 is invested at 8% simple interest per annum for 2 years. What is the total amount?",
              "options": [
                {
                  "label": "A",
                  "text": "₹1,620"
                },
                {
                  "label": "B",
                  "text": "₹1,700"
                },
                {
                  "label": "C",
                  "text": "₹1,740"
                },
                {
                  "label": "D",
                  "text": "₹1,800"
                }
              ],
              "correctIndex": 2,
              "explanation": "Simple Interest SI = (1,500 × 8 × 2)/100 = ₹240. Total Amount = Principal + SI = 1,500 + 240 = ₹1,740.",
              "memoryTip": "Read carefully whether \"interest\" (₹240) or \"total amount\" (P + SI = ₹1,740) is asked; total = P × (1 + RT/100) = 1.16 × 1,500."
            },
            {
              "id": "apt-set-3-q6",
              "number": 6,
              "topic": "Aptitude Questions (1–40)",
              "question": "A can complete a job in 12 days and B can complete it in 18 days. How long will they take working together?",
              "options": [
                {
                  "label": "A",
                  "text": "6 days"
                },
                {
                  "label": "B",
                  "text": "7.2 days"
                },
                {
                  "label": "C",
                  "text": "8 days"
                },
                {
                  "label": "D",
                  "text": "9 days"
                }
              ],
              "correctIndex": 1,
              "explanation": "Combined 1-day work = 1/12 + 1/18 = (3 + 2)/36 = 5/36. Time taken together = 36 / 5 = 7.2 days.",
              "memoryTip": "Two-worker shortcut: Time = ab/(a + b) = (12 × 18)/(12 + 18) = 216/30 = 7.2 days."
            },
            {
              "id": "apt-set-3-q7",
              "number": 7,
              "topic": "Aptitude Questions (1–40)",
              "question": "A 150 m train crosses a pole in 10 seconds. What is its speed in km/h?",
              "options": [
                {
                  "label": "A",
                  "text": "45 km/h"
                },
                {
                  "label": "B",
                  "text": "50 km/h"
                },
                {
                  "label": "C",
                  "text": "54 km/h"
                },
                {
                  "label": "D",
                  "text": "60 km/h"
                }
              ],
              "correctIndex": 2,
              "explanation": "Speed = 150 m / 10 s = 15 m/s. Converting to km/h: 15 × (18/5) = 54 km/h.",
              "memoryTip": "Memorize the benchmark 15 m/s = 54 km/h (and 5 m/s = 18 km/h) — it appears repeatedly in train problems."
            },
            {
              "id": "apt-set-3-q8",
              "number": 8,
              "topic": "Aptitude Questions (1–40)",
              "question": "A person covers two-thirds of a journey by bus and the remaining 30 km by train. What is the total journey?",
              "options": [
                {
                  "label": "A",
                  "text": "60 km"
                },
                {
                  "label": "B",
                  "text": "75 km"
                },
                {
                  "label": "C",
                  "text": "90 km"
                },
                {
                  "label": "D",
                  "text": "120 km"
                }
              ],
              "correctIndex": 2,
              "explanation": "After covering 2/3 by bus, the remaining fraction is 1 − 2/3 = 1/3, which equals 30 km. Total journey = 30 × 3 = 90 km.",
              "memoryTip": "Translate \"two-thirds covered ⇒ one-third left\": if 1/3 = 30 km, simply multiply by 3 ⇒ 90 km."
            },
            {
              "id": "apt-set-3-q9",
              "number": 9,
              "topic": "Aptitude Questions (1–40)",
              "question": "A box contains 4 red and 6 blue balls. One ball is selected randomly. What is the probability of selecting a red ball?",
              "options": [
                {
                  "label": "A",
                  "text": "1/5"
                },
                {
                  "label": "B",
                  "text": "2/5"
                },
                {
                  "label": "C",
                  "text": "3/5"
                },
                {
                  "label": "D",
                  "text": "4/5"
                }
              ],
              "correctIndex": 1,
              "explanation": "Total balls = 4 red + 6 blue = 10. Probability of selecting a red ball = 4/10 = 2/5.",
              "memoryTip": "Probability = Favourable / Total (never Favourable / Unfavourable, which would be odds 4:6)."
            },
            {
              "id": "apt-set-3-q10",
              "number": 10,
              "topic": "Aptitude Questions (1–40)",
              "question": "Two dice are rolled together. What is the probability of getting a sum of 8?",
              "options": [
                {
                  "label": "A",
                  "text": "1/6"
                },
                {
                  "label": "B",
                  "text": "5/36"
                },
                {
                  "label": "C",
                  "text": "1/9"
                },
                {
                  "label": "D",
                  "text": "1/12"
                }
              ],
              "correctIndex": 1,
              "explanation": "Two dice have 6 × 6 = 36 total outcomes. Pairs summing to 8 are (2,6), (3,5), (4,4), (5,3), (6,2) = 5 pairs ⇒ P = 5/36.",
              "memoryTip": "Two-dice sum shortcut: ways(S) = 6 − |S − 7|, so for S = 8 ⇒ 6 − |8 − 7| = 5 ways ⇒ 5/36."
            },
            {
              "id": "apt-set-3-q11",
              "number": 11,
              "topic": "Aptitude Questions (1–40)",
              "question": "Statements: All doctors are graduates. All graduates are educated. Conclusions: I. All doctors are educated. II. All educated people are doctors.",
              "options": [
                {
                  "label": "A",
                  "text": "Only conclusion I follows"
                },
                {
                  "label": "B",
                  "text": "Only conclusion II follows"
                },
                {
                  "label": "C",
                  "text": "Both conclusions follow"
                },
                {
                  "label": "D",
                  "text": "Neither conclusion follows"
                }
              ],
              "correctIndex": 0,
              "explanation": "By transitivity, Doctors ⊂ Graduates ⊂ Educated ⇒ all doctors are educated (Conclusion I follows). Conclusion II (\"All educated people are doctors\") is the invalid converse and does not follow.",
              "memoryTip": "Chain rule: \"All A are B\" + \"All B are C\" ⇒ \"All A are C\" (valid), never \"All C are A\" (converse fallacy)."
            },
            {
              "id": "apt-set-3-q12",
              "number": 12,
              "topic": "Aptitude Questions (1–40)",
              "question": "Statement: The library will remain closed on Sunday. Conclusion: Students cannot borrow books from the library on Sunday.",
              "options": [
                {
                  "label": "A",
                  "text": "Conclusion follows"
                },
                {
                  "label": "B",
                  "text": "Conclusion does not follow"
                },
                {
                  "label": "C",
                  "text": "Both possibilities follow"
                },
                {
                  "label": "D",
                  "text": "None of these"
                }
              ],
              "correctIndex": 0,
              "explanation": "If the library is completely closed on Sunday, no lending service operates that day, so students cannot borrow books on Sunday — the conclusion directly follows.",
              "memoryTip": "Accept the given statement as 100% true and check whether the conclusion is an unavoidable consequence of it."
            },
            {
              "id": "apt-set-3-q13",
              "number": 13,
              "topic": "Aptitude Questions (1–40)",
              "question": "Statements: Some athletes are students. All students are disciplined. Conclusions: I. Some athletes are disciplined. II. All athletes are disciplined.",
              "options": [
                {
                  "label": "A",
                  "text": "Only conclusion I follows"
                },
                {
                  "label": "B",
                  "text": "Only conclusion II follows"
                },
                {
                  "label": "C",
                  "text": "Both conclusions follow"
                },
                {
                  "label": "D",
                  "text": "Neither conclusion follows"
                }
              ],
              "correctIndex": 0,
              "explanation": "The athletes who are students must be disciplined (since all students are disciplined), so Conclusion I (\"Some athletes are disciplined\") follows. Conclusion II (\"All athletes are disciplined\") fails because non-student athletes may not be disciplined.",
              "memoryTip": "\"Some A are B\" + \"All B are C\" guarantees ONLY \"Some A are C\" — never \"All A are C\"."
            },
            {
              "id": "apt-set-3-q14",
              "number": 14,
              "topic": "Aptitude Questions (1–40)",
              "question": "Five friends A, B, C, D and E are sitting in a row facing north. A sits at the extreme left. C sits immediately to the right of A. E sits at the extreme right. B sits immediately to the left of D. Who sits in the middle?",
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
                  "text": "D"
                }
              ],
              "correctIndex": 1,
              "explanation": "Placing positions 1–5 left to right (facing north): Pos 1 = A (extreme left), Pos 2 = C (right of A), Pos 5 = E (extreme right). The remaining two spots (3, 4) with B immediately left of D must be Pos 3 = B, Pos 4 = D. Order: A–C–B–D–E ⇒ middle (Pos 3) is B.",
              "memoryTip": "Draw 5 numbered slots [1][2][3][4][5] and lock fixed extremes first (A at 1, E at 5) before fitting adjacent pairs like (B, D)."
            },
            {
              "id": "apt-set-3-q15",
              "number": 15,
              "topic": "Aptitude Questions (1–40)",
              "question": "In a certain code, each letter is replaced by the next letter in the alphabet. How will TRAIN be coded?",
              "options": [
                {
                  "label": "A",
                  "text": "USBJO"
                },
                {
                  "label": "B",
                  "text": "UQBJO"
                },
                {
                  "label": "C",
                  "text": "TSBJO"
                },
                {
                  "label": "D",
                  "text": "VTCJO"
                }
              ],
              "correctIndex": 0,
              "explanation": "Shifting every letter of TRAIN forward by +1 gives: T→U, R→S, A→B, I→J, N→O ⇒ USBJO.",
              "memoryTip": "Check the second letter (R→S) and first letter (T→U) to distinguish USBJO from UQBJO and TSBJO immediately."
            },
            {
              "id": "apt-set-3-q16",
              "number": 16,
              "topic": "Aptitude Questions (1–40)",
              "question": "In a certain code, each letter is replaced by the previous letter in the alphabet. How will HOUSE be coded?",
              "options": [
                {
                  "label": "A",
                  "text": "GNTRD"
                },
                {
                  "label": "B",
                  "text": "GNUSD"
                },
                {
                  "label": "C",
                  "text": "IPVTF"
                },
                {
                  "label": "D",
                  "text": "GNTSD"
                }
              ],
              "correctIndex": 0,
              "explanation": "Shifting every letter of HOUSE backward by −1 gives: H→G, O→N, U→T, S→R, E→D ⇒ GNTRD.",
              "memoryTip": "Double-check whether the prompt says \"next\" (+1, IPVTF) or \"previous\" (−1, GNTRD) — the opposite shift is always a trap option!"
            },
            {
              "id": "apt-set-3-q17",
              "number": 17,
              "topic": "Aptitude Questions (1–40)",
              "question": "Rita is facing west. She turns 90° clockwise and then 180° anticlockwise. Which direction is she facing now?",
              "options": [
                {
                  "label": "A",
                  "text": "North"
                },
                {
                  "label": "B",
                  "text": "South"
                },
                {
                  "label": "C",
                  "text": "East"
                },
                {
                  "label": "D",
                  "text": "West"
                }
              ],
              "correctIndex": 1,
              "explanation": "Starting at West, turning 90° clockwise leads to North, and turning 180° anticlockwise from North reverses direction to South.",
              "memoryTip": "Net angle = +90° CW − 180° ACW = 90° ACW; one quarter-turn anticlockwise from West lands directly on South."
            },
            {
              "id": "apt-set-3-q18",
              "number": 18,
              "topic": "Aptitude Questions (1–40)",
              "question": "A person walks 8 m north, then 6 m west and finally 8 m south. How far is the person from the starting point?",
              "options": [
                {
                  "label": "A",
                  "text": "6 m"
                },
                {
                  "label": "B",
                  "text": "8 m"
                },
                {
                  "label": "C",
                  "text": "12 m"
                },
                {
                  "label": "D",
                  "text": "16 m"
                }
              ],
              "correctIndex": 0,
              "explanation": "Walking 8 m north and 8 m south cancels vertical displacement (8 − 8 = 0 m), leaving a net displacement of 6 m west from the starting point.",
              "memoryTip": "Equal north and south legs always cancel — shortest distance equals the remaining east/west leg (6 m)."
            },
            {
              "id": "apt-set-3-q19",
              "number": 19,
              "topic": "Aptitude Questions (1–40)",
              "question": "Karan is the brother of Meera. Meera is the mother of Dev. How is Karan related to Dev?",
              "options": [
                {
                  "label": "A",
                  "text": "Father"
                },
                {
                  "label": "B",
                  "text": "Uncle"
                },
                {
                  "label": "C",
                  "text": "Brother"
                },
                {
                  "label": "D",
                  "text": "Grandfather"
                }
              ],
              "correctIndex": 1,
              "explanation": "Meera is Dev’s mother and Karan is Meera’s brother. A mother’s brother is a maternal uncle, so Karan is Dev’s Uncle.",
              "memoryTip": "Sketch a 2-level tree (↑ parent, ↔ sibling): Karan ↔ Meera ↓ Dev makes \"mother’s brother = Uncle\" instant."
            },
            {
              "id": "apt-set-3-q20",
              "number": 20,
              "topic": "Aptitude Questions (1–40)",
              "question": "Pointing to a man, Nisha says, “His sister is the only daughter of my mother.” How is the man related to Nisha?",
              "options": [
                {
                  "label": "A",
                  "text": "Brother"
                },
                {
                  "label": "B",
                  "text": "Father"
                },
                {
                  "label": "C",
                  "text": "Son"
                },
                {
                  "label": "D",
                  "text": "Uncle"
                }
              ],
              "correctIndex": 0,
              "explanation": "Spoken by Nisha, \"the only daughter of my mother\" refers to Nisha herself. Since the man’s sister is Nisha, the man is Nisha’s Brother.",
              "memoryTip": "In \"pointing to\" puzzles, decode backwards from \"my\": \"only daughter of my mother\" = speaker herself (if female)."
            },
            {
              "id": "apt-set-3-q21",
              "number": 21,
              "topic": "Aptitude Questions (1–40)",
              "question": "A sum of money is divided among three people in the ratio 2:3:5. If the largest share is ₹450, what is the total amount?",
              "options": [
                {
                  "label": "A",
                  "text": "₹800"
                },
                {
                  "label": "B",
                  "text": "₹850"
                },
                {
                  "label": "C",
                  "text": "₹900"
                },
                {
                  "label": "D",
                  "text": "₹950"
                }
              ],
              "correctIndex": 2,
              "explanation": "In ratio 2:3:5, the largest share is 5 parts = ₹450 ⇒ 1 part = 450 / 5 = ₹90. Total = (2 + 3 + 5) = 10 parts = 10 × ₹90 = ₹900.",
              "memoryTip": "Total parts (10) is double the largest share (5), so Total = 2 × ₹450 = ₹900 in one mental step."
            },
            {
              "id": "apt-set-3-q22",
              "number": 22,
              "topic": "Aptitude Questions (1–40)",
              "question": "An item costing ₹1,500 is sold at a loss of 12%. Find its selling price.",
              "options": [
                {
                  "label": "A",
                  "text": "₹1,280"
                },
                {
                  "label": "B",
                  "text": "₹1,300"
                },
                {
                  "label": "C",
                  "text": "₹1,320"
                },
                {
                  "label": "D",
                  "text": "₹1,350"
                }
              ],
              "correctIndex": 2,
              "explanation": "Loss = 12% of ₹1,500 = ₹180. Selling Price SP = CP × (1 − 0.12) = 1,500 × 0.88 = ₹1,320.",
              "memoryTip": "Compute 10% (150) + 2% (30) = 180 and subtract from CP (1,500 − 180 = ₹1,320) to avoid long decimal multiplication."
            },
            {
              "id": "apt-set-3-q23",
              "number": 23,
              "topic": "Aptitude Questions (1–40)",
              "question": "The length and breadth of a rectangle are 15 cm and 8 cm. Find its diagonal.",
              "options": [
                {
                  "label": "A",
                  "text": "16 cm"
                },
                {
                  "label": "B",
                  "text": "17 cm"
                },
                {
                  "label": "C",
                  "text": "18 cm"
                },
                {
                  "label": "D",
                  "text": "19 cm"
                }
              ],
              "correctIndex": 1,
              "explanation": "By Pythagoras’ theorem, Diagonal = √(l² + b²) = √(15² + 8²) = √(225 + 64) = √289 = 17 cm.",
              "memoryTip": "Spot the standard (8, 15, 17) Pythagorean triple immediately — diagonal = 17 cm with zero calculation."
            },
            {
              "id": "apt-set-3-q24",
              "number": 24,
              "topic": "Aptitude Questions (1–40)",
              "question": "A can finish a task in 20 days. After working alone for 5 days, what fraction of the task remains?",
              "options": [
                {
                  "label": "A",
                  "text": "1/4"
                },
                {
                  "label": "B",
                  "text": "1/2"
                },
                {
                  "label": "C",
                  "text": "3/4"
                },
                {
                  "label": "D",
                  "text": "4/5"
                }
              ],
              "correctIndex": 2,
              "explanation": "In 5 days, A completes 5/20 = 1/4 of the task. Remaining fraction = 1 − 1/4 = 3/4.",
              "memoryTip": "Read carefully whether the question asks for work DONE (t/T = 1/4) or work REMAINING (1 − t/T = 3/4)."
            },
            {
              "id": "apt-set-3-q25",
              "number": 25,
              "topic": "Aptitude Questions (1–40)",
              "question": "A bus travels 210 km at 70 km/h. How long does it take?",
              "options": [
                {
                  "label": "A",
                  "text": "2 hours"
                },
                {
                  "label": "B",
                  "text": "2.5 hours"
                },
                {
                  "label": "C",
                  "text": "3 hours"
                },
                {
                  "label": "D",
                  "text": "3.5 hours"
                }
              ],
              "correctIndex": 2,
              "explanation": "Time = Distance / Speed = 210 km / 70 km/h = 3 hours.",
              "memoryTip": "Use the DST triangle (D = S × T): check that units match (km and km/h → hours), then divide 210 ÷ 70 = 3."
            },
            {
              "id": "apt-set-3-q26",
              "number": 26,
              "topic": "Aptitude Questions (1–40)",
              "question": "A person travels equal distances at 30 km/h and 60 km/h. What is the average speed for the whole journey?",
              "options": [
                {
                  "label": "A",
                  "text": "35 km/h"
                },
                {
                  "label": "B",
                  "text": "40 km/h"
                },
                {
                  "label": "C",
                  "text": "45 km/h"
                },
                {
                  "label": "D",
                  "text": "50 km/h"
                }
              ],
              "correctIndex": 1,
              "explanation": "For two equal distances at speeds a = 30 and b = 60 km/h, Average Speed = 2ab/(a + b) = (2 × 30 × 60)/(30 + 60) = 3,600 / 90 = 40 km/h.",
              "memoryTip": "NEVER take the arithmetic mean (45 km/h) for equal distances! Always use the harmonic mean 2ab/(a + b), which is always smaller."
            },
            {
              "id": "apt-set-3-q27",
              "number": 27,
              "topic": "Aptitude Questions (1–40)",
              "question": "The average of five consecutive even numbers is 26. What is the largest number?",
              "options": [
                {
                  "label": "A",
                  "text": "28"
                },
                {
                  "label": "B",
                  "text": "30"
                },
                {
                  "label": "C",
                  "text": "32"
                },
                {
                  "label": "D",
                  "text": "34"
                }
              ],
              "correctIndex": 1,
              "explanation": "For 5 consecutive even numbers, the average (26) is the middle (3rd) number. The five numbers are 22, 24, 26, 28, 30 ⇒ largest = 30.",
              "memoryTip": "For n consecutive even/odd integers, Average = Median, and Largest = Average + (n − 1) ⇒ 26 + 4 = 30."
            },
            {
              "id": "apt-set-3-q28",
              "number": 28,
              "topic": "Aptitude Questions (1–40)",
              "question": "A box has 7 orange and 5 purple balls. What is the probability of selecting a purple ball?",
              "options": [
                {
                  "label": "A",
                  "text": "5/12"
                },
                {
                  "label": "B",
                  "text": "7/12"
                },
                {
                  "label": "C",
                  "text": "1/3"
                },
                {
                  "label": "D",
                  "text": "1/2"
                }
              ],
              "correctIndex": 0,
              "explanation": "Total balls = 7 orange + 5 purple = 12. Probability of selecting a purple ball = 5/12.",
              "memoryTip": "Always sum ALL categories for the denominator first (7 + 5 = 12), not just the other colour."
            },
            {
              "id": "apt-set-3-q29",
              "number": 29,
              "topic": "Aptitude Questions (1–40)",
              "question": "Statements: All athletes exercise daily. Some students are athletes. Conclusions: I. Some students exercise daily. II. All students exercise daily.",
              "options": [
                {
                  "label": "A",
                  "text": "Only I follows"
                },
                {
                  "label": "B",
                  "text": "Only II follows"
                },
                {
                  "label": "C",
                  "text": "Both follow"
                },
                {
                  "label": "D",
                  "text": "Neither follows"
                }
              ],
              "correctIndex": 0,
              "explanation": "Students who are athletes must exercise daily (since all athletes do), so Conclusion I (\"Some students exercise daily\") follows. Conclusion II (\"All students exercise daily\") fails because non-athlete students are not covered.",
              "memoryTip": "\"Some A are B\" + \"All B are C\" ALWAYS implies \"Some A are C\" — never \"All A are C\"."
            },
            {
              "id": "apt-set-3-q30",
              "number": 30,
              "topic": "Aptitude Questions (1–40)",
              "question": "In a code, RAIN is written as SBJO. How is WIND written?",
              "options": [
                {
                  "label": "A",
                  "text": "XJOE"
                },
                {
                  "label": "B",
                  "text": "XJOF"
                },
                {
                  "label": "C",
                  "text": "VJME"
                },
                {
                  "label": "D",
                  "text": "XHOF"
                }
              ],
              "correctIndex": 0,
              "explanation": "Compare RAIN → SBJO: every letter shifts +1 (R→S, A→B, I→J, N→O). Applying +1 to WIND gives W→X, I→J, N→O, D→E ⇒ XJOE.",
              "memoryTip": "Verify the shift on the first and last letters (R→S, N→O ⇒ +1), then encode W→X and D→E to lock onto XJOE fast."
            },
            {
              "id": "apt-set-3-q31",
              "number": 31,
              "topic": "Aptitude Questions (1–40)",
              "question": "M is the sister of N. N is the son of T. How is M related to T?",
              "options": [
                {
                  "label": "A",
                  "text": "Daughter"
                },
                {
                  "label": "B",
                  "text": "Mother"
                },
                {
                  "label": "C",
                  "text": "Aunt"
                },
                {
                  "label": "D",
                  "text": "Cousin"
                }
              ],
              "correctIndex": 0,
              "explanation": "N is T’s son and M is N’s sister (female sibling), so M is also T’s child — specifically, T’s Daughter.",
              "memoryTip": "Gender of T does not matter here: regardless of whether T is father or mother, the sister of T’s son is T’s Daughter."
            },
            {
              "id": "apt-set-3-q32",
              "number": 32,
              "topic": "Aptitude Questions (1–40)",
              "question": "A person moves 6 km north, 8 km east and 6 km south. In which direction is the person from the starting point?",
              "options": [
                {
                  "label": "A",
                  "text": "North"
                },
                {
                  "label": "B",
                  "text": "South"
                },
                {
                  "label": "C",
                  "text": "East"
                },
                {
                  "label": "D",
                  "text": "West"
                }
              ],
              "correctIndex": 2,
              "explanation": "6 km north and 6 km south cancel vertically (0 km N–S), leaving the person 8 km due East of the starting point.",
              "memoryTip": "Watch the question phrasing: \"from the starting point\" asks where the person IS relative to start (East), not which way they face."
            },
            {
              "id": "apt-set-3-q33",
              "number": 33,
              "topic": "Aptitude Questions (1–40)",
              "question": "A town has 2,400 households. If 15% use solar power, how many households use solar power?",
              "options": [
                {
                  "label": "A",
                  "text": "300"
                },
                {
                  "label": "B",
                  "text": "320"
                },
                {
                  "label": "C",
                  "text": "360"
                },
                {
                  "label": "D",
                  "text": "400"
                }
              ],
              "correctIndex": 2,
              "explanation": "Solar households = 15% of 2,400 = (15/100) × 2,400 = 15 × 24 = 360 households.",
              "memoryTip": "Split 15% into 10% + 5%: 10% of 2,400 = 240, half of that (5%) = 120 ⇒ 240 + 120 = 360."
            },
            {
              "id": "apt-set-3-q34",
              "number": 34,
              "topic": "Aptitude Questions (1–40)",
              "question": "A trader buys 40 pens for ₹600 and sells each pen for ₹18. Find the total profit.",
              "options": [
                {
                  "label": "A",
                  "text": "₹100"
                },
                {
                  "label": "B",
                  "text": "₹120"
                },
                {
                  "label": "C",
                  "text": "₹140"
                },
                {
                  "label": "D",
                  "text": "₹160"
                }
              ],
              "correctIndex": 1,
              "explanation": "Total Cost Price CP = ₹600. Total Selling Price SP = 40 × ₹18 = ₹720. Total Profit = SP − CP = 720 − 600 = ₹120.",
              "memoryTip": "Or use per-unit profit: CP per pen = 600/40 = ₹15, profit/pen = 18 − 15 = ₹3 ⇒ 40 × 3 = ₹120."
            },
            {
              "id": "apt-set-3-q35",
              "number": 35,
              "topic": "Aptitude Questions (1–40)",
              "question": "A principal of ₹2,500 earns ₹375 as simple interest in 3 years. Find the annual rate.",
              "options": [
                {
                  "label": "A",
                  "text": "4%"
                },
                {
                  "label": "B",
                  "text": "5%"
                },
                {
                  "label": "C",
                  "text": "6%"
                },
                {
                  "label": "D",
                  "text": "7%"
                }
              ],
              "correctIndex": 1,
              "explanation": "From SI = (P × R × T)/100, Rate R = (SI × 100)/(P × T) = (375 × 100)/(2,500 × 3) = 37,500 / 7,500 = 5% per annum.",
              "memoryTip": "Find 1-year interest first: 375 / 3 = ₹125/yr, then express as % of ₹2,500 ⇒ (125 / 2,500) × 100 = 5%."
            },
            {
              "id": "apt-set-3-q36",
              "number": 36,
              "topic": "Aptitude Questions (1–40)",
              "question": "A boat's speed in still water is 12 km/h and stream speed is 3 km/h. Find its upstream speed.",
              "options": [
                {
                  "label": "A",
                  "text": "8 km/h"
                },
                {
                  "label": "B",
                  "text": "9 km/h"
                },
                {
                  "label": "C",
                  "text": "15 km/h"
                },
                {
                  "label": "D",
                  "text": "18 km/h"
                }
              ],
              "correctIndex": 1,
              "explanation": "Upstream speed = Speed in still water − Speed of stream = 12 − 3 = 9 km/h.",
              "memoryTip": "Upstream fights the current (u − v); Downstream rides the current (u + v). Watch out for the 15 km/h distractor!"
            },
            {
              "id": "apt-set-3-q37",
              "number": 37,
              "topic": "Aptitude Questions (1–40)",
              "question": "If 9 machines produce 450 units in a day, how many units will 12 similar machines produce?",
              "options": [
                {
                  "label": "A",
                  "text": "500"
                },
                {
                  "label": "B",
                  "text": "550"
                },
                {
                  "label": "C",
                  "text": "600"
                },
                {
                  "label": "D",
                  "text": "650"
                }
              ],
              "correctIndex": 2,
              "explanation": "Output per machine = 450 / 9 = 50 units/day. For 12 similar machines: 12 × 50 = 600 units.",
              "memoryTip": "Direct proportion shortcut: machines scale by 12/9 = 4/3, so output = 450 × 4/3 = 600 units."
            },
            {
              "id": "apt-set-3-q38",
              "number": 38,
              "topic": "Aptitude Questions (1–40)",
              "question": "A number is chosen from 1 to 12. What is the probability that it is a multiple of 4?",
              "options": [
                {
                  "label": "A",
                  "text": "1/6"
                },
                {
                  "label": "B",
                  "text": "1/4"
                },
                {
                  "label": "C",
                  "text": "1/3"
                },
                {
                  "label": "D",
                  "text": "1/2"
                }
              ],
              "correctIndex": 1,
              "explanation": "Multiples of 4 between 1 and 12 are {4, 8, 12} (3 numbers out of 12). Probability = 3/12 = 1/4.",
              "memoryTip": "Count multiples of k in 1..N quickly via floor(N / k) = floor(12 / 4) = 3, then divide by N ⇒ 3/12 = 1/4."
            },
            {
              "id": "apt-set-3-q39",
              "number": 39,
              "topic": "Aptitude Questions (1–40)",
              "question": "Statements: All roses are plants. No plant is made of plastic. Conclusions: I. No rose is made of plastic. II. Some plastic objects are roses.",
              "options": [
                {
                  "label": "A",
                  "text": "Only I follows"
                },
                {
                  "label": "B",
                  "text": "Only II follows"
                },
                {
                  "label": "C",
                  "text": "Both follow"
                },
                {
                  "label": "D",
                  "text": "Neither follows"
                }
              ],
              "correctIndex": 0,
              "explanation": "Since Roses ⊂ Plants and Plants ∩ Plastic = ∅, no rose can be made of plastic (Conclusion I follows). Conclusion II directly contradicts Conclusion I and fails.",
              "memoryTip": "\"All A are B\" + \"No B is C\" ALWAYS yields \"No A is C\" — any positive overlap (\"Some C are A\") is automatically false."
            },
            {
              "id": "apt-set-3-q40",
              "number": 40,
              "topic": "Aptitude Questions (1–40)",
              "question": "If each letter is replaced by the previous letter, how is MANGO coded?",
              "options": [
                {
                  "label": "A",
                  "text": "LZMFN"
                },
                {
                  "label": "B",
                  "text": "LZNGN"
                },
                {
                  "label": "C",
                  "text": "NZOHP"
                },
                {
                  "label": "D",
                  "text": "LZMFQ"
                }
              ],
              "correctIndex": 0,
              "explanation": "Shifting each letter of MANGO backward by −1 (with cyclic wrap A→Z): M→L, A→Z, N→M, G→F, O→N ⇒ LZMFN.",
              "memoryTip": "Remember cyclic wrap-around in alphabet coding: previous letter of A is Z, and next letter of Z is A."
            }
          ]
        },
        {
          "id": "set-3-sec-2",
          "title": "Section B – Data Interpretation (41–45): Line Chart",
          "questions": [
            {
              "id": "apt-set-3-q41",
              "number": 41,
              "topic": "Section B – Data Interpretation (41–45)",
              "question": "What was the increase in production from 2021 to 2022?",
              "options": [
                {
                  "label": "A",
                  "text": "10 thousand units"
                },
                {
                  "label": "B",
                  "text": "15 thousand units"
                },
                {
                  "label": "C",
                  "text": "20 thousand units"
                },
                {
                  "label": "D",
                  "text": "25 thousand units"
                }
              ],
              "correctIndex": 1,
              "explanation": "From the \"Annual Production of a Factory\" line chart: 2021 = 40 and 2022 = 55 thousand units. Increase = 55 − 40 = 15 thousand units.",
              "image": "/images/aptitude/setc-line-chart.png",
              "imageCaption": "Annual Production of a Factory",
              "memoryTip": "Read exact printed markers (40 and 55) rather than estimating from gridlines, and keep the Y-axis scale (\"thousand units\")."
            },
            {
              "id": "apt-set-3-q42",
              "number": 42,
              "topic": "Section B – Data Interpretation (41–45)",
              "question": "What was the combined production in 2022 and 2023?",
              "options": [
                {
                  "label": "A",
                  "text": "95 thousand units"
                },
                {
                  "label": "B",
                  "text": "100 thousand units"
                },
                {
                  "label": "C",
                  "text": "105 thousand units"
                },
                {
                  "label": "D",
                  "text": "110 thousand units"
                }
              ],
              "correctIndex": 2,
              "explanation": "From the line chart, 2022 = 55 thousand units and 2023 = 50 thousand units. Combined production = 55 + 50 = 105 thousand units.",
              "image": "/images/aptitude/setc-line-chart.png",
              "imageCaption": "Annual Production of a Factory",
              "memoryTip": "Verify the exact two years requested (2022 & 2023, not 2021 & 2022) before summing their printed labels."
            },
            {
              "id": "apt-set-3-q43",
              "number": 43,
              "topic": "Section B – Data Interpretation (41–45)",
              "question": "What was the average annual production of the factory over the four years?",
              "options": [
                {
                  "label": "A",
                  "text": "50 thousand units"
                },
                {
                  "label": "B",
                  "text": "52.5 thousand units"
                },
                {
                  "label": "C",
                  "text": "53.75 thousand units"
                },
                {
                  "label": "D",
                  "text": "55 thousand units"
                }
              ],
              "correctIndex": 2,
              "explanation": "From the \"Annual Production of a Factory\" line chart: 2021 = 40, 2022 = 55, 2023 = 50, 2024 = 70 thousand units. Average = (40 + 55 + 50 + 70) / 4 = 215 / 4 = 53.75 thousand units.",
              "image": "/images/aptitude/setc-line-chart.png",
              "imageCaption": "Annual Production of a Factory",
              "memoryTip": "Group friendly pairs first (40 + 70 = 110; 55 + 50 = 105; sum = 215), then divide 215 ÷ 4 = 53 remainder 3 ⇒ 53.75."
            },
            {
              "id": "apt-set-3-q44",
              "number": 44,
              "topic": "Section B – Data Interpretation (41–45)",
              "question": "What was the ratio of production in 2021 to production in 2024?",
              "options": [
                {
                  "label": "A",
                  "text": "2:5"
                },
                {
                  "label": "B",
                  "text": "4:7"
                },
                {
                  "label": "C",
                  "text": "5:7"
                },
                {
                  "label": "D",
                  "text": "7:4"
                }
              ],
              "correctIndex": 1,
              "explanation": "From the line chart, 2021 = 40 thousand units and 2024 = 70 thousand units. Ratio 2021 : 2024 = 40 : 70 = 4 : 7.",
              "image": "/images/aptitude/setc-line-chart.png",
              "imageCaption": "Annual Production of a Factory",
              "memoryTip": "Keep the stated order (\"2021 to 2024\" ⇒ 4:7, not 7:4); common unit (\"thousand units\") cancels automatically in ratios."
            },
            {
              "id": "apt-set-3-q45",
              "number": 45,
              "topic": "Section B – Data Interpretation (41–45)",
              "question": "Which year recorded a decrease in production compared with the previous year?",
              "options": [
                {
                  "label": "A",
                  "text": "2022"
                },
                {
                  "label": "B",
                  "text": "2023"
                },
                {
                  "label": "C",
                  "text": "2024"
                },
                {
                  "label": "D",
                  "text": "No decrease"
                }
              ],
              "correctIndex": 1,
              "explanation": "Year-to-year production: 2021→2022 rose (40→55), 2022→2023 fell (55→50), and 2023→2024 rose (50→70). Only 2023 recorded a decrease.",
              "image": "/images/aptitude/setc-line-chart.png",
              "imageCaption": "Annual Production of a Factory",
              "memoryTip": "Look for the downward-sloping segment on the line chart; the year at its right end (2023) is the year of decrease."
            }
          ],
          "image": "/images/aptitude/setc-line-chart.png",
          "imageCaption": "Annual Production of a Factory"
        },
        {
          "id": "set-3-sec-3",
          "title": "Section C – Data Interpretation (46–50): Bar Chart",
          "questions": [
            {
              "id": "apt-set-3-q46",
              "number": 46,
              "topic": "Section C – Data Interpretation (46–50)",
              "question": "Which team processed the second-highest number of units?",
              "options": [
                {
                  "label": "A",
                  "text": "Team A"
                },
                {
                  "label": "B",
                  "text": "Team B"
                },
                {
                  "label": "C",
                  "text": "Team C"
                },
                {
                  "label": "D",
                  "text": "Team E"
                }
              ],
              "correctIndex": 1,
              "explanation": "From the \"Units Processed by Five Teams\" bar chart: A = 24, B = 30, C = 18, D = 36, E = 27. Ranking descending: D (36), B (30), E (27), A (24), C (18) ⇒ second-highest is Team B.",
              "image": "/images/aptitude/setc-bar-chart.png",
              "imageCaption": "Units Processed by Five Teams",
              "memoryTip": "Watch keywords like \"second-highest\" — Team D (36) is highest, so Team B (30) is the right answer."
            },
            {
              "id": "apt-set-3-q47",
              "number": 47,
              "topic": "Section C – Data Interpretation (46–50)",
              "question": "How many units were processed by Teams A and C together?",
              "options": [
                {
                  "label": "A",
                  "text": "38"
                },
                {
                  "label": "B",
                  "text": "40"
                },
                {
                  "label": "C",
                  "text": "42"
                },
                {
                  "label": "D",
                  "text": "45"
                }
              ],
              "correctIndex": 2,
              "explanation": "From the bar chart, Team A = 24 units and Team C = 18 units. Together: 24 + 18 = 42 units.",
              "image": "/images/aptitude/setc-bar-chart.png",
              "imageCaption": "Units Processed by Five Teams",
              "memoryTip": "Add friendly parts mentally: 24 + 18 = (24 + 16) + 2 = 42."
            },
            {
              "id": "apt-set-3-q48",
              "number": 48,
              "topic": "Section C – Data Interpretation (46–50)",
              "question": "What was the total number of units processed by all five teams?",
              "options": [
                {
                  "label": "A",
                  "text": "125"
                },
                {
                  "label": "B",
                  "text": "130"
                },
                {
                  "label": "C",
                  "text": "135"
                },
                {
                  "label": "D",
                  "text": "140"
                }
              ],
              "correctIndex": 2,
              "explanation": "Summing all five bars: A (24) + B (30) + C (18) + D (36) + E (27) = 135 units.",
              "image": "/images/aptitude/setc-bar-chart.png",
              "imageCaption": "Units Processed by Five Teams",
              "memoryTip": "Group multiples of 10 or 30 first: (24 + 36 = 60) + 30 + (18 + 27 = 45) = 135 to prevent addition slips."
            },
            {
              "id": "apt-set-3-q49",
              "number": 49,
              "topic": "Section C – Data Interpretation (46–50)",
              "question": "What is the difference between the highest and lowest team outputs?",
              "options": [
                {
                  "label": "A",
                  "text": "12"
                },
                {
                  "label": "B",
                  "text": "15"
                },
                {
                  "label": "C",
                  "text": "18"
                },
                {
                  "label": "D",
                  "text": "20"
                }
              ],
              "correctIndex": 2,
              "explanation": "From the bar chart, highest output = Team D (36) and lowest output = Team C (18). Difference = 36 − 18 = 18 units.",
              "image": "/images/aptitude/setc-bar-chart.png",
              "imageCaption": "Units Processed by Five Teams",
              "memoryTip": "Range = Max − Min; check every bar top so you pick C (18) as the true minimum, not A (24)."
            },
            {
              "id": "apt-set-3-q50",
              "number": 50,
              "topic": "Section C – Data Interpretation (46–50)",
              "question": "How many more units did Team D process than Team E?",
              "options": [
                {
                  "label": "A",
                  "text": "6"
                },
                {
                  "label": "B",
                  "text": "9"
                },
                {
                  "label": "C",
                  "text": "12"
                },
                {
                  "label": "D",
                  "text": "15"
                }
              ],
              "correctIndex": 1,
              "explanation": "From the bar chart, Team D = 36 units and Team E = 27 units. Difference = 36 − 27 = 9 units.",
              "image": "/images/aptitude/setc-bar-chart.png",
              "imageCaption": "Units Processed by Five Teams",
              "memoryTip": "All five bar heights here are multiples of 3 (24, 30, 18, 36, 27), so any difference must also be a multiple of 3."
            }
          ],
          "image": "/images/aptitude/setc-bar-chart.png",
          "imageCaption": "Units Processed by Five Teams"
        },
        {
          "id": "set-3-sec-4",
          "title": "Section D – Data Interpretation (51–55): Pie Chart",
          "questions": [
            {
              "id": "apt-set-3-q51",
              "number": 51,
              "topic": "Section D – Data Interpretation (51–55)",
              "question": "What is the combined percentage spent on rent and education?",
              "options": [
                {
                  "label": "A",
                  "text": "25%"
                },
                {
                  "label": "B",
                  "text": "30%"
                },
                {
                  "label": "C",
                  "text": "35%"
                },
                {
                  "label": "D",
                  "text": "40%"
                }
              ],
              "correctIndex": 2,
              "explanation": "From the \"Monthly Expenses of a Student\" pie chart: Food = 35%, Rent = 25%, Travel = 20%, Education = 10%, Others = 10%. Rent + Education = 25% + 10% = 35%.",
              "image": "/images/aptitude/setc-pie-chart.png",
              "imageCaption": "Monthly Expenses of a Student",
              "memoryTip": "Add slice percentages directly when the answer is asked as a percentage of the same total pie."
            },
            {
              "id": "apt-set-3-q52",
              "number": 52,
              "topic": "Section D – Data Interpretation (51–55)",
              "question": "If the total monthly expense is ₹24,000, how much is spent on travel?",
              "options": [
                {
                  "label": "A",
                  "text": "₹3,600"
                },
                {
                  "label": "B",
                  "text": "₹4,000"
                },
                {
                  "label": "C",
                  "text": "₹4,800"
                },
                {
                  "label": "D",
                  "text": "₹6,000"
                }
              ],
              "correctIndex": 2,
              "explanation": "From the pie chart, Travel = 20%. Travel spending = 20% of ₹24,000 = (1/5) × 24,000 = ₹4,800.",
              "image": "/images/aptitude/setc-pie-chart.png",
              "imageCaption": "Monthly Expenses of a Student",
              "memoryTip": "Compute 10% (₹2,400) × 2 = ₹4,800 (or divide by 5 since 20% = 1/5)."
            },
            {
              "id": "apt-set-3-q53",
              "number": 53,
              "topic": "Section D – Data Interpretation (51–55)",
              "question": "What is the difference between the percentage spent on food and travel?",
              "options": [
                {
                  "label": "A",
                  "text": "10 percentage points"
                },
                {
                  "label": "B",
                  "text": "15 percentage points"
                },
                {
                  "label": "C",
                  "text": "20 percentage points"
                },
                {
                  "label": "D",
                  "text": "25 percentage points"
                }
              ],
              "correctIndex": 1,
              "explanation": "From the pie chart, Food = 35% and Travel = 20%. Difference = 35% − 20% = 15 percentage points.",
              "image": "/images/aptitude/setc-pie-chart.png",
              "imageCaption": "Monthly Expenses of a Student",
              "memoryTip": "\"Difference between percentages\" = plain subtraction (percentage points), NOT relative % more ((35−20)/20 = 75%)."
            },
            {
              "id": "apt-set-3-q54",
              "number": 54,
              "topic": "Section D – Data Interpretation (51–55)",
              "question": "What is the central angle for the rent category?",
              "options": [
                {
                  "label": "A",
                  "text": "72°"
                },
                {
                  "label": "B",
                  "text": "80°"
                },
                {
                  "label": "C",
                  "text": "90°"
                },
                {
                  "label": "D",
                  "text": "108°"
                }
              ],
              "correctIndex": 2,
              "explanation": "From the pie chart, Rent = 25% = 1/4 of the circle. Central angle = 25% of 360° = 360° / 4 = 90°.",
              "image": "/images/aptitude/setc-pie-chart.png",
              "imageCaption": "Monthly Expenses of a Student",
              "memoryTip": "Anchor angles on a pie chart: 25% = 90° (right angle), 50% = 180°, 10% = 36°, 1% = 3.6°."
            },
            {
              "id": "apt-set-3-q55",
              "number": 55,
              "topic": "Section D – Data Interpretation (51–55)",
              "question": "What percentage of the total expense is spent on education and other expenses together?",
              "options": [
                {
                  "label": "A",
                  "text": "10%"
                },
                {
                  "label": "B",
                  "text": "15%"
                },
                {
                  "label": "C",
                  "text": "20%"
                },
                {
                  "label": "D",
                  "text": "25%"
                }
              ],
              "correctIndex": 2,
              "explanation": "From the pie chart, Education = 10% and Others = 10%. Combined share = 10% + 10% = 20%.",
              "image": "/images/aptitude/setc-pie-chart.png",
              "imageCaption": "Monthly Expenses of a Student",
              "memoryTip": "Quick sanity check: remaining slices are Food (35%) + Rent (25%) + Travel (20%) = 80%, confirming 100% − 80% = 20%."
            }
          ],
          "image": "/images/aptitude/setc-pie-chart.png",
          "imageCaption": "Monthly Expenses of a Student"
        },
        {
          "id": "set-3-sec-5",
          "title": "Section E – Data Interpretation (56–60): Table",
          "questions": [
            {
              "id": "apt-set-3-q56",
              "number": 56,
              "topic": "Section E – Data Interpretation (56–60)",
              "question": "How many orders were received in Q2 and Q4 together?",
              "options": [
                {
                  "label": "A",
                  "text": "300"
                },
                {
                  "label": "B",
                  "text": "310"
                },
                {
                  "label": "C",
                  "text": "320"
                },
                {
                  "label": "D",
                  "text": "330"
                }
              ],
              "correctIndex": 2,
              "explanation": "From the \"Quarterly Orders Received by a Shop\" table: Q1 = 110, Q2 = 140, Q3 = 130, Q4 = 180. Q2 + Q4 = 140 + 180 = 320 orders.",
              "image": "/images/aptitude/setc-data-table.png",
              "imageCaption": "Quarterly Orders Received by a Shop",
              "memoryTip": "Add tens cleanly (14 + 18 = 32) and re-attach the zero ⇒ 320."
            },
            {
              "id": "apt-set-3-q57",
              "number": 57,
              "topic": "Section E – Data Interpretation (56–60)",
              "question": "What was the difference between the orders received in Q4 and Q3?",
              "options": [
                {
                  "label": "A",
                  "text": "40"
                },
                {
                  "label": "B",
                  "text": "45"
                },
                {
                  "label": "C",
                  "text": "50"
                },
                {
                  "label": "D",
                  "text": "55"
                }
              ],
              "correctIndex": 2,
              "explanation": "From the table, Q4 = 180 orders and Q3 = 130 orders. Difference = 180 − 130 = 50 orders.",
              "image": "/images/aptitude/setc-data-table.png",
              "imageCaption": "Quarterly Orders Received by a Shop",
              "memoryTip": "Check adjacent column labels carefully (Q4 = 180, Q3 = 130) before subtracting."
            },
            {
              "id": "apt-set-3-q58",
              "number": 58,
              "topic": "Section E – Data Interpretation (56–60)",
              "question": "What was the average number of orders received per quarter?",
              "options": [
                {
                  "label": "A",
                  "text": "130"
                },
                {
                  "label": "B",
                  "text": "135"
                },
                {
                  "label": "C",
                  "text": "140"
                },
                {
                  "label": "D",
                  "text": "145"
                }
              ],
              "correctIndex": 2,
              "explanation": "Total orders across 4 quarters = 110 + 140 + 130 + 180 = 560. Average per quarter = 560 / 4 = 140 orders.",
              "image": "/images/aptitude/setc-data-table.png",
              "imageCaption": "Quarterly Orders Received by a Shop",
              "memoryTip": "Assumed-mean check at 140: deviations are (−30) + 0 + (−10) + (+40) = 0, proving average = 140 instantly."
            },
            {
              "id": "apt-set-3-q59",
              "number": 59,
              "topic": "Section E – Data Interpretation (56–60)",
              "question": "What is the ratio of orders received in Q2 to Q3?",
              "options": [
                {
                  "label": "A",
                  "text": "13:14"
                },
                {
                  "label": "B",
                  "text": "14:13"
                },
                {
                  "label": "C",
                  "text": "7:6"
                },
                {
                  "label": "D",
                  "text": "6:7"
                }
              ],
              "correctIndex": 1,
              "explanation": "From the table, Q2 = 140 and Q3 = 130. Dividing both by 10 gives the ratio Q2 : Q3 = 140 : 130 = 14 : 13.",
              "image": "/images/aptitude/setc-data-table.png",
              "imageCaption": "Quarterly Orders Received by a Shop",
              "memoryTip": "Verify the exact order asked (\"Q2 to Q3\" ⇒ 14:13, NOT 13:14) — option A is the classic reversed-ratio trap!"
            },
            {
              "id": "apt-set-3-q60",
              "number": 60,
              "topic": "Section E – Data Interpretation (56–60)",
              "question": "How many more orders were received in Q4 than in Q1?",
              "options": [
                {
                  "label": "A",
                  "text": "60"
                },
                {
                  "label": "B",
                  "text": "65"
                },
                {
                  "label": "C",
                  "text": "70"
                },
                {
                  "label": "D",
                  "text": "75"
                }
              ],
              "correctIndex": 2,
              "explanation": "From the table, Q4 = 180 orders and Q1 = 110 orders. Excess = 180 − 110 = 70 orders.",
              "image": "/images/aptitude/setc-data-table.png",
              "imageCaption": "Quarterly Orders Received by a Shop",
              "memoryTip": "\"How many more than\" = direct subtraction (Q4 − Q1 = 70), matching the exact unit (orders)."
            }
          ],
          "image": "/images/aptitude/setc-data-table.png",
          "imageCaption": "Quarterly Orders Received by a Shop",
          "tableMarkdown": "| Quarter | Orders Received |\n|---|---:|\n| Q1 | 110 |\n| Q2 | 140 |\n| Q3 | 130 |\n| Q4 | 180 |"
        }
      ]
    }
  ]
};
