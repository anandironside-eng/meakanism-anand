import { useState } from "react";
import "./App.css";

function App() {
  const [selectedBoxes, setSelectedBoxes] = useState([]);
  const handleAddVisibleBoxes = (index) => {
    setSelectedBoxes((prev) => {
      return [...prev, index];
    });
  };
  console.log(selectedBoxes, "show the selectedBoxes");

  return (
    <>
      <div className="container">
        {Array.from({ length: 9 })?.map((d, index) => {
          console.log(d, "d");

          return (
            <div
              className={`${
                !selectedBoxes?.includes(index)
                  ? "hidden hoverOnHidden"
                  : "hoverOnVisible"
              }`}
              onClick={() => {
                handleAddVisibleBoxes(index);
              }}
            >
              {index + 1}
            </div>
          );
        })}
      </div>
      <div className="btn-wrapper">
        <button
          className="clear-btn"
          onClick={() => {
            setSelectedBoxes([]);
          }}
        >
          Clear
        </button>
      </div>
    </>
  );
}

export default App;
