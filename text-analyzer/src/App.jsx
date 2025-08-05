import React, { useMemo, useState } from 'react'

const App = () => {
  const [text,setText]=useState("");
  const [theme,setTheme]=useState(false);

const wordAnalysis = useMemo(() => {
  console.log("Analyzing Text......");
  const words = text.trim().toLowerCase().split(/\s+/).filter(Boolean);
  let freqMap = {};
  let mostFreq = "";
  let maxCount = 0;
  for (let word of words) {
    freqMap[word] = (freqMap[word] || 0) + 1;
  }
  for (let [word, count] of Object.entries(freqMap)) {
    if (count > maxCount) {
      mostFreq = word;
      maxCount = count;
    }
  }
  return {
    totalWords: words.length,
    uniqueWords: Object.keys(freqMap).length,
    mostFreq,
  };
}, [text]);


  return (
    <div  style={{
        background: theme ? "#222" : "#f4f4f4",
        color: theme ? "#fff" : "#000",
        minHeight: "100vh",
        padding: "20px",
      }}>
      <h2> Word Frequency Analyzer </h2>
      <textarea  rows="6"
        cols="50"
        placeholder="Type or paste text here..."
        value={text} 
        onChange={(e)=>setText(e.target.value)}

        />
        <br />
      <button onClick={() => setTheme(!theme)}>Toggle Theme</button>

      <h3>Analysis:</h3>
      <p>Total Words: {wordAnalysis.totalWords}</p>
      <p>Unique Words: {wordAnalysis.uniqueWords}</p>
      <p>Most Frequent Word: {wordAnalysis.mostFreq || "None"}</p>
    </div>
  )
}

export default App
