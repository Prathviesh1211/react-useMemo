# 📝 Word Frequency Analyzer

A simple React project built as part of my **practice and revision** of React concepts, especially focusing on the **`useMemo` hook**.

This app analyzes a given text and displays:
- Total number of words
- Number of unique words
- The most frequent word  

---

## 🚀 Features
- ✍️ **Live Text Analysis:** Automatically updates stats as you type or paste text.
- 🔄 **Memoization with `useMemo`:** Expensive word frequency computation runs only when text changes.
- 🌗 **Dark/Light Theme Toggle:** Switch between light and dark themes easily.
- 📊 **Word Frequency Stats:** Displays total words, unique words, and most frequent word.

---

## 🛠 Tech Stack
- **React (with Hooks)**
- JavaScript (ES6+)
- Inline CSS for styling

---

## 🔧 How It Works
1. User types/pastes text in the textarea.
2. `useMemo` analyzes the text only when it changes:
   - Splits words using regex (`\s+`).
   - Counts frequency of each word using an object (`freqMap`).
   - Identifies the **most frequent word**.
3. Displays total words, unique words, and the most frequent word in real-time.

---
## 🏗 Setup and Installation

1. **Clone the repository:**
   ```
   git clone https://github.com/Prathviesh1211/react-useMemo.git
   cd text-analyzer
   ```
2.Install dependencies:
```
npm install
```
3.Run the project:
```
npm start
```

---
##Developed by Prathviesh1211 🚀 (for personal practice and revision)
