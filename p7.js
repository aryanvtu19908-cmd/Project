const zodiacSigns = [
  "Aries",
  "Taurus",
  "Gemini", 
  "Leo",
  "Virgo",
  "Libra",
  "Scorpio",
  "Cancer",
  "Sagittarius",
  "Capricorn",
  "Aquarius",
  "Pisces"
];
const compliments = [
    "You have a great sense of humor",
  "You are easy to talk to",
  "You have a strong personality",
  "You are very patient",
  "You make people comfortable",
  "You are good at what you do",
  "You have a nice attitude",
  "You are thoughtful",
  "You are confident in your own way",
  "You have leadership qualities",
  "You are dependable",
  "You have a great smile",
  "You look confident",
  "You are really smart",
  "You have a positive vibe",
  "You are very kind",
  "You look amazing today",
  "You are creative",
  "You have good energy",
  "You are trustworthy",
  "You have a calm nature",
  "You are fun to be around",
  "You have a sharp mind",
  "You are hardworking",
  "You are unique",
  "You have good taste",
  "You are inspiring",
  "You are impressive",
  "You are talented",
  "You are reliable",
  "You are charming"
];
const victimCardCompliments = [
  "You always give your best",
  "You try harder than most people",
  "You have been through a lot",
  "You still keep going despite everything",
  "You deserve more appreciation",
  "You are stronger than people think",
  "You handle things quietly",
  "You rarely get the credit you deserve",
  "You are misunderstood sometimes",
  "You have good intentions",
  "You sacrifice a lot for others",
  "You stay patient even when it’s hard",
  "You don’t complain much",
  "You keep your pain to yourself",
  "You are doing better than you realize",
  "You try to make things work",
  "You care deeply",
  "You don’t give up easily",
  "You carry responsibilities well",
  "You deserve some kindness too"
];
const recommendation = [
  "Take a short break today",
  "Trust your instincts",
  "Focus on one thing at a time",
  "Drink more water",
  "Get proper sleep",
  "Don’t overthink small things",
  "Believe in yourself",
  "Take things slowly",
  "Avoid unnecessary arguments",
  "Listen more than you speak",
  "Spend time with positive people",
  "Learn to say no",
  "Stay consistent",
  "Work on your skills",
  "Take care of your mental health",
  "Be patient with yourself",
  "Write down your thoughts",
  "Try something new",
  "Let go of what you can’t control",
  "Stay disciplined",
  "Be honest with yourself",
  "Celebrate small wins",
  "Keep a calm mindset",
  "Don’t compare your journey",
  "Take responsibility",
  "Stay focused on your goals",
  "Ask for help when needed",
  "Maintain balance in life",
  "Respect your time",
  "Keep moving forward"
];
const prediction = [
  "Good news is coming soon",
  "A positive change is on the way",
  "Your hard work will pay off",
  "Someone will appreciate you",
  "An opportunity will surprise you",
  "Things will get better with time",
  "You will feel more confident",
  "A small win will make you happy",
  "Your patience will be rewarded",
  "You will gain clarity soon",
  "A fresh start is near",
  "You will overcome a challenge",
  "Luck will support you today",
  "Your efforts won’t go unnoticed",
  "You will feel motivated",
  "Something you waited for will happen",
  "Peace of mind will increase",
  "You will make a good decision",
  "A happy moment is coming",
  "You are moving in the right direction"
];


const form = document.getElementById("astroForm");
form.addEventListener("submit",(e)=>{
    e.preventDefault();

    const name = document.getElementById("name").value;
    const surname = document.getElementById("surname").value;
    const day = parseInt(document.getElementById("day").value);
    const Month = parseInt(document.getElementById("Month").value);
    const Year = parseInt(document.getElementById("Year").value);
     

    const text = `Hi ${name} ${surname}, Your Zodiac sign is ${zodiacSigns[Month-1]};
    ${compliments[day-1]}.
    ${victimCardCompliments[Year%20]}. ${recommendation[(day*Month)%30]}.
    ${prediction[(name.length*surname.length)%20]}`;


      document.getElementById("result").textContent=text;
})
