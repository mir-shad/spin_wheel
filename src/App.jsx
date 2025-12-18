import React, { useState } from "react";

function App() {
  const [value, setValue] = useState([1, 2, 3, 4, 5, 6]);
  const [isSpinning, setIsSpinning] = useState(false);
  const [spinDuration, setSpinDuration] = useState(0.05);
  const [isWon, setIsWon] = useState(false);

  function getRandomArray() {
    const array = [];
    for (let i = 0; i < 6; i++) {
      array.push(Math.floor(Math.random() * 6) + 1);
    }
    return array;
  }

  function onSpinClick() {
    setIsSpinning(true);

    const spinLoop = (currentDuration, spinningTime) => {
      if (spinningTime >= 3) {
        console.log("Loop finished");
        setIsSpinning(false);
        setSpinDuration(0.05);
        setIsWon(true);
        return;
      }

      setValue(getRandomArray());
      // setValue([1,2,3,4,5,6])
      setSpinDuration(currentDuration);

      const nextDuration =
        spinningTime >= 1.8 ? currentDuration + 0.05 : currentDuration;
      const nextspinningTime = spinningTime + currentDuration;

      setTimeout(() => {
        spinLoop(nextDuration, nextspinningTime);
      }, currentDuration * 1000);
    };

    spinLoop(0.05, 0);
  }

  return (
    <div className="flex flex-col h-screen w-screen items-center justify-center bg-[#210657]">
      <div className="flex flex-col h-60 items-center">
        <h1 className="text-7xl font-bold text-[#5f9bf5] [-webkit-text-stroke:2px_#a3c5f7] uppercase">
          {isWon ? "congratulations" : "Try your luck"}
        </h1>
        {isWon && (
          <div className="flex items-center justify-center h-screen ">
            <style>{`
        @keyframes popup {
          0% { transform: scale(0); opacity: 0; }
          70% { transform: scale(1.2); } /* Little bounce effect */
          100% { transform: scale(1); opacity: 1; }
        }
        
        @keyframes blinkColors {
          0%, 100% { color: white; }
          50% { color: #ef4444; } /* Tailwind Red-500 */
        }
      `}</style>

            <h1
              className="
          /* 1. Base Font Styles */
          text-5xl 
          font-bold 
          uppercase 
          italic 
          tracking-[0.2em]
          
          drop-shadow-[0_0_15px_rgba(56,189,248,0.9)] 

          /* 3. The Combined Animations */
          /* First: 'popup' runs once for 0.8s.
             Second: 'blinkColors' runs forever, starting after 0.8s (delay)
          */
          [animation:popup_0.8s_ease-out_forwards,_blinkColors_1s_infinite_0.8s]
        "
            >
              <span className="text-6xl">1</span>st{" "}
              <span className="text-6xl">P</span>rize
            </h1>
          </div>
        )}
      </div>
      <style>{`
        @keyframes slideDown {
          0% { top: -30px; }   /* Start just above the box */
          100% { top: 100%; }  /* End at the bottom of the box */
        }
      `}</style>

      <div className="flex w-screen items-center justify-center bg-[#210657] gap-4">
        {value.map((val, index) => (
          <div
            key={index}
            className={`relative h-30 w-20 overflow-hidden rounded border-2 border-[#d16ee0] shadow-lg shadow-violet-500/100 bg-[#4b2673] ${!isSpinning ? "flex items-center justify-center" : ""
              }`}
          >
            <div
              className="absolute 
    left-0 
    right-0 
    text-center 
    bg-clip-text 
    bg-gradient-to-b from-cyan-100 to-cyan-600
    
drop-shadow-[0_4px_4px_rgba(56,189,248,0.6)]
    "
              style={{
                animation: isSpinning
                  ? `slideDown ${spinDuration}s linear infinite`
                  : null,
              }}
            >
              <h1 className="text-8xl font-bold text-black text-transparent">
                {val}
              </h1>
            </div>
          </div>
        ))}
      </div>
      <button
        className="
    h-18
    w-35

    mt-20
    rounded-lg 
    bg-gradient-to-r from-[#6148bd] to-[#8977c9]
    
    text-3xl
    font-bold 
    uppercase
    text-yellow-300
    
    [text-shadow:0px_2px_4px_rgba(253,224,71,0.5)]
    transition-transform hover:scale-105 active:scale-95
  "
        onClick={!isSpinning && onSpinClick}
      >
        {isSpinning ? "..." : "Spin"}
      </button>
    </div>
  );
}

export default App;
