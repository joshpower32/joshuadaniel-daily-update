const quotes = [
    "Opportunities don't happen, you create them. Make today count.",
    "Your potential is endless. Go do what you were created for.",
    "Don't watch the clock; do what it does. Keep going.",
    "The way to get started is to quit talking and begin doing.",
    "Believe you can and you're halfway there.",
    "Wake up with determination, go to bed with satisfaction.",
    "The beginning is the most important part of the work.",
    "Every day you spend building your skills is an investment in your freedom.",
    "The master has failed more times than the beginner has even tried.",
    "What you do today can improve all your tomorrows.",
    "Success is not final, failure is not fatal: it is the courage to continue that counts.",
    "You are one step closer to your goal than you were yesterday. Well done.",
    "Rest is not idleness. Prepare yourself for the wins that await tomorrow.",
    "Be proud of the progress you made today, no matter how small.","Discipline is the bridge between goals and accomplishment.",
    "Small daily improvements over time lead to stunning results.",
    "Don't fear the bug; see it as a puzzle waiting to be solved.",
    "Your background does not define your future; your persistence does.",
    "The expert in anything was once a beginner.",
    "Focus on the process, not just the payout, and the success will follow.",
    "Build while others sleep; learn while others rest.",
    "Every line of code you write today makes you a better professional tomorrow.",
    "Do not wait for opportunity—create the vulnerability yourself.",
    "Consistency is not about perfection, it is about showing up every single day.",
    "Problem solving is the most valuable currency in the world.",
    "Mastery is a journey, not a destination. Keep walking.",
    "When you feel like stopping, think about why you started.","Building things gives you a sense of accomplishment."
];

function getRandomQuote() { return quotes[Math.floor(Math.random() * quotes.length)]; }

function getDayOfYear() {
    const now = new Date();
    const start = new Date(now.getFullYear(), 0, 1);
    const diff = now - start;
    const oneDay = 1000 * 60 * 60 * 24;
    return Math.floor(diff / oneDay) + 1;
}

function getFormattedDate() {
    const now = new Date();
    const day = now.getDate();
    const suffix = (d) => {
        if (d > 3 && d < 21) return 'th';
        switch (d % 10) { case 1: return "st"; case 2: return "nd"; case 3: return "rd"; default: return "th"; }
    };
    return `${now.toLocaleDateString('en-US', { weekday: 'long' })}, ${now.toLocaleDateString('en-US', { month: 'long' })} ${day}${suffix(day)}, ${now.getFullYear()}`;
}

function updateUI() {
    const dayCounter = document.getElementById('day-counter');
    const dateDisplay = document.getElementById('current-date');
    const quoteDisplay = document.getElementById('quote-display');

    if (dayCounter) dayCounter.innerText = `${getDayOfYear()} / 365`;
    if (dateDisplay) dateDisplay.innerText = getFormattedDate();
    if (quoteDisplay) quoteDisplay.innerText = getRandomQuote();
}

document.addEventListener('DOMContentLoaded', updateUI);