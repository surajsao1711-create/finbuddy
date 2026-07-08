export interface AiResponse {
  triggers: string[];
  response: string;
}

export const aiResponses: AiResponse[] = [
  {
    triggers: ["how much", "spend", "spent", "spending"],
    response: "Based on your July data, you've spent ₹34,200 so far this month. That's 12% less than June! 🎉\n\nTop categories:\n• Food & Dining: ₹8,400 (24%)\n• Shopping: ₹6,500 (19%)\n• Transport: ₹3,200 (9%)\n\nYou're well within your monthly budget of ₹55,000. Keep it up!",
  },
  {
    triggers: ["save", "saving", "savings"],
    response: "Here are my top savings suggestions for you:\n\n1. **Switch to annual Spotify** — Save ₹350/year\n2. **Cook 3 meals/week** — Save ₹4,800/month on food\n3. **Use public transport twice/week** — Save ₹2,400/month\n4. **Cancel unused iCloud storage** — Save ₹75/month\n\nTotal potential savings: **₹7,625/month** 💰\n\nWant me to set up any of these as challenges?",
  },
  {
    triggers: ["food", "restaurant", "eating", "order"],
    response: "Your food spending breakdown this month:\n\n🍕 Swiggy/Zomato: ₹4,200 (12 orders)\n☕ Coffee shops: ₹2,100 (7 visits)\n🍱 Restaurants: ₹1,800 (3 dine-outs)\n🛒 Groceries: ₹4,200 (BigBasket + Blinkit)\n\nYour average order value is ₹350. That's dropped from ₹420 last month!\n\nTip: You order most on Wednesdays and Fridays. Setting a \"home-cook\" reminder for those days could save ₹3,000/month.",
  },
  {
    triggers: ["budget", "create", "plan", "travel"],
    response: "Let me help you create a travel budget! ✈️\n\nBased on your past trips and current savings rate, here's my suggestion:\n\n📋 **Smart Travel Budget Template:**\n• Flights: 30% of total\n• Accommodation: 25%\n• Food & Activities: 30%\n• Emergency Buffer: 15%\n\nFor your Bali trip (₹1.5L target), you're at ₹87K saved. At your current rate of ₹12K/month, you'll reach it by November! 🎯\n\nWant me to create a detailed day-by-day budget?",
  },
  {
    triggers: ["split", "bill", "divide", "share"],
    response: "I can help you split that bill! Here's what I see:\n\n📊 **Your Pending Splits:**\n• Rahul owes you: ₹1,250\n• You owe Rohit: ₹3,400\n• Akash owes you: ₹2,100\n\n**Net position:** You're owed ₹950 overall\n\nTo create a new split, just tell me:\n1. What's the total amount?\n2. Who's involved?\n3. Split equally or custom?\n\nI'll handle the rest! 🤝",
  },
  {
    triggers: ["subscription", "cancel", "recurring"],
    response: "Here's your subscription audit:\n\n✅ **Active Subscriptions (₹4,186/month):**\n• Spotify Premium: ₹119\n• YouTube Premium: ₹149\n• ChatGPT Plus: ₹1,650\n• Hotstar: ₹299\n• iCloud 50GB: ₹75\n• Notion: ₹640\n• GitHub Pro: ₹620\n• Cult.fit: ₹634\n\n⚠️ **Unused in 30+ days:**\n• Hotstar (last watched 45 days ago)\n• iCloud (using only 12GB of 50GB)\n\n💡 Cancelling these 2 could save ₹374/month (₹4,488/year).\n\nShall I remind you before next renewal?",
  },
  {
    triggers: ["hello", "hi", "hey", "sup"],
    response: "Hey Ankit! 👋 I'm your FinBuddy AI. Here's your quick snapshot:\n\n💰 Monthly spend so far: ₹34,200\n🔥 Streak: 27 days\n🎯 Active goals: 5\n📊 Budget status: On track!\n\nWhat would you like to know? I can help with:\n• Spending analysis\n• Savings tips\n• Bill splitting\n• Budget planning\n• Subscription management",
  },
  {
    triggers: ["invest", "stock", "mutual fund", "sip"],
    response: "Based on your financial profile, here are my investment insights:\n\n📈 **Your Portfolio Progress:**\n• Target: ₹5,00,000\n• Current: ₹1,80,000 (36%)\n• Monthly SIP potential: ₹15,000\n\n💡 **Suggestions:**\n1. Increase SIP by ₹3,000 — reach goal 4 months earlier\n2. Your risk tolerance allows for 70:30 equity:debt split\n3. Consider index funds for the additional amount\n\n⚡ At current rate, you'll hit ₹5L by March 2027.\nWith the ₹3K increase: January 2027!\n\n*Note: This is informational only, not financial advice.*",
  },
  {
    triggers: ["streak", "habit", "track", "daily"],
    response: "Your habit tracking is 🔥!\n\n📊 **27-Day Streak Stats:**\n• Expenses logged: 94\n• Average daily entries: 3.5\n• Most consistent time: 9 PM\n• XP earned from tracking: 2,700\n\n🏆 **Milestones:**\n✅ 7 days — Beginner Tracker\n✅ 14 days — Consistent Carl\n✅ 21 days — Habit Formed!\n🔲 30 days — Master Tracker (3 days away!)\n\nKeep going! The 30-day badge comes with 1,000 bonus coins! 🪙",
  },
  {
    triggers: ["compare", "versus", "vs", "month"],
    response: "Here's your month-over-month comparison:\n\n📊 **June vs July (so far):**\n\n| Category | June | July | Change |\n|----------|------|------|--------|\n| Food | ₹11,200 | ₹8,400 | -25% ✅ |\n| Transport | ₹4,800 | ₹3,200 | -33% ✅ |\n| Shopping | ₹9,200 | ₹6,500 | -29% ✅ |\n| Bills | ₹5,400 | ₹5,400 | 0% |\n\n🎯 **Overall:** 18% reduction in spending!\n\nYou're improving across the board. The \"Cook at Home\" challenge seems to be working! 💪",
  },
];

export const suggestedPrompts = [
  "How much did I spend this month?",
  "How can I save more money?",
  "Show my food expenses",
  "Create a travel budget",
  "Split a bill with friends",
  "What subscriptions can I cancel?",
  "Compare this month vs last",
  "Show my investment progress",
];

export function getAiResponse(userMessage: string): string {
  const lowerMessage = userMessage.toLowerCase();
  
  for (const response of aiResponses) {
    if (response.triggers.some(trigger => lowerMessage.includes(trigger))) {
      return response.response;
    }
  }
  
  return "That's a great question! Let me analyze your financial data...\n\nBased on your spending patterns and goals, here's what I think:\n\n1. You're generally on track with your budget\n2. Your savings rate of 38% is above average\n3. Consider reviewing your discretionary spending\n\nWould you like me to dive deeper into any specific area? I can analyze categories, compare months, or suggest optimization strategies! 📊";
}
