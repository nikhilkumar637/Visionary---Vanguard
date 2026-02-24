# 🔐 Password Security Assessment & Resilience Analyzer
### Cyber Carnival 2026
### Team: Visionary Vanguards

---

## 🌍 Theme
**Innovation for a Secure and Sustainable Future**

---

## 🎯 Problem Statement

Many users create weak passwords without understanding the security risks involved. 
Weak passwords are vulnerable to brute-force attacks, dictionary attacks, and credential stuffing.

Our goal was to build an interactive, educational, and real-time password strength analyzer 
that not only checks password strength but also educates users about cybersecurity best practices.

---

## 🚀 Project Overview

This is a fully front-end web-based cybersecurity awareness tool built using:

- HTML
- CSS
- JavaScript

No backend is used.
No password data is stored.
All analysis happens locally in the browser.

---

# 🖥 Website Structure

The website consists of four major sections:

---

## 🏠 1. Home Page (Cyber Intro Experience)

### Features:
- Skull rain animation (plays once)
- Hacker terminal intro animation
- Animated glowing UI
- Skull pattern background after rain ends
- Navigation to other modules

### Purpose:
To create an immersive cybersecurity-themed experience that simulates 
a hacker environment and grabs user attention instantly.

---

## 🔐 2. Password Analyzer Page

### Features:

✔ Real-time password strength detection  
✔ Password visibility toggle (Show/Hide password)  
✔ Strength meter (Weak / Medium / Strong)  
✔ Color-coded visual feedback  
✔ Real-time suggestions  
✔ Brute-force cracking time estimation  

### How Strength is Calculated:

The scoring system evaluates:

- Password length (12+ characters)
- Uppercase letters
- Lowercase letters
- Numbers
- Special characters

Each condition contributes to the total score (0–100).

### Brute-Force Estimation Logic:

We assume:
1 billion guesses per second.

Total possibilities = 94^length  
Estimated cracking time = possibilities / 1,000,000,000  

Time is dynamically converted into:

- Seconds
- Minutes
- Hours
- Days
- Months
- Years

This helps users visually understand the real-world impact of password strength.

---

## 👨‍💻 3. Team Page

Replaced traditional tables with:

- Interactive cyber cards
- Hover glow animations
- Responsive layout
- Clean readability

Each team member is displayed in a glowing card for better presentation.

---

## 🎓 4. Security Education Module

Interactive learning dashboard including:

- Expandable cybersecurity sections
- Strong password guidelines
- Brute-force attack explanation
- Security best practices

Users can click sections to expand and learn more.

---

# 🎨 UI / UX Design

Theme: Dark Cyber / Hacker Style

Design Elements:

- Neon cyan glow effects
- Skull animation
- Animated transitions
- Hover interactions
- Responsive layout
- Monospace font for hacker feel

The UI is designed to simulate a cybersecurity control system.

---

# 🔒 Security & Privacy

- Passwords are NOT stored
- No backend communication
- No database
- No API calls
- Fully client-side processing

This ensures user privacy and GDPR compliance readiness.

---

# 🧠 Innovation Factor

Unlike basic password checkers, this project:

✔ Combines education + real-time feedback  
✔ Visualizes brute-force cracking time  
✔ Uses immersive cyber theme for engagement  
✔ Makes security awareness interactive  
✔ Encourages responsible digital habits  

---

# 📂 Project Structure
cyber-password-analyzer/
│
├── index.html
├── analyzer.html
├── team.html
├── education.html
│
├── css/
│ └── style.css
│
├── js/
│ ├── analyzer.js
│ ├── matrix.js
│ └── terminal.js
│
└── README.md


---

# ▶ How to Run

1. Download the project folder
2. Open `index.html` in any modern browser
3. No installation required
4. Works offline

---

# 🔮 Future Enhancements

- AI-powered password generator
- Entropy graph visualization
- Password breach API integration
- Dark web monitoring integration
- Multi-factor authentication education module
- Browser extension version
- Security score certification report download

---

# 📊 Impact

This project:

- Educates students on cybersecurity fundamentals
- Reduces risk of weak password usage
- Promotes secure digital behavior
- Raises awareness about brute-force attacks
- Encourages adoption of strong authentication methods

---

# 🏆 Why This Project Stands Out

This is not just a password checker.
It is an interactive cybersecurity awareness system built for the next generation.

Secure. Educate. Empower.

---

# 👨‍💻 Team Visionary Vanguards
Cyber Carnival 2026

Innovation for a Secure and Sustainable Future.