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
      "explanation": "Net change = x + y + xy/100 = +20 − 20 + (20×−20)/100 = −4% (4% decrease)."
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
      "explanation": "Total parts = 7 + 5 = 12. Girls = 48 × (5/12) = 20."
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
      "explanation": "Cost of 1 notebook = 450 / 15 = ₹30. Cost of 8 = 8 × 30 = ₹240."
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
      "explanation": "Sum of 6 numbers = 6 × 18 = 108. Remaining sum = 108 − 28 = 80. New average = 80 / 5 = 16."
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
      "explanation": "A = P(1 + rt/100) ⇒ 1265 = P × 1.10 ⇒ P = 1265 / 1.10 = ₹1,150."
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
      "explanation": "Combined 1-day work = 1/15 + 1/10 = 5/30 = 1/6. Total time = 6 days."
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
      "explanation": "Speed = 180 / 12 = 15 m/s. In km/h = 15 × (18/5) = 54 km/h."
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
      "explanation": "Remaining fraction = 1 − 3/5 = 2/5. If (2/5) × Total = 24, Total = 24 × 5 / 2 = 60 km."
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
      "explanation": "P(white) = 4 / (4 + 6) = 4/10 = 2/5."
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
      "explanation": "Pairs with sum 7: (1,6),(2,5),(3,4),(4,3),(5,2),(6,1) = 6 out of 36 ⇒ 6/36 = 1/6."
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
      "explanation": "Conclusion I restates the first premise; II is uncertain (no direct link between architects and musicians)."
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
      "explanation": "Opening one hour later implies it will open tomorrow (I follows); II contradicts the statement."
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
      "explanation": "All laptops are electronic devices and none of those are edible ⇒ no laptop is edible (I follows)."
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
      "explanation": "Some dancers are singers and all singers are performers ⇒ those dancers are performers (I follows)."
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
      "explanation": "Each letter shifts +1: T→U, R→S, A→B, I→J, N→O ⇒ USBJO."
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
      "explanation": "Each letter shifts +1: M→N, A→B, R→S, K→L, E→F, T→U ⇒ NBSLFU."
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
      "explanation": "West + 90° clockwise = North; North + 180° anticlockwise = South."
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
      "explanation": "7 m north and 7 m south cancel out vertically; net distance = 9 m west."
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
      "explanation": "Karan is the brother of Dev's mother Meera, so Karan is Dev's maternal uncle."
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
      "explanation": "Only daughter of Nisha's mother = Nisha herself. Since the man's sister is Nisha, he is Nisha's brother."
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
      "explanation": "Q's 7 parts = ₹630 ⇒ 1 part = ₹90. Total (4 + 7 = 11 parts) = 11 × 90 = ₹990."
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
      "explanation": "SP = 2400 × 0.90 × 0.95 = 2160 × 0.95 = ₹2,052."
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
      "explanation": "Side = 68 / 4 = 17 cm. Area = 17² = 289 cm²."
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
      "explanation": "Net rate = 1/8 − 1/24 = 2/24 = 1/12 tank/hr ⇒ 12 hours."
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
      "explanation": "40 min = 40/60 = 2/3 hr. Distance = 18 × (2/3) = 12 km."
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
      "explanation": "From 9:20 a.m. to 12:20 p.m. is 3 h; 12:05 p.m. is 15 min earlier ⇒ 2 h 45 min."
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
      "explanation": "Sum = 19 × 4 = 76. x = 76 − (14 + 18 + 21) = 76 − 53 = 23."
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
      "explanation": "12 face cards (J, Q, K of 4 suits) out of 52 ⇒ 12/52 = 3/13."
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
      "explanation": "Some writers are poets and no poet is careless ⇒ some writers are not careless (I follows)."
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
      "explanation": "Each letter shifts +2: B→D, I→K, R→T, D→F ⇒ DKTF."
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
      "explanation": "A is father of B and D (siblings), and C is A's wife ⇒ C is D's mother."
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
      "explanation": "Shortest distance = √(4² + 3²) = √25 = 5 km."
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
      "explanation": "35% of 240 = (35/100) × 240 = 84."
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
      "explanation": "Increase = 19,800 − 18,000 = 1,800. % increase = (1,800 / 18,000) × 100 = 10%."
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
      "explanation": "Ratio A:B = 6000:8000 = 3:4. B's share = 7000 × (4/7) = ₹4,000."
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
      "explanation": "Downstream speed = Distance / Time = 30 / 2 = 15 km/h."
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
      "explanation": "Men × Days = constant ⇒ 8 × 15 = N × 10 ⇒ N = 120 / 10 = 12 people."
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
      "explanation": "Non-blue balls = 3 + 5 = 8 out of 10 ⇒ 8/10 = 4/5."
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
      "explanation": "Conclusion I restates the first premise; II is not guaranteed from 'some'."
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
      "explanation": "Each letter shifts +1: S→T, O→P, U→V, T→U, H→I ⇒ TPVUI."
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
      "explanation": "From the line chart: 2021=32, 2022=46, 2023=42, 2024=62. Highest is 2024.",
      "image": "/images/aptitude/set-a-line-chart.png",
      "imageCaption": "Year-wise Production"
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
      "explanation": "2021 (32) + 2023 (42) = 74 thousand units.",
      "image": "/images/aptitude/set-a-line-chart.png",
      "imageCaption": "Year-wise Production"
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
      "explanation": "Average = (32 + 46 + 42 + 62) / 4 = 182 / 4 = 45.5 thousand.",
      "image": "/images/aptitude/set-a-line-chart.png",
      "imageCaption": "Year-wise Production"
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
      "explanation": "% increase = ((62 − 32) / 32) × 100 = (30 / 32) × 100 = 93.75%.",
      "image": "/images/aptitude/set-a-line-chart.png",
      "imageCaption": "Year-wise Production"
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
      "explanation": "Production dropped from 46 (2022) to 42 (2023) in 2023.",
      "image": "/images/aptitude/set-a-line-chart.png",
      "imageCaption": "Year-wise Production"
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
      "explanation": "From the bar chart: P=28, Q=35, R=22, S=40, T=25. Highest is S (40).",
      "image": "/images/aptitude/set-a-bar-chart.png",
      "imageCaption": "Units Processed by Teams"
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
      "explanation": "P + T = 28 + 25 = 53 units.",
      "image": "/images/aptitude/set-a-bar-chart.png",
      "imageCaption": "Units Processed by Teams"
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
      "explanation": "S − R = 40 − 22 = 18 units.",
      "image": "/images/aptitude/set-a-bar-chart.png",
      "imageCaption": "Units Processed by Teams"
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
      "explanation": "Average = (28 + 35 + 22 + 40 + 25) / 5 = 150 / 5 = 30.",
      "image": "/images/aptitude/set-a-bar-chart.png",
      "imageCaption": "Units Processed by Teams"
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
      "explanation": "P + 7 = 28 + 7 = 35, which is Team Q.",
      "image": "/images/aptitude/set-a-bar-chart.png",
      "imageCaption": "Units Processed by Teams"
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
      "explanation": "Transport = 35%, Food = 30%, Books = 20%, Other = 15%. Largest is Transport.",
      "image": "/images/aptitude/set-a-pie-chart.png",
      "imageCaption": "Monthly Spending Distribution"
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
      "explanation": "Food = 30% of ₹24,000 = ₹7,200.",
      "image": "/images/aptitude/set-a-pie-chart.png",
      "imageCaption": "Monthly Spending Distribution"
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
      "explanation": "Books (20%) + Other (15%) = 35%.",
      "image": "/images/aptitude/set-a-pie-chart.png",
      "imageCaption": "Monthly Spending Distribution"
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
      "explanation": "Transport angle = 35% of 360° = 0.35 × 360° = 126°.",
      "image": "/images/aptitude/set-a-pie-chart.png",
      "imageCaption": "Monthly Spending Distribution"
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
      "explanation": "Books (20%) = ₹4,800 ⇒ Total = 4800 × 5 = ₹24,000.",
      "image": "/images/aptitude/set-a-pie-chart.png",
      "imageCaption": "Monthly Spending Distribution"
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
      "explanation": "From table: Q1=140, Q2=160, Q3=150, Q4=190. Most in Q4."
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
      "explanation": "Q1 + Q3 = 140 + 150 = 290."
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
      "explanation": "Average = (140 + 160 + 150 + 190) / 4 = 640 / 4 = 160."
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
      "explanation": "Q4 − Q2 = 190 − 160 = 30."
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
      "explanation": "From the table, Q1 = 140 and Q4 = 190 ⇒ ratio = 140:190 = 14:19."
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
      "explanation": "8% of 750 = 60. New price = 750 − 60 = ₹690."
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
      "explanation": "Total parts = 3 + 8 = 11. Red flags = 55 × (3/11) = 15."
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
      "explanation": "12 eggs = ₹72 ⇒ 1 egg = ₹6 ⇒ 20 eggs = 20 × 6 = ₹120."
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
      "explanation": "Change in sum = 16 − 30 = −14. Change in average = −14 / 7 = −2. New avg = 24 − 2 = 22."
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
      "explanation": "SI = (3600 × 7.5 × 2) / 100 = ₹540."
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
      "explanation": "Combined rate = 1/6 + 1/12 = 3/12 = 1/4 ⇒ 4 hours."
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
      "explanation": "Speed = 240 / 16 = 15 m/s = 15 × (18/5) = 54 km/h."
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
      "explanation": "1 hr 36 min = 1.6 hr. Speed = 96 / 1.6 = 60 km/h."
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
      "explanation": "Total outcomes = 2³ = 8. Only TTT has 3 tails ⇒ 1/8."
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
      "explanation": "Primes from 1 to 10: {2, 3, 5, 7} (4 numbers). Probability = 4/10 = 2/5."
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
      "explanation": "Conclusion I restates the first premise; II is uncertain."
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
      "explanation": "Closing at 10:00 a.m. implies candidates should arrive before 10:00 a.m. (I follows)."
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
      "explanation": "Some books are novels and all novels are fiction ⇒ some books are fiction (I follows)."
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
      "explanation": "All glass is transparent and no metal is transparent ⇒ no glass object is metal (I follows)."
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
      "explanation": "Shift +1 each letter: P→Q, L→M, A→B, N→O, E→F ⇒ QMBOF."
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
      "explanation": "Shift +2 each letter: H→J, O→Q, U→W, S→U, E→G ⇒ JQWUG."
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
      "explanation": "South → left (East) → right (South) → right (West)."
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
      "explanation": "11 m west and 11 m east cancel out; net distance = 5 m south."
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
      "explanation": "Kavita is the mother of Pooja's father Ramesh ⇒ Kavita is Pooja's grandmother."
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
      "explanation": "Arun's father's mother is Arun's grandmother."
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
      "explanation": "Largest share (5 parts) = ₹450 ⇒ 1 part = ₹90. Total (2+3+5 = 10 parts) = ₹900."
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
      "explanation": "SP = 1500 × (1 − 0.12) = 1500 × 0.88 = ₹1,320."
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
      "explanation": "Diagonal = √(15² + 8²) = √(225 + 64) = √289 = 17 cm."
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
      "explanation": "Work done = 5/20 = 1/4. Remaining = 1 − 1/4 = 3/4."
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
      "explanation": "Time = Distance / Speed = 210 / 70 = 3 hours."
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
      "explanation": "Average speed for equal distances = 2ab/(a+b) = (2×30×60)/(30+60) = 3600/90 = 40 km/h."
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
      "explanation": "Middle (3rd) of 5 consecutive even numbers is 26 ⇒ numbers are 22, 24, 26, 28, 30. Largest = 30."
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
      "explanation": "P(purple) = 5 / (7 + 5) = 5/12."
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
      "explanation": "Some students are athletes and all athletes exercise daily ⇒ some students exercise daily (I follows)."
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
      "explanation": "Shift +1 each letter: W→X, I→J, N→O, D→E ⇒ XJOE."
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
      "explanation": "M is sister of N and N is son of T ⇒ M is T's daughter."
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
      "explanation": "6 km north and 6 km south cancel; person ends up 8 km east of start."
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
      "explanation": "15% of 2,400 = 0.15 × 2400 = 360 households."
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
      "explanation": "SP = 40 × 18 = ₹720. Profit = 720 − 600 = ₹120."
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
      "explanation": "Rate = (SI × 100) / (P × T) = (375 × 100) / (2500 × 3) = 37500 / 7500 = 5%."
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
      "explanation": "Upstream speed = Still water − Stream = 12 − 3 = 9 km/h."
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
      "explanation": "Per machine = 450 / 9 = 50 units. For 12 machines = 12 × 50 = 600 units."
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
      "explanation": "Multiples of 4 in 1..12: {4, 8, 12} = 3 numbers. Probability = 3/12 = 1/4."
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
      "explanation": "All roses are plants and no plant is plastic ⇒ no rose is made of plastic (I follows)."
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
      "explanation": "Shift −1 each letter: M→L, A→Z, N→M, G→F, O→N ⇒ LZMFN."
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
      "explanation": "From line chart: 2021=45, 2022=54, 2023=48, 2024=72. Greatest is 2024.",
      "image": "/images/aptitude/set-b-line-chart.png",
      "imageCaption": "Year-wise Revenue"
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
      "explanation": "Increase from 2021 to 2022 = 54 − 45 = ₹9 lakh.",
      "image": "/images/aptitude/set-b-line-chart.png",
      "imageCaption": "Year-wise Revenue"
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
      "explanation": "Average = (45 + 54 + 48 + 72) / 4 = 219 / 4 = ₹54.75 lakh.",
      "image": "/images/aptitude/set-b-line-chart.png",
      "imageCaption": "Year-wise Revenue"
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
      "explanation": "% rise 2023→2024 = ((72 − 48) / 48) × 100 = (24 / 48) × 100 = 50%.",
      "image": "/images/aptitude/set-b-line-chart.png",
      "imageCaption": "Year-wise Revenue"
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
      "explanation": "Revenue dropped from 54 (2022) to 48 (2023) in 2023.",
      "image": "/images/aptitude/set-b-line-chart.png",
      "imageCaption": "Year-wise Revenue"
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
      "explanation": "From bar chart: A=32, B=24, C=40, D=28, E=36. Maximum is Team C (40).",
      "image": "/images/aptitude/set-b-bar-chart.png",
      "imageCaption": "Units Processed by Teams"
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
      "explanation": "Team B (24) + Team E (36) = 60 units.",
      "image": "/images/aptitude/set-b-bar-chart.png",
      "imageCaption": "Units Processed by Teams"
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
      "explanation": "Highest (40) − Lowest (24) = 16 units.",
      "image": "/images/aptitude/set-b-bar-chart.png",
      "imageCaption": "Units Processed by Teams"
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
      "explanation": "Average = (32 + 24 + 40 + 28 + 36) / 5 = 160 / 5 = 32.",
      "image": "/images/aptitude/set-b-bar-chart.png",
      "imageCaption": "Units Processed by Teams"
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
      "explanation": "Team E (36) − Team B (24) = 12 units.",
      "image": "/images/aptitude/set-b-bar-chart.png",
      "imageCaption": "Units Processed by Teams"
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
      "explanation": "One-fourth = 25%. Both Food (25%) and Travel (25%) individually represent 25% of total.",
      "image": "/images/aptitude/set-b-pie-chart.png",
      "imageCaption": "Monthly Spending Distribution"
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
      "explanation": "Rent = 30% of ₹32,000 = ₹9,600.",
      "image": "/images/aptitude/set-b-pie-chart.png",
      "imageCaption": "Monthly Spending Distribution"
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
      "explanation": "Food (25%) + Travel (25%) = 50%.",
      "image": "/images/aptitude/set-b-pie-chart.png",
      "imageCaption": "Monthly Spending Distribution"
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
      "explanation": "Other = 20% of 360° = 0.20 × 360° = 72°.",
      "image": "/images/aptitude/set-b-pie-chart.png",
      "imageCaption": "Monthly Spending Distribution"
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
      "explanation": "Travel (25%) = ₹8,000 ⇒ Total = 8000 × 4 = ₹32,000.",
      "image": "/images/aptitude/set-b-pie-chart.png",
      "imageCaption": "Monthly Spending Distribution"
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
      "explanation": "From table: Mon=85, Tue=110, Wed=95, Thu=130. Most on Thursday."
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
      "explanation": "Mon (85) + Wed (95) = 180 visitors."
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
      "explanation": "Average = (85 + 110 + 95 + 130) / 4 = 420 / 4 = 105."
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
      "explanation": "Thursday (130) − Monday (85) = 45 visitors."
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
      "explanation": "Ratio Tue:Thu = 110:130 = 11:13."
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
      "explanation": "Net change = +10 − 10 − (10×10)/100 = −1% (1% decrease)."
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
      "explanation": "Girls = 64 × 3 / (5 + 3) = 64 × 3/8 = 24."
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
      "explanation": "1 pen = 180 / 12 = ₹15 ⇒ 10 pens = ₹150."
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
      "explanation": "Sum of 5 = 80. After removing 20, sum = 60. Average = 60 / 4 = 15."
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
      "explanation": "SI = (1500 × 8 × 2)/100 = ₹240. Total = 1500 + 240 = ₹1,740."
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
      "explanation": "1/12 + 1/18 = 5/36 ⇒ Time = 36/5 = 7.2 days."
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
      "explanation": "150 / 10 = 15 m/s = 15 × 18/5 = 54 km/h."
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
      "explanation": "Remaining 1/3 = 30 km ⇒ Total = 90 km."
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
      "explanation": "4 / (4 + 6) = 4/10 = 2/5."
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
      "explanation": "Pairs with sum 8: (2,6),(3,5),(4,4),(5,3),(6,2) = 5/36."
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
      "explanation": "All doctors ⊂ graduates ⊂ educated ⇒ All doctors are educated (Only I follows)."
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
      "explanation": "If the library is closed on Sunday, students cannot borrow books on Sunday."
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
      "explanation": "Some athletes are students and all students are disciplined ⇒ I follows."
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
      "explanation": "Order from left to right: A, C, B, D, E ⇒ Middle is B."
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
      "explanation": "Shift +1 each letter: TRAIN → USBJO."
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
      "explanation": "Shift −1 each letter: HOUSE → GNTRD."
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
      "explanation": "West + 90° clockwise = North; North + 180° anticlockwise = South."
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
      "explanation": "8 m north and 8 m south cancel out ⇒ 6 m west of start."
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
      "explanation": "Largest share (5 parts) = ₹450 ⇒ 1 part = ₹90. Total (2+3+5 = 10 parts) = ₹900."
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
      "explanation": "Middle (3rd) of 5 consecutive even numbers is 26 ⇒ numbers are 22, 24, 26, 28, 30. Largest = 30."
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
      "explanation": "2021=40, 2022=55 ⇒ Increase = 55 − 40 = 15 thousand units.",
      "image": "/images/aptitude/setc-line-chart.png",
      "imageCaption": "Annual Production of a Factory"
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
      "explanation": "2022 (55) + 2023 (50) = 105 thousand units.",
      "image": "/images/aptitude/setc-line-chart.png",
      "imageCaption": "Annual Production of a Factory"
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
      "explanation": "Ratio 2021 : 2024 = 40 : 70 = 4 : 7.",
      "image": "/images/aptitude/setc-line-chart.png",
      "imageCaption": "Annual Production of a Factory"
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
      "explanation": "Production decreased from 55 (2022) to 50 (2023) in 2023.",
      "image": "/images/aptitude/setc-line-chart.png",
      "imageCaption": "Annual Production of a Factory"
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
      "explanation": "Teams: A=24, B=30, C=18, D=36, E=27. Second-highest = Team B (30).",
      "image": "/images/aptitude/setc-bar-chart.png",
      "imageCaption": "Units Processed by Five Teams"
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
      "explanation": "Team A (24) + Team C (18) = 42 units.",
      "image": "/images/aptitude/setc-bar-chart.png",
      "imageCaption": "Units Processed by Five Teams"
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
      "explanation": "Total = 24 + 30 + 18 + 36 + 27 = 135 units.",
      "image": "/images/aptitude/setc-bar-chart.png",
      "imageCaption": "Units Processed by Five Teams"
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
      "explanation": "Highest (36) − Lowest (18) = 18 units.",
      "image": "/images/aptitude/setc-bar-chart.png",
      "imageCaption": "Units Processed by Five Teams"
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
      "explanation": "Team D (36) − Team E (27) = 9 units.",
      "image": "/images/aptitude/setc-bar-chart.png",
      "imageCaption": "Units Processed by Five Teams"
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
      "explanation": "Rent (25%) + Education (10%) = 35%.",
      "image": "/images/aptitude/setc-pie-chart.png",
      "imageCaption": "Monthly Expenses of a Student"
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
      "explanation": "Travel = 20% of ₹24,000 = ₹4,800.",
      "image": "/images/aptitude/setc-pie-chart.png",
      "imageCaption": "Monthly Expenses of a Student"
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
      "explanation": "Food (35%) − Travel (20%) = 15 percentage points.",
      "image": "/images/aptitude/setc-pie-chart.png",
      "imageCaption": "Monthly Expenses of a Student"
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
      "explanation": "Rent = 25% of 360° = 90°.",
      "image": "/images/aptitude/setc-pie-chart.png",
      "imageCaption": "Monthly Expenses of a Student"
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
      "explanation": "Education (10%) + Others (10%) = 20%.",
      "image": "/images/aptitude/setc-pie-chart.png",
      "imageCaption": "Monthly Expenses of a Student"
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
      "explanation": "Q2 (140) + Q4 (180) = 320 orders.",
      "image": "/images/aptitude/setc-data-table.png",
      "imageCaption": "Quarterly Orders Received by a Shop"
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
      "explanation": "Q4 (180) − Q3 (130) = 50 orders.",
      "image": "/images/aptitude/setc-data-table.png",
      "imageCaption": "Quarterly Orders Received by a Shop"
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
      "explanation": "Average = (110 + 140 + 130 + 180) / 4 = 560 / 4 = 140.",
      "image": "/images/aptitude/setc-data-table.png",
      "imageCaption": "Quarterly Orders Received by a Shop"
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
      "explanation": "Ratio Q2 : Q3 = 140 : 130 = 14 : 13.",
      "image": "/images/aptitude/setc-data-table.png",
      "imageCaption": "Quarterly Orders Received by a Shop"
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
      "explanation": "Q4 (180) − Q1 (110) = 70 orders.",
      "image": "/images/aptitude/setc-data-table.png",
      "imageCaption": "Quarterly Orders Received by a Shop"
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
              "explanation": "Net change = x + y + xy/100 = +20 − 20 + (20×−20)/100 = −4% (4% decrease)."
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
              "explanation": "Total parts = 7 + 5 = 12. Girls = 48 × (5/12) = 20."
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
              "explanation": "Cost of 1 notebook = 450 / 15 = ₹30. Cost of 8 = 8 × 30 = ₹240."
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
              "explanation": "Sum of 6 numbers = 6 × 18 = 108. Remaining sum = 108 − 28 = 80. New average = 80 / 5 = 16."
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
              "explanation": "A = P(1 + rt/100) ⇒ 1265 = P × 1.10 ⇒ P = 1265 / 1.10 = ₹1,150."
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
              "explanation": "Combined 1-day work = 1/15 + 1/10 = 5/30 = 1/6. Total time = 6 days."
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
              "explanation": "Speed = 180 / 12 = 15 m/s. In km/h = 15 × (18/5) = 54 km/h."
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
              "explanation": "Remaining fraction = 1 − 3/5 = 2/5. If (2/5) × Total = 24, Total = 24 × 5 / 2 = 60 km."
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
              "explanation": "P(white) = 4 / (4 + 6) = 4/10 = 2/5."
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
              "explanation": "Pairs with sum 7: (1,6),(2,5),(3,4),(4,3),(5,2),(6,1) = 6 out of 36 ⇒ 6/36 = 1/6."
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
              "explanation": "Conclusion I restates the first premise; II is uncertain (no direct link between architects and musicians)."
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
              "explanation": "Opening one hour later implies it will open tomorrow (I follows); II contradicts the statement."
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
              "explanation": "All laptops are electronic devices and none of those are edible ⇒ no laptop is edible (I follows)."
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
              "explanation": "Some dancers are singers and all singers are performers ⇒ those dancers are performers (I follows)."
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
              "explanation": "Each letter shifts +1: T→U, R→S, A→B, I→J, N→O ⇒ USBJO."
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
              "explanation": "Each letter shifts +1: M→N, A→B, R→S, K→L, E→F, T→U ⇒ NBSLFU."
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
              "explanation": "West + 90° clockwise = North; North + 180° anticlockwise = South."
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
              "explanation": "7 m north and 7 m south cancel out vertically; net distance = 9 m west."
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
              "explanation": "Karan is the brother of Dev's mother Meera, so Karan is Dev's maternal uncle."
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
              "explanation": "Only daughter of Nisha's mother = Nisha herself. Since the man's sister is Nisha, he is Nisha's brother."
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
              "explanation": "Q's 7 parts = ₹630 ⇒ 1 part = ₹90. Total (4 + 7 = 11 parts) = 11 × 90 = ₹990."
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
              "explanation": "SP = 2400 × 0.90 × 0.95 = 2160 × 0.95 = ₹2,052."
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
              "explanation": "Side = 68 / 4 = 17 cm. Area = 17² = 289 cm²."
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
              "explanation": "Net rate = 1/8 − 1/24 = 2/24 = 1/12 tank/hr ⇒ 12 hours."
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
              "explanation": "40 min = 40/60 = 2/3 hr. Distance = 18 × (2/3) = 12 km."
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
              "explanation": "From 9:20 a.m. to 12:20 p.m. is 3 h; 12:05 p.m. is 15 min earlier ⇒ 2 h 45 min."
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
              "explanation": "Sum = 19 × 4 = 76. x = 76 − (14 + 18 + 21) = 76 − 53 = 23."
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
              "explanation": "12 face cards (J, Q, K of 4 suits) out of 52 ⇒ 12/52 = 3/13."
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
              "explanation": "Some writers are poets and no poet is careless ⇒ some writers are not careless (I follows)."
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
              "explanation": "Each letter shifts +2: B→D, I→K, R→T, D→F ⇒ DKTF."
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
              "explanation": "A is father of B and D (siblings), and C is A's wife ⇒ C is D's mother."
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
              "explanation": "Shortest distance = √(4² + 3²) = √25 = 5 km."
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
              "explanation": "35% of 240 = (35/100) × 240 = 84."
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
              "explanation": "Increase = 19,800 − 18,000 = 1,800. % increase = (1,800 / 18,000) × 100 = 10%."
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
              "explanation": "Ratio A:B = 6000:8000 = 3:4. B's share = 7000 × (4/7) = ₹4,000."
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
              "explanation": "Downstream speed = Distance / Time = 30 / 2 = 15 km/h."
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
              "explanation": "Men × Days = constant ⇒ 8 × 15 = N × 10 ⇒ N = 120 / 10 = 12 people."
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
              "explanation": "Non-blue balls = 3 + 5 = 8 out of 10 ⇒ 8/10 = 4/5."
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
              "explanation": "Conclusion I restates the first premise; II is not guaranteed from 'some'."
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
              "explanation": "Each letter shifts +1: S→T, O→P, U→V, T→U, H→I ⇒ TPVUI."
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
              "explanation": "From the line chart: 2021=32, 2022=46, 2023=42, 2024=62. Highest is 2024.",
              "image": "/images/aptitude/set-a-line-chart.png",
              "imageCaption": "Year-wise Production"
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
              "explanation": "2021 (32) + 2023 (42) = 74 thousand units.",
              "image": "/images/aptitude/set-a-line-chart.png",
              "imageCaption": "Year-wise Production"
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
              "explanation": "Average = (32 + 46 + 42 + 62) / 4 = 182 / 4 = 45.5 thousand.",
              "image": "/images/aptitude/set-a-line-chart.png",
              "imageCaption": "Year-wise Production"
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
              "explanation": "% increase = ((62 − 32) / 32) × 100 = (30 / 32) × 100 = 93.75%.",
              "image": "/images/aptitude/set-a-line-chart.png",
              "imageCaption": "Year-wise Production"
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
              "explanation": "Production dropped from 46 (2022) to 42 (2023) in 2023.",
              "image": "/images/aptitude/set-a-line-chart.png",
              "imageCaption": "Year-wise Production"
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
              "explanation": "From the bar chart: P=28, Q=35, R=22, S=40, T=25. Highest is S (40).",
              "image": "/images/aptitude/set-a-bar-chart.png",
              "imageCaption": "Units Processed by Teams"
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
              "explanation": "P + T = 28 + 25 = 53 units.",
              "image": "/images/aptitude/set-a-bar-chart.png",
              "imageCaption": "Units Processed by Teams"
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
              "explanation": "S − R = 40 − 22 = 18 units.",
              "image": "/images/aptitude/set-a-bar-chart.png",
              "imageCaption": "Units Processed by Teams"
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
              "explanation": "Average = (28 + 35 + 22 + 40 + 25) / 5 = 150 / 5 = 30.",
              "image": "/images/aptitude/set-a-bar-chart.png",
              "imageCaption": "Units Processed by Teams"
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
              "explanation": "P + 7 = 28 + 7 = 35, which is Team Q.",
              "image": "/images/aptitude/set-a-bar-chart.png",
              "imageCaption": "Units Processed by Teams"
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
              "explanation": "Transport = 35%, Food = 30%, Books = 20%, Other = 15%. Largest is Transport.",
              "image": "/images/aptitude/set-a-pie-chart.png",
              "imageCaption": "Monthly Spending Distribution"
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
              "explanation": "Food = 30% of ₹24,000 = ₹7,200.",
              "image": "/images/aptitude/set-a-pie-chart.png",
              "imageCaption": "Monthly Spending Distribution"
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
              "explanation": "Books (20%) + Other (15%) = 35%.",
              "image": "/images/aptitude/set-a-pie-chart.png",
              "imageCaption": "Monthly Spending Distribution"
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
              "explanation": "Transport angle = 35% of 360° = 0.35 × 360° = 126°.",
              "image": "/images/aptitude/set-a-pie-chart.png",
              "imageCaption": "Monthly Spending Distribution"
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
              "explanation": "Books (20%) = ₹4,800 ⇒ Total = 4800 × 5 = ₹24,000.",
              "image": "/images/aptitude/set-a-pie-chart.png",
              "imageCaption": "Monthly Spending Distribution"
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
              "explanation": "From table: Q1=140, Q2=160, Q3=150, Q4=190. Most in Q4."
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
              "explanation": "Q1 + Q3 = 140 + 150 = 290."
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
              "explanation": "Average = (140 + 160 + 150 + 190) / 4 = 640 / 4 = 160."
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
              "explanation": "Q4 − Q2 = 190 − 160 = 30."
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
              "explanation": "From the table, Q1 = 140 and Q4 = 190 ⇒ ratio = 140:190 = 14:19."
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
              "explanation": "8% of 750 = 60. New price = 750 − 60 = ₹690."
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
              "explanation": "Total parts = 3 + 8 = 11. Red flags = 55 × (3/11) = 15."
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
              "explanation": "12 eggs = ₹72 ⇒ 1 egg = ₹6 ⇒ 20 eggs = 20 × 6 = ₹120."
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
              "explanation": "Change in sum = 16 − 30 = −14. Change in average = −14 / 7 = −2. New avg = 24 − 2 = 22."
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
              "explanation": "SI = (3600 × 7.5 × 2) / 100 = ₹540."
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
              "explanation": "Combined rate = 1/6 + 1/12 = 3/12 = 1/4 ⇒ 4 hours."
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
              "explanation": "Speed = 240 / 16 = 15 m/s = 15 × (18/5) = 54 km/h."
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
              "explanation": "1 hr 36 min = 1.6 hr. Speed = 96 / 1.6 = 60 km/h."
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
              "explanation": "Total outcomes = 2³ = 8. Only TTT has 3 tails ⇒ 1/8."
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
              "explanation": "Primes from 1 to 10: {2, 3, 5, 7} (4 numbers). Probability = 4/10 = 2/5."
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
              "explanation": "Conclusion I restates the first premise; II is uncertain."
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
              "explanation": "Closing at 10:00 a.m. implies candidates should arrive before 10:00 a.m. (I follows)."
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
              "explanation": "Some books are novels and all novels are fiction ⇒ some books are fiction (I follows)."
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
              "explanation": "All glass is transparent and no metal is transparent ⇒ no glass object is metal (I follows)."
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
              "explanation": "Shift +1 each letter: P→Q, L→M, A→B, N→O, E→F ⇒ QMBOF."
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
              "explanation": "Shift +2 each letter: H→J, O→Q, U→W, S→U, E→G ⇒ JQWUG."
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
              "explanation": "South → left (East) → right (South) → right (West)."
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
              "explanation": "11 m west and 11 m east cancel out; net distance = 5 m south."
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
              "explanation": "Kavita is the mother of Pooja's father Ramesh ⇒ Kavita is Pooja's grandmother."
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
              "explanation": "Arun's father's mother is Arun's grandmother."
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
              "explanation": "Largest share (5 parts) = ₹450 ⇒ 1 part = ₹90. Total (2+3+5 = 10 parts) = ₹900."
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
              "explanation": "SP = 1500 × (1 − 0.12) = 1500 × 0.88 = ₹1,320."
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
              "explanation": "Diagonal = √(15² + 8²) = √(225 + 64) = √289 = 17 cm."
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
              "explanation": "Work done = 5/20 = 1/4. Remaining = 1 − 1/4 = 3/4."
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
              "explanation": "Time = Distance / Speed = 210 / 70 = 3 hours."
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
              "explanation": "Average speed for equal distances = 2ab/(a+b) = (2×30×60)/(30+60) = 3600/90 = 40 km/h."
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
              "explanation": "Middle (3rd) of 5 consecutive even numbers is 26 ⇒ numbers are 22, 24, 26, 28, 30. Largest = 30."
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
              "explanation": "P(purple) = 5 / (7 + 5) = 5/12."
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
              "explanation": "Some students are athletes and all athletes exercise daily ⇒ some students exercise daily (I follows)."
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
              "explanation": "Shift +1 each letter: W→X, I→J, N→O, D→E ⇒ XJOE."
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
              "explanation": "M is sister of N and N is son of T ⇒ M is T's daughter."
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
              "explanation": "6 km north and 6 km south cancel; person ends up 8 km east of start."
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
              "explanation": "15% of 2,400 = 0.15 × 2400 = 360 households."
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
              "explanation": "SP = 40 × 18 = ₹720. Profit = 720 − 600 = ₹120."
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
              "explanation": "Rate = (SI × 100) / (P × T) = (375 × 100) / (2500 × 3) = 37500 / 7500 = 5%."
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
              "explanation": "Upstream speed = Still water − Stream = 12 − 3 = 9 km/h."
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
              "explanation": "Per machine = 450 / 9 = 50 units. For 12 machines = 12 × 50 = 600 units."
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
              "explanation": "Multiples of 4 in 1..12: {4, 8, 12} = 3 numbers. Probability = 3/12 = 1/4."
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
              "explanation": "All roses are plants and no plant is plastic ⇒ no rose is made of plastic (I follows)."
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
              "explanation": "Shift −1 each letter: M→L, A→Z, N→M, G→F, O→N ⇒ LZMFN."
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
              "explanation": "From line chart: 2021=45, 2022=54, 2023=48, 2024=72. Greatest is 2024.",
              "image": "/images/aptitude/set-b-line-chart.png",
              "imageCaption": "Year-wise Revenue"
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
              "explanation": "Increase from 2021 to 2022 = 54 − 45 = ₹9 lakh.",
              "image": "/images/aptitude/set-b-line-chart.png",
              "imageCaption": "Year-wise Revenue"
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
              "explanation": "Average = (45 + 54 + 48 + 72) / 4 = 219 / 4 = ₹54.75 lakh.",
              "image": "/images/aptitude/set-b-line-chart.png",
              "imageCaption": "Year-wise Revenue"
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
              "explanation": "% rise 2023→2024 = ((72 − 48) / 48) × 100 = (24 / 48) × 100 = 50%.",
              "image": "/images/aptitude/set-b-line-chart.png",
              "imageCaption": "Year-wise Revenue"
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
              "explanation": "Revenue dropped from 54 (2022) to 48 (2023) in 2023.",
              "image": "/images/aptitude/set-b-line-chart.png",
              "imageCaption": "Year-wise Revenue"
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
              "explanation": "From bar chart: A=32, B=24, C=40, D=28, E=36. Maximum is Team C (40).",
              "image": "/images/aptitude/set-b-bar-chart.png",
              "imageCaption": "Units Processed by Teams"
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
              "explanation": "Team B (24) + Team E (36) = 60 units.",
              "image": "/images/aptitude/set-b-bar-chart.png",
              "imageCaption": "Units Processed by Teams"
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
              "explanation": "Highest (40) − Lowest (24) = 16 units.",
              "image": "/images/aptitude/set-b-bar-chart.png",
              "imageCaption": "Units Processed by Teams"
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
              "explanation": "Average = (32 + 24 + 40 + 28 + 36) / 5 = 160 / 5 = 32.",
              "image": "/images/aptitude/set-b-bar-chart.png",
              "imageCaption": "Units Processed by Teams"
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
              "explanation": "Team E (36) − Team B (24) = 12 units.",
              "image": "/images/aptitude/set-b-bar-chart.png",
              "imageCaption": "Units Processed by Teams"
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
              "explanation": "One-fourth = 25%. Both Food (25%) and Travel (25%) individually represent 25% of total.",
              "image": "/images/aptitude/set-b-pie-chart.png",
              "imageCaption": "Monthly Spending Distribution"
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
              "explanation": "Rent = 30% of ₹32,000 = ₹9,600.",
              "image": "/images/aptitude/set-b-pie-chart.png",
              "imageCaption": "Monthly Spending Distribution"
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
              "explanation": "Food (25%) + Travel (25%) = 50%.",
              "image": "/images/aptitude/set-b-pie-chart.png",
              "imageCaption": "Monthly Spending Distribution"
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
              "explanation": "Other = 20% of 360° = 0.20 × 360° = 72°.",
              "image": "/images/aptitude/set-b-pie-chart.png",
              "imageCaption": "Monthly Spending Distribution"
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
              "explanation": "Travel (25%) = ₹8,000 ⇒ Total = 8000 × 4 = ₹32,000.",
              "image": "/images/aptitude/set-b-pie-chart.png",
              "imageCaption": "Monthly Spending Distribution"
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
              "explanation": "From table: Mon=85, Tue=110, Wed=95, Thu=130. Most on Thursday."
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
              "explanation": "Mon (85) + Wed (95) = 180 visitors."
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
              "explanation": "Average = (85 + 110 + 95 + 130) / 4 = 420 / 4 = 105."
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
              "explanation": "Thursday (130) − Monday (85) = 45 visitors."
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
              "explanation": "Ratio Tue:Thu = 110:130 = 11:13."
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
              "explanation": "Net change = +10 − 10 − (10×10)/100 = −1% (1% decrease)."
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
              "explanation": "Girls = 64 × 3 / (5 + 3) = 64 × 3/8 = 24."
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
              "explanation": "1 pen = 180 / 12 = ₹15 ⇒ 10 pens = ₹150."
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
              "explanation": "Sum of 5 = 80. After removing 20, sum = 60. Average = 60 / 4 = 15."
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
              "explanation": "SI = (1500 × 8 × 2)/100 = ₹240. Total = 1500 + 240 = ₹1,740."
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
              "explanation": "1/12 + 1/18 = 5/36 ⇒ Time = 36/5 = 7.2 days."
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
              "explanation": "150 / 10 = 15 m/s = 15 × 18/5 = 54 km/h."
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
              "explanation": "Remaining 1/3 = 30 km ⇒ Total = 90 km."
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
              "explanation": "4 / (4 + 6) = 4/10 = 2/5."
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
              "explanation": "Pairs with sum 8: (2,6),(3,5),(4,4),(5,3),(6,2) = 5/36."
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
              "explanation": "All doctors ⊂ graduates ⊂ educated ⇒ All doctors are educated (Only I follows)."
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
              "explanation": "If the library is closed on Sunday, students cannot borrow books on Sunday."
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
              "explanation": "Some athletes are students and all students are disciplined ⇒ I follows."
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
              "explanation": "Order from left to right: A, C, B, D, E ⇒ Middle is B."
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
              "explanation": "Shift +1 each letter: TRAIN → USBJO."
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
              "explanation": "Shift −1 each letter: HOUSE → GNTRD."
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
              "explanation": "West + 90° clockwise = North; North + 180° anticlockwise = South."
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
              "explanation": "8 m north and 8 m south cancel out ⇒ 6 m west of start."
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
              "explanation": "Karan is brother of Dev's mother Meera ⇒ Uncle."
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
              "explanation": "Only daughter of Nisha's mother = Nisha ⇒ man is Nisha's Brother."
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
              "explanation": "Largest share (5 parts) = ₹450 ⇒ 1 part = ₹90. Total (2+3+5 = 10 parts) = ₹900."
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
              "explanation": "SP = 1500 × (1 − 0.12) = 1500 × 0.88 = ₹1,320."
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
              "explanation": "Diagonal = √(15² + 8²) = √(225 + 64) = √289 = 17 cm."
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
              "explanation": "Work done = 5/20 = 1/4. Remaining = 1 − 1/4 = 3/4."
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
              "explanation": "Time = Distance / Speed = 210 / 70 = 3 hours."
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
              "explanation": "Average speed for equal distances = 2ab/(a+b) = (2×30×60)/(30+60) = 3600/90 = 40 km/h."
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
              "explanation": "Middle (3rd) of 5 consecutive even numbers is 26 ⇒ numbers are 22, 24, 26, 28, 30. Largest = 30."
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
              "explanation": "P(purple) = 5 / (7 + 5) = 5/12."
            },
            {
              "id": "apt-set-3-q29",
              "number": 29,
              "topic": "Aptitude Questions (1–40)",
              "question": "Statements: All athletes exercise daily. Some students are athletes. Conclusions: I. Some students exercise daily. II. All students exercise daily.",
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
              "explanation": "Some students are athletes and all athletes exercise daily ⇒ some students exercise daily (I follows)."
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
              "explanation": "Shift +1 each letter: W→X, I→J, N→O, D→E ⇒ XJOE."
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
              "explanation": "M is sister of N and N is son of T ⇒ M is T's daughter."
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
              "explanation": "6 km north and 6 km south cancel; person ends up 8 km east of start."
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
              "explanation": "15% of 2,400 = 0.15 × 2400 = 360 households."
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
              "explanation": "SP = 40 × 18 = ₹720. Profit = 720 − 600 = ₹120."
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
              "explanation": "Rate = (SI × 100) / (P × T) = (375 × 100) / (2500 × 3) = 37500 / 7500 = 5%."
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
              "explanation": "Upstream speed = Still water − Stream = 12 − 3 = 9 km/h."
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
              "explanation": "Per machine = 450 / 9 = 50 units. For 12 machines = 12 × 50 = 600 units."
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
              "explanation": "Multiples of 4 in 1..12: {4, 8, 12} = 3 numbers. Probability = 3/12 = 1/4."
            },
            {
              "id": "apt-set-3-q39",
              "number": 39,
              "topic": "Aptitude Questions (1–40)",
              "question": "Statements: All roses are plants. No plant is made of plastic. Conclusions: I. No rose is made of plastic. II. Some plastic objects are roses.",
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
              "explanation": "All roses are plants and no plant is plastic ⇒ no rose is made of plastic (I follows)."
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
              "explanation": "Shift −1 each letter: M→L, A→Z, N→M, G→F, O→N ⇒ LZMFN."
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
              "explanation": "2021=40, 2022=55 ⇒ Increase = 55 − 40 = 15 thousand units.",
              "image": "/images/aptitude/setc-line-chart.png",
              "imageCaption": "Annual Production of a Factory"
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
              "explanation": "2022 (55) + 2023 (50) = 105 thousand units.",
              "image": "/images/aptitude/setc-line-chart.png",
              "imageCaption": "Annual Production of a Factory"
            },
            {
              "id": "apt-set-3-q43",
              "number": 43,
              "topic": "Section B – Data Interpretation (41–45)",
              "question": "What was the average production over the four years?",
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
              "explanation": "Average = (40 + 55 + 50 + 70) / 4 = 215 / 4 = 53.75 thousand units.",
              "image": "/images/aptitude/setc-line-chart.png",
              "imageCaption": "Annual Production of a Factory"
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
              "explanation": "Ratio 2021 : 2024 = 40 : 70 = 4 : 7.",
              "image": "/images/aptitude/setc-line-chart.png",
              "imageCaption": "Annual Production of a Factory"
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
              "explanation": "Production decreased from 55 (2022) to 50 (2023) in 2023.",
              "image": "/images/aptitude/setc-line-chart.png",
              "imageCaption": "Annual Production of a Factory"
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
              "explanation": "Teams: A=24, B=30, C=18, D=36, E=27. Second-highest = Team B (30).",
              "image": "/images/aptitude/setc-bar-chart.png",
              "imageCaption": "Units Processed by Five Teams"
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
              "explanation": "Team A (24) + Team C (18) = 42 units.",
              "image": "/images/aptitude/setc-bar-chart.png",
              "imageCaption": "Units Processed by Five Teams"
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
              "explanation": "Total = 24 + 30 + 18 + 36 + 27 = 135 units.",
              "image": "/images/aptitude/setc-bar-chart.png",
              "imageCaption": "Units Processed by Five Teams"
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
              "explanation": "Highest (36) − Lowest (18) = 18 units.",
              "image": "/images/aptitude/setc-bar-chart.png",
              "imageCaption": "Units Processed by Five Teams"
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
              "explanation": "Team D (36) − Team E (27) = 9 units.",
              "image": "/images/aptitude/setc-bar-chart.png",
              "imageCaption": "Units Processed by Five Teams"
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
              "explanation": "Rent (25%) + Education (10%) = 35%.",
              "image": "/images/aptitude/setc-pie-chart.png",
              "imageCaption": "Monthly Expenses of a Student"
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
              "explanation": "Travel = 20% of ₹24,000 = ₹4,800.",
              "image": "/images/aptitude/setc-pie-chart.png",
              "imageCaption": "Monthly Expenses of a Student"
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
              "explanation": "Food (35%) − Travel (20%) = 15 percentage points.",
              "image": "/images/aptitude/setc-pie-chart.png",
              "imageCaption": "Monthly Expenses of a Student"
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
              "explanation": "Rent = 25% of 360° = 90°.",
              "image": "/images/aptitude/setc-pie-chart.png",
              "imageCaption": "Monthly Expenses of a Student"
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
              "explanation": "Education (10%) + Others (10%) = 20%.",
              "image": "/images/aptitude/setc-pie-chart.png",
              "imageCaption": "Monthly Expenses of a Student"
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
              "explanation": "Q2 (140) + Q4 (180) = 320 orders.",
              "image": "/images/aptitude/setc-data-table.png",
              "imageCaption": "Quarterly Orders Received by a Shop"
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
              "explanation": "Q4 (180) − Q3 (130) = 50 orders.",
              "image": "/images/aptitude/setc-data-table.png",
              "imageCaption": "Quarterly Orders Received by a Shop"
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
              "explanation": "Average = (110 + 140 + 130 + 180) / 4 = 560 / 4 = 140.",
              "image": "/images/aptitude/setc-data-table.png",
              "imageCaption": "Quarterly Orders Received by a Shop"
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
              "explanation": "Ratio Q2 : Q3 = 140 : 130 = 14 : 13.",
              "image": "/images/aptitude/setc-data-table.png",
              "imageCaption": "Quarterly Orders Received by a Shop"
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
              "explanation": "Q4 (180) − Q1 (110) = 70 orders.",
              "image": "/images/aptitude/setc-data-table.png",
              "imageCaption": "Quarterly Orders Received by a Shop"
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
