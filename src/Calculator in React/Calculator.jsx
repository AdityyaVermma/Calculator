import { useState } from "react";
import Buttons from "./Buttons";

function Calculator() {
  const [calval, setCal] = useState("");

  const buttonclicked = (buttonName) => {
    if (buttonName === "C") {
      setCal("");
    } else if (buttonName === "←") {
      setCal(calval.slice(0, -1));
    } else if (buttonName === "=") {
      try {
        const result = eval(calval);
        setCal(result);
      } catch {    
        setCal("Error");
      }
    } else {
      setCal(calval + buttonName);
    }
  };

  return (
    <div className="h-screen w-full bg-gradient-to-br from-purple-700 to-pink-500 flex justify-center items-center">
      <div className="w-[350px] bg-[#242830] rounded-2xl shadow-2xl border-2 border-white">
        <Buttons calval={calval} buttonclicked={buttonclicked} />
      </div>
    </div>
  );
}

export default Calculator;
