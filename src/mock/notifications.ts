import { Notification } from "@/types";

export const notifications: Notification[] = [
  { id: "n_001", type: "settlement", title: "Rahul settled ₹540", message: "Rahul Sharma paid you ₹540 for the dinner split", timestamp: new Date("2026-07-08T09:30:00"), read: false },
  { id: "n_002", type: "streak", title: "27-Day Streak! 🔥", message: "You've tracked expenses for 27 days straight. Keep going!", timestamp: new Date("2026-07-08T08:00:00"), read: false },
  { id: "n_003", type: "budget", title: "Trip budget hit 80%", message: "Your Euro Trip 2024 budget is at 80%. ₹49K remaining.", timestamp: new Date("2026-07-07T22:00:00"), read: false },
  { id: "n_004", type: "challenge", title: "New Challenge Unlocked!", message: "No-Spend Weekend: Skip discretionary spending for 2 days", timestamp: new Date("2026-07-07T18:00:00"), read: true },
  { id: "n_005", type: "salary", title: "Salary Credited ₹95,000", message: "TechCorp India credited your July salary. Budget updated.", timestamp: new Date("2026-07-01T10:00:00"), read: true },
  { id: "n_006", type: "goal", title: "Goal Achieved! 🎉", message: "Your Emergency Fund goal has reached ₹50,000!", timestamp: new Date("2026-07-06T16:00:00"), read: false },
  { id: "n_007", type: "friend", title: "Priya reacted 😍", message: "Priya loved your savings milestone post", timestamp: new Date("2026-07-07T14:30:00"), read: true },
  { id: "n_008", type: "ai", title: "FinBuddy Insight", message: "You spent 30% less on food this week vs last week. Great job!", timestamp: new Date("2026-07-07T20:00:00"), read: false },
  { id: "n_009", type: "subscription", title: "Subscription Reminder", message: "Spotify Premium (₹119) renews tomorrow. Still listening?", timestamp: new Date("2026-07-07T17:00:00"), read: true },
  { id: "n_010", type: "achievement", title: "Badge Unlocked: Saver Pro", message: "You saved 40% of income this month. New badge earned!", timestamp: new Date("2026-07-06T12:00:00"), read: false },
  { id: "n_011", type: "settlement", title: "You owe Rohit ₹3,400", message: "Rent and utilities for July are due. Tap to settle.", timestamp: new Date("2026-07-05T10:00:00"), read: true },
  { id: "n_012", type: "friend", title: "Akash joined FinBuddy!", message: "Your friend Akash Mehta just signed up. Add them!", timestamp: new Date("2026-07-04T11:00:00"), read: true },
  { id: "n_013", type: "budget", title: "Coffee Budget Alert ☕", message: "You've spent ₹2,100 on coffee. Monthly limit: ₹2,500.", timestamp: new Date("2026-07-06T09:00:00"), read: false },
  { id: "n_014", type: "challenge", title: "Challenge Complete! 🏆", message: "You completed 'Track Every Expense' for 7 days. +500 XP", timestamp: new Date("2026-07-05T21:00:00"), read: true },
  { id: "n_015", type: "ai", title: "Smart Savings Tip", message: "Switch your gym membership to annual. Save ₹3,600/year.", timestamp: new Date("2026-07-04T15:00:00"), read: true },
  { id: "n_016", type: "settlement", title: "Divya settled ₹780", message: "Divya Reddy paid you for the team lunch.", timestamp: new Date("2026-07-04T13:00:00"), read: true },
  { id: "n_017", type: "goal", title: "Vacation Fund +₹5,000", message: "Auto-saved ₹5,000 to your Bali Vacation fund.", timestamp: new Date("2026-07-03T10:00:00"), read: true },
  { id: "n_018", type: "streak", title: "Weekly Recap Ready", message: "Your week-in-review is ready. Total spent: ₹8,240.", timestamp: new Date("2026-07-07T09:00:00"), read: false },
  { id: "n_019", type: "achievement", title: "Level Up! Money Master 🌟", message: "You reached Level 12: Money Master. New perks unlocked!", timestamp: new Date("2026-07-02T18:00:00"), read: true },
  { id: "n_020", type: "settlement", title: "Group settled: Office Lunch", message: "All settlements cleared for Office Lunch group.", timestamp: new Date("2026-07-03T14:00:00"), read: true },
  // Generate more
  ...Array.from({ length: 80 }, (_, i) => {
    const types: Notification["type"][] = ["settlement", "streak", "budget", "challenge", "salary", "goal", "friend", "ai", "subscription", "achievement"];
    const type = types[i % types.length];
    const titles: Record<Notification["type"], string[]> = {
      settlement: ["Payment received ₹320", "Split settled", "Karan paid ₹1,200", "Group settlement done"],
      streak: ["Streak milestone!", "Keep it up!", "New record!", "7-day streak bonus"],
      budget: ["Budget update", "Category limit near", "Monthly review", "Savings on track"],
      challenge: ["New challenge!", "Challenge progress", "Almost there!", "Bonus XP available"],
      salary: ["Salary credited", "Bonus received", "Freelance payment", "Cashback credited"],
      goal: ["Goal progress", "Milestone reached", "Auto-save done", "Goal deadline near"],
      friend: ["Friend activity", "New reaction", "Shared expense", "Friend milestone"],
      ai: ["AI suggestion", "Spending pattern", "Weekly insight", "Smart tip"],
      subscription: ["Renewal notice", "Price change", "New offer", "Usage reminder"],
      achievement: ["New badge!", "XP earned", "Rank up!", "Collection complete"],
    };
    const messages: Record<Notification["type"], string[]> = {
      settlement: ["Amount has been credited to your account", "The split from last weekend is now cleared", "Tap to view full breakdown", "Everyone has settled up!"],
      streak: ["You're building great financial habits", "Your consistency is paying off", "You've beaten your previous best", "Bonus coins for maintaining your streak"],
      budget: ["You're tracking well within limits", "Consider reducing this week's spending", "Great month! Under budget by 12%", "Your emergency fund is growing nicely"],
      challenge: ["Complete it before the weekend for bonus XP", "You're 70% done already", "Just one more day to complete this", "Limited time challenge available"],
      salary: ["Monthly income has been recorded automatically", "Great work on that project bonus!", "Freelance work income detected", "₹200 cashback added to wallet"],
      goal: ["You're 65% towards your target", "You've unlocked a new savings island!", "₹3,000 auto-saved this week", "Your deadline is in 45 days"],
      friend: ["Your friend completed a challenge", "Someone liked your progress", "New expense shared with you", "Your friend hit a savings goal"],
      ai: ["Based on your patterns, try this", "Interesting trend in your spending", "Here's what changed this week", "A way to save ₹500 this month"],
      subscription: ["Annual plan available at 20% off", "This service increased prices by ₹50", "Special deal for loyal subscribers", "You haven't used this in 30 days"],
      achievement: ["Displayed on your profile now", "500 XP added to your total", "You're now in the top 10%", "All badges in this series collected"],
    };
    const titleList = titles[type];
    const messageList = messages[type];
    return {
      id: `n_${String(i + 21).padStart(3, "0")}`,
      type,
      title: titleList[i % titleList.length],
      message: messageList[i % messageList.length],
      timestamp: new Date(Date.now() - (i + 1) * 3600000 * (Math.random() * 5 + 1)),
      read: Math.random() > 0.3,
    } as Notification;
  }),
];
