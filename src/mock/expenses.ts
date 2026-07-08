import { Expense, ExpenseCategory } from "@/types";

const merchants: Record<ExpenseCategory, string[]> = {
  food: ["Swiggy", "Zomato", "Domino's", "McDonald's", "Biryani Blues", "Haldiram's", "Subway", "KFC", "Pizza Hut", "Barbeque Nation"],
  fuel: ["HP Petrol Pump", "Indian Oil", "Bharat Petroleum", "Shell", "Reliance Fuel"],
  rent: ["Flat Rent", "Parking Rent", "Storage Rent"],
  shopping: ["Amazon", "Flipkart", "Myntra", "Ajio", "Decathlon", "Reliance Digital", "Croma", "Nike", "H&M", "Zara"],
  travel: ["Uber", "Ola", "Rapido", "IRCTC", "MakeMyTrip", "RedBus", "Metro Card", "IndiGo", "Vistara"],
  movies: ["PVR Cinemas", "INOX", "BookMyShow", "Netflix", "Amazon Prime"],
  subscriptions: ["Spotify", "YouTube Premium", "Hotstar", "ChatGPT Plus", "iCloud", "Notion", "Figma", "GitHub Pro"],
  coffee: ["Starbucks", "Blue Tokai", "Third Wave", "Chaayos", "Café Coffee Day"],
  salary: ["TechCorp India Pvt Ltd"],
  bills: ["Airtel", "Jio", "Electricity Board", "Water Bill", "Maintenance", "Insurance Premium"],
  medical: ["Apollo Pharmacy", "PharmEasy", "Practo", "Dr. Sharma Clinic", "Lenskart"],
  entertainment: ["Spotify", "Gaming", "Concert Tickets", "Amusement Park", "Bowling Alley"],
  groceries: ["BigBasket", "Blinkit", "Zepto", "D-Mart", "More Supermarket", "Nature's Basket"],
  fitness: ["Cult.fit", "Gold's Gym", "Protein Powder", "Sports Shoes", "Yoga Studio"],
  education: ["Udemy", "Coursera", "Books", "Workshop Fee", "Conference Ticket"],
};

const locations: string[] = [
  "Koramangala, Bangalore",
  "Indiranagar, Bangalore",
  "HSR Layout, Bangalore",
  "Whitefield, Bangalore",
  "Electronic City, Bangalore",
  "MG Road, Bangalore",
  "Marathahalli, Bangalore",
  "JP Nagar, Bangalore",
  "Jayanagar, Bangalore",
  "Bannerghatta Road, Bangalore",
];

const paymentMethods: Expense["paymentMethod"][] = ["UPI", "Card", "Cash", "Wallet"];

const categoryAmountRanges: Record<ExpenseCategory, [number, number]> = {
  food: [80, 1200],
  fuel: [500, 3000],
  rent: [15000, 25000],
  shopping: [200, 8000],
  travel: [50, 5000],
  movies: [150, 800],
  subscriptions: [99, 1499],
  coffee: [150, 500],
  salary: [95000, 95000],
  bills: [200, 5000],
  medical: [100, 3000],
  entertainment: [200, 2000],
  groceries: [200, 3000],
  fitness: [500, 3000],
  education: [199, 5000],
};

const aiSummaries: string[] = [
  "Regular weekday spend, within your daily budget",
  "This is 20% less than your average in this category",
  "Weekend splurge detected! But you've earned it 🎉",
  "Smart choice! This saved you ₹200 vs your usual pick",
  "You're trending 15% lower this month. Keep it up!",
  "Subscription renewed. Consider if you're still using this.",
  "Group expense - your share has been calculated fairly",
  "Great deal! You saved ₹500 with the coupon",
  "This pushes your food budget to 80%. Be mindful!",
  "Healthy spending pattern - consistent with your goals",
];

function randomDate(daysBack: number): Date {
  const now = new Date();
  const pastDate = new Date(now.getTime() - Math.random() * daysBack * 86400000);
  pastDate.setHours(Math.floor(Math.random() * 14) + 7); // 7am to 9pm
  pastDate.setMinutes(Math.floor(Math.random() * 60));
  return pastDate;
}

function randomAmount(min: number, max: number): number {
  return Math.round((Math.random() * (max - min) + min) / 10) * 10;
}

function generateExpenses(): Expense[] {
  const categories: ExpenseCategory[] = Object.keys(merchants) as ExpenseCategory[];
  const expenses: Expense[] = [];

  // Generate salary entries (monthly)
  for (let i = 0; i < 6; i++) {
    const date = new Date(2026, 6 - i, 1);
    expenses.push({
      id: `exp_salary_${i}`,
      merchant: "TechCorp India Pvt Ltd",
      category: "salary",
      amount: 95000,
      date,
      paymentMethod: "UPI",
      location: "Electronic City, Bangalore",
      tags: ["income", "salary"],
      aiSummary: "Monthly salary credited. You're on track with your savings goals!",
      isIncome: true,
    });
  }

  // Generate rent (monthly)
  for (let i = 0; i < 6; i++) {
    const date = new Date(2026, 6 - i, 5);
    expenses.push({
      id: `exp_rent_${i}`,
      merchant: "Flat Rent",
      category: "rent",
      amount: 22000,
      date,
      paymentMethod: "UPI",
      location: "Koramangala, Bangalore",
      tags: ["fixed", "housing"],
      aiSummary: "Monthly rent paid on time. Great consistency!",
    });
  }

  // Generate 280+ varied expenses
  for (let i = 0; i < 290; i++) {
    const category = categories[Math.floor(Math.random() * categories.length)];
    if (category === "salary" || category === "rent") continue;
    
    const merchantList = merchants[category];
    const merchant = merchantList[Math.floor(Math.random() * merchantList.length)];
    const [min, max] = categoryAmountRanges[category];
    
    expenses.push({
      id: `exp_${String(i).padStart(3, "0")}`,
      merchant,
      category,
      amount: randomAmount(min, max),
      date: randomDate(180),
      paymentMethod: paymentMethods[Math.floor(Math.random() * paymentMethods.length)],
      location: locations[Math.floor(Math.random() * locations.length)],
      tags: [category],
      aiSummary: aiSummaries[Math.floor(Math.random() * aiSummaries.length)],
    });
  }

  return expenses.sort((a, b) => b.date.getTime() - a.date.getTime());
}

export const expenses: Expense[] = generateExpenses();

export function getRecentExpenses(count: number = 10): Expense[] {
  return expenses.filter(e => !e.isIncome).slice(0, count);
}

export function getMonthlySpend(): number {
  const now = new Date();
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  return expenses
    .filter(e => !e.isIncome && e.date >= startOfMonth)
    .reduce((sum, e) => sum + e.amount, 0);
}

export function getCategoryTotals(): Record<ExpenseCategory, number> {
  const now = new Date();
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  const totals = {} as Record<ExpenseCategory, number>;
  
  expenses
    .filter(e => !e.isIncome && e.date >= startOfMonth)
    .forEach(e => {
      totals[e.category] = (totals[e.category] || 0) + e.amount;
    });
  
  return totals;
}
