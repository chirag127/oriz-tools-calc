export type ToolId = 'percentage' | 'age' | 'date-difference' | 'bmi' | 'scientific' | 'cgpa' | 'fuel-cost' | 'livestock-vaccination' | 'feed-calculator' | 'dairy-profit'

export interface CalcTool {
  id: ToolId
  name: string
  title: string
  tagline: string
  description: string
  steps: { title: string; text: string }[]
  faqs: { question: string; answer: string }[]
  related: ToolId[]
}

export const BASE = '/tools/calc/'
export const toolHref = (id: ToolId) => `${BASE}${id}/`

export const TOOLS: CalcTool[] = [
  {
    id: 'percentage',
    name: 'Percentage Calculator',
    title: 'Percentage Calculator: percent of, percent change, what percent',
    tagline: 'Find a percent of a number, what percent one number is of another, and percent change.',
    description: 'Free percentage calculator. Work out percent of a number, what percent X is of Y, percent increase or decrease. Runs in your browser.',
    steps: [
      { title: 'Pick a question', text: 'Choose percent of, what percent, change, or add and subtract a percent.' },
      { title: 'Enter two numbers', text: 'Type the numbers. The answer updates as you type.' },
      { title: 'Read the answer', text: 'The result is shown with a short sentence that explains it.' },
    ],
    faqs: [
      { question: 'How do I find 20% of 150?', answer: 'Multiply 150 by 20 and divide by 100. The answer is 30.' },
      { question: 'How is percent change worked out?', answer: 'Subtract the old value from the new value, divide by the old value, then multiply by 100.' },
      { question: 'What if the starting value is zero?', answer: 'Percent change from zero is undefined, so the tool shows a message instead of a number.' },
      { question: 'Does this tool upload my numbers?', answer: 'No. All math runs in your browser and nothing is sent anywhere.' },
    ],
    related: ['scientific', 'date-difference', 'bmi', 'cgpa'],
  },
  {
    id: 'age',
    name: 'Age Calculator',
    title: 'Age Calculator: exact age in years, months and days',
    tagline: 'Enter a date of birth to see your exact age and the days until your next birthday.',
    description: 'Free age calculator. Get exact age in years, months, days, weeks and total days, plus days to the next birthday. Runs in your browser.',
    steps: [
      { title: 'Enter a birth date', text: 'Pick the date of birth from the date field.' },
      { title: 'Choose the as-of date', text: 'It starts as today. Change it to find age on any other day.' },
      { title: 'Read the result', text: 'See age in years, months and days, plus totals and the next birthday.' },
    ],
    faqs: [
      { question: 'How is age counted?', answer: 'Full years first, then full months, then the remaining days, using the real length of each month.' },
      { question: 'What about a 29 February birthday?', answer: 'In years that are not leap years, the birthday is counted on 28 February.' },
      { question: 'Can I find age on a past or future date?', answer: 'Yes. Change the as-of date to any day after the birth date.' },
      { question: 'Is my birth date stored?', answer: 'No. It stays in your browser and is not sent or saved.' },
    ],
    related: ['date-difference', 'bmi', 'percentage', 'cgpa'],
  },
  {
    id: 'date-difference',
    name: 'Date Difference Calculator',
    title: 'Date Difference Calculator: days between two dates',
    tagline: 'Count the years, months, weeks and days between two dates, or add days to a date.',
    description: 'Free date difference calculator. Find the days, weeks, months and years between two dates, or add and subtract days. Runs in your browser.',
    steps: [
      { title: 'Enter two dates', text: 'Pick a start date and an end date.' },
      { title: 'Read the span', text: 'See years, months and days, plus the total in days and weeks.' },
      { title: 'Add days if needed', text: 'Use the second box to add or subtract days from the start date.' },
    ],
    faqs: [
      { question: 'Are both end dates counted?', answer: 'No. The result is the gap between the dates, so 1 Jan to 2 Jan is 1 day.' },
      { question: 'What if the start date is after the end date?', answer: 'The tool still shows the gap and tells you the dates were in reverse order.' },
      { question: 'Does it handle leap years?', answer: 'Yes. It uses the real calendar, including 29 February.' },
      { question: 'Do time zones change the answer?', answer: 'No. Only calendar dates are used, so time zones do not shift the result.' },
    ],
    related: ['age', 'percentage', 'scientific', 'fuel-cost'],
  },
  {
    id: 'bmi',
    name: 'BMI Calculator',
    title: 'BMI Calculator: body mass index with metric and imperial units',
    tagline: 'Work out your body mass index and see the healthy weight range for your height.',
    description: 'Free BMI calculator in metric and imperial units. See your BMI, the WHO category and a healthy weight range. Runs in your browser.',
    steps: [
      { title: 'Choose units', text: 'Pick metric (kg and cm) or imperial (lb, feet and inches).' },
      { title: 'Enter weight and height', text: 'Type your numbers. The result updates as you type.' },
      { title: 'Read the category', text: 'See your BMI, its WHO category and the weight range for your height.' },
    ],
    faqs: [
      { question: 'How is BMI calculated?', answer: 'Weight in kilograms divided by height in metres squared.' },
      { question: 'What are the BMI categories?', answer: 'Under 18.5 is underweight, 18.5 to 24.9 is normal, 25 to 29.9 is overweight, and 30 or more is obese.' },
      { question: 'Is BMI a medical diagnosis?', answer: 'No. It is a rough screening number. It ignores muscle, age and body shape. Ask a doctor for advice.' },
      { question: 'Does it work for children?', answer: 'No. These categories are for adults. Children use age and sex based charts.' },
    ],
    related: ['age', 'percentage', 'fuel-cost', 'scientific'],
  },
  {
    id: 'scientific',
    name: 'Scientific Calculator',
    title: 'Scientific Calculator: trig, logs, powers and factorials online',
    tagline: 'Type an expression or use the keys. Supports trig, logs, roots, powers and factorials.',
    description: 'Free online scientific calculator with sin, cos, tan, log, ln, square root, powers, factorial and degree or radian mode. Runs in your browser.',
    steps: [
      { title: 'Type or tap', text: 'Type an expression like sin(30)+2^3, or tap the keys.' },
      { title: 'Pick an angle mode', text: 'Choose degrees or radians for the trig functions.' },
      { title: 'Press Enter', text: 'The answer shows below. Past results are kept in the list.' },
    ],
    faqs: [
      { question: 'Which functions are supported?', answer: 'sin, cos, tan, asin, acos, atan, ln, log, sqrt, cbrt, abs, exp, plus pi, e, powers (^), factorial (!) and percent (%).' },
      { question: 'Is it safe to type any expression?', answer: 'Yes. The tool uses its own parser and never runs your text as code.' },
      { question: 'Why do I see 0.3 and not 0.30000000000000004?', answer: 'Results are rounded to 12 significant digits to hide floating point noise.' },
      { question: 'Is there a limit for factorial?', answer: 'Factorial works for whole numbers from 0 to 170. Larger values overflow.' },
    ],
    related: ['percentage', 'bmi', 'cgpa', 'date-difference'],
  },
  {
    id: 'cgpa',
    name: 'CGPA to Percentage Calculator',
    title: 'CGPA to Percentage Calculator (CBSE 9.5 and custom)',
    tagline: 'Convert CGPA to percent and back, or find your credit-weighted CGPA across semesters.',
    description: 'Free CGPA to percentage calculator using the CBSE 9.5 rule or your own multiplier, plus a credit-weighted CGPA calculator. Runs in your browser.',
    steps: [
      { title: 'Choose a mode', text: 'Convert CGPA to percent, percent to CGPA, or add up semesters.' },
      { title: 'Enter your numbers', text: 'Use the CBSE multiplier of 9.5 or type your own.' },
      { title: 'Read the result', text: 'The answer updates as you type.' },
    ],
    faqs: [
      { question: 'How do I convert CGPA to percentage?', answer: 'Under the CBSE rule, multiply CGPA by 9.5. A CGPA of 8.4 is 79.8 percent.' },
      { question: 'Does every university use 9.5?', answer: 'No. Many use their own formula. Change the multiplier to match your university.' },
      { question: 'How is a weighted CGPA found?', answer: 'Multiply each semester GPA by its credits, add them up, then divide by the total credits.' },
      { question: 'Is this an official result?', answer: 'No. Always check your university rules for the official conversion.' },
    ],
    related: ['percentage', 'scientific', 'age', 'bmi'],
  },
  {
    id: 'fuel-cost',
    name: 'Fuel Cost Calculator',
    title: 'Fuel Cost Calculator: trip cost from distance and mileage',
    tagline: 'Estimate fuel needed and trip cost from distance, mileage and fuel price.',
    description: 'Free fuel cost calculator. Enter distance, mileage (km per litre or litres per 100 km) and price to get litres and trip cost. Runs in your browser.',
    steps: [
      { title: 'Enter the distance', text: 'Type the trip distance in kilometres. Tick round trip to double it.' },
      { title: 'Enter mileage and price', text: 'Pick km per litre or litres per 100 km, then type the fuel price per litre.' },
      { title: 'Read the cost', text: 'See litres needed, total cost and cost per kilometre.' },
    ],
    faqs: [
      { question: 'What is km per litre?', answer: 'How many kilometres your vehicle travels on one litre of fuel. Higher is better.' },
      { question: 'What is litres per 100 km?', answer: 'How many litres your vehicle uses to travel 100 km. Lower is better.' },
      { question: 'Which currency does it use?', answer: 'Any. The cost is in the same currency as the price you type.' },
      { question: 'How accurate is the estimate?', answer: 'It depends on your mileage figure. Traffic, load and speed change real mileage.' },
    ],
    related: ['percentage', 'date-difference', 'scientific', 'bmi'],
  },
  {
    id: 'livestock-vaccination',
    name: 'Livestock Vaccination Calendar',
    title: 'Livestock Vaccination Calendar: cattle, goat and poultry schedule',
    tagline: 'Turn a birth or hatch date into a dated vaccination calendar for cattle, goats and poultry.',
    description: 'Free livestock vaccination calendar for cattle, goat, layer and broiler. Dates come from ICAR-IVRI and state schedules, with sources. Not veterinary advice.',
    steps: [
      { title: 'Pick the animal', text: 'Choose cattle, goat, poultry layer or poultry broiler.' },
      { title: 'Enter the date', text: 'Type the date of birth or hatch date.' },
      { title: 'Read the calendar', text: 'See each dose, booster and repeat date, with its source and status.' },
    ],
    faqs: [
      { question: 'Where do the ages come from?', answer: 'From ICAR-IVRI, the Meghalaya animal husbandry department and DAHD. Each row links to its source.' },
      { question: 'Why does a row say not found?', answer: 'No official age was read in the sources used. The tool shows no number instead of guessing.' },
      { question: 'Is this veterinary advice?', answer: 'No. Schedules differ by vaccine, state and local disease risk. Ask your local veterinarian before you vaccinate.' },
      { question: 'Is my data uploaded?', answer: 'No. Dates stay in your browser.' },
    ],
    related: ['feed-calculator', 'dairy-profit', 'date-difference', 'age'],
  },
  {
    id: 'feed-calculator',
    name: 'Livestock Feed Calculator',
    title: 'Livestock Feed Calculator: daily ration for dairy cow and buffalo',
    tagline: 'Estimate daily concentrate, green and dry fodder and feed cost from NDDB guidelines.',
    description: 'Free feed calculator for dairy cows and buffaloes using NDDB guidelines. Daily concentrate, fodder, dry matter intake and cost. Not veterinary advice.',
    steps: [
      { title: 'Pick the animal', text: 'Choose cow or buffalo. Goat and poultry have no official figure in the sources used.' },
      { title: 'Enter weight and milk', text: 'Type body weight in kg and milk per day in litres.' },
      { title: 'Add prices if you like', text: 'Type feed prices per kg to see the daily cost.' },
    ],
    faqs: [
      { question: 'Which figures are used?', answer: 'NDDB: 400 g concentrate per litre for cows, 500 g for buffaloes, 15 to 20 kg green and 6 kg dry fodder, and 1.5 to 2.5 kg maintenance concentrate.' },
      { question: 'Why are there no goat or poultry numbers?', answer: 'No official daily figure was found in the sources used, so the tool shows none.' },
      { question: 'Is this a full ration?', answer: 'No. NDDB advises balancing the ration for each animal. Ask a nutritionist or veterinarian.' },
      { question: 'Is this veterinary advice?', answer: 'No. It is general information from public sources.' },
    ],
    related: ['dairy-profit', 'livestock-vaccination', 'percentage', 'fuel-cost'],
  },
  {
    id: 'dairy-profit',
    name: 'Dairy Profit Calculator',
    title: 'Dairy Profit Calculator: milk income, feed cost and margin',
    tagline: 'Work out yearly profit, margin and break-even milk price for a small dairy.',
    description: 'Free dairy profit calculator. Enter animals, milk yield, price and costs to see profit, margin and break-even milk price. Runs in your browser.',
    steps: [
      { title: 'Enter herd and milk', text: 'Type the number of milking animals, litres per day, milking days and milk price.' },
      { title: 'Enter costs', text: 'Type feed, other daily cost and yearly cost per animal.' },
      { title: 'Read the profit', text: 'See yearly and monthly profit, margin and the break-even price per litre.' },
    ],
    faqs: [
      { question: 'What is the break-even price?', answer: 'Total yearly cost divided by litres sold. A milk price below it loses money.' },
      { question: 'Are the default numbers real?', answer: 'No. They are only examples. Use your own numbers.' },
      { question: 'Does it count dry animals and calves?', answer: 'Not directly. Add their feed to the other cost, or lower the milking days.' },
      { question: 'Is my data uploaded?', answer: 'No. Everything stays in your browser.' },
    ],
    related: ['feed-calculator', 'livestock-vaccination', 'percentage', 'fuel-cost'],
  },
]

/** Sidebar and home page groups. Livestock tools sit in their own group. */
export const LIVESTOCK_IDS: readonly ToolId[] = ['livestock-vaccination', 'feed-calculator', 'dairy-profit']
export const TOOL_GROUPS: { label: string; title: string; tools: CalcTool[] }[] = [
  { label: 'Everyday', title: 'Everyday calculators', tools: TOOLS.filter((t) => !LIVESTOCK_IDS.includes(t.id)) },
  { label: 'Livestock', title: 'Livestock calculators', tools: TOOLS.filter((t) => LIVESTOCK_IDS.includes(t.id)) },
]

export const byId = (id: string): CalcTool | undefined => TOOLS.find((t) => t.id === id)
