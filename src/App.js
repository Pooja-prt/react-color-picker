import React, { useState } from "react";

function App() {
  const [color, setColor] = useState("#3498db");
  const [colorHistory, setColorHistory] = useState([]);

  const handleColorChange = (e) => {
    const newColor = e.target.value;
    setColor(newColor);
  };

  const addToHistory = () => {
    if (!colorHistory.includes(color)) {
      setColorHistory([color, ...colorHistory.slice(0, 4)]);
    }
  };

  const randomColor = () => {
    const randomHex = '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
    setColor(randomHex);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(color);
    alert(`Color ${color} copied to clipboard!`);
  };

  const styles = {
    app: {
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "20px",
      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
    },
    container: {
      background: "white",
      borderRadius: "20px",
      padding: "40px",
      boxShadow: "0 20px 40px rgba(0, 0, 0, 0.1)",
      maxWidth: "600px",
      width: "100%",
      textAlign: "center"
    },
    title: {
      color: "#2c3e50",
      marginBottom: "30px",
      fontSize: "2.5em",
      fontWeight: "700"
    },
    colorDisplay: {
      height: "200px",
      borderRadius: "15px",
      marginBottom: "30px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      border: "3px solid #e0e0e0",
      transition: "all 0.3s ease",
      boxShadow: "inset 0 0 20px rgba(0, 0, 0, 0.1)",
      backgroundColor: color
    },
    colorText: {
      background: "rgba(255, 255, 255, 0.9)",
      padding: "10px 20px",
      borderRadius: "25px",
      fontWeight: "bold",
      fontSize: "1.2em",
      color: "#2c3e50",
      fontFamily: "'Courier New', monospace"
    },
    controls: {
      marginBottom: "30px"
    },
    colorInputGroup: {
      marginBottom: "20px"
    },
    label: {
      display: "block",
      marginBottom: "10px",
      fontWeight: "600",
      color: "#2c3e50",
      fontSize: "1.1em"
    },
    colorPicker: {
      width: "80px",
      height: "80px",
      border: "none",
      borderRadius: "50%",
      cursor: "pointer",
      background: "none"
    },
    buttons: {
      display: "flex",
      gap: "15px",
      justifyContent: "center",
      flexWrap: "wrap"
    },
    btn: {
      padding: "12px 24px",
      border: "none",
      borderRadius: "25px",
      fontSize: "1em",
      fontWeight: "600",
      cursor: "pointer",
      transition: "all 0.3s ease",
      textTransform: "uppercase",
      letterSpacing: "0.5px"
    },
    btnPrimary: {
      background: "#3498db",
      color: "white"
    },
    btnSecondary: {
      background: "#9b59b6",
      color: "white"
    },
    btnInfo: {
      background: "#2ecc71",
      color: "white"
    },
    colorHistory: {
      marginTop: "30px"
    },
    historyTitle: {
      color: "#2c3e50",
      marginBottom: "15px",
      fontSize: "1.3em"
    },
    historyGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))",
      gap: "15px"
    },
    historyItem: {
      height: "80px",
      borderRadius: "10px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      cursor: "pointer",
      transition: "all 0.3s ease",
      border: "2px solid #e0e0e0",
      position: "relative",
      overflow: "hidden"
    },
    historyText: {
      background: "rgba(255, 255, 255, 0.9)",
      padding: "5px 10px",
      borderRadius: "15px",
      fontSize: "0.8em",
      fontWeight: "bold",
      color: "#2c3e50",
      fontFamily: "'Courier New', monospace"
    }
  };

  return (
    <div style={styles.app}>
      <div style={styles.container}>
        <h1 style={styles.title}>🎨 Color Picker</h1>
        
        <div style={styles.colorDisplay}>
          <span style={styles.colorText}>{color}</span>
        </div>

        <div style={styles.controls}>
          <div style={styles.colorInputGroup}>
            <label htmlFor="color-picker" style={styles.label}>
              Choose a color:
            </label>
            <input
              id="color-picker"
              type="color"
              value={color}
              onChange={handleColorChange}
              style={styles.colorPicker}
            />
          </div>

          <div style={styles.buttons}>
            <button 
              onClick={addToHistory} 
              style={{...styles.btn, ...styles.btnPrimary}}
              onMouseOver={(e) => e.target.style.background = "#2980b9"}
              onMouseOut={(e) => e.target.style.background = "#3498db"}
            >
              Save Color
            </button>
            <button 
              onClick={randomColor} 
              style={{...styles.btn, ...styles.btnSecondary}}
              onMouseOver={(e) => e.target.style.background = "#8e44ad"}
              onMouseOut={(e) => e.target.style.background = "#9b59b6"}
            >
              Random Color
            </button>
            <button 
              onClick={copyToClipboard} 
              style={{...styles.btn, ...styles.btnInfo}}
              onMouseOver={(e) => e.target.style.background = "#27ae60"}
              onMouseOut={(e) => e.target.style.background = "#2ecc71"}
            >
              Copy Color Code
            </button>
          </div>
        </div>

        {colorHistory.length > 0 && (
          <div style={styles.colorHistory}>
            <h3 style={styles.historyTitle}>Recently Used Colors:</h3>
            <div style={styles.historyGrid}>
              {colorHistory.map((historyColor, index) => (
                <div
                  key={index}
                  style={{...styles.historyItem, backgroundColor: historyColor}}
                  onClick={() => setColor(historyColor)}
                  title={historyColor}
                  onMouseOver={(e) => e.target.style.transform = "scale(1.05)"}
                  onMouseOut={(e) => e.target.style.transform = "scale(1)"}
                >
                  <span style={styles.historyText}>{historyColor}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;