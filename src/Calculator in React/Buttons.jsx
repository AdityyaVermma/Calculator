function Buttons({ calval, buttonclicked }) {
  const arr = [
    "C", "/", "*", "←",
    7, 8, 9, "-",
    4, 5, 6, "+",
    1, 2, 3, "=",
    0, ".", 
  ];

  return (
    <>
      <div className="p-4">
        <input
          type="text"
          readOnly
          className="p-3 w-full text-right text-2xl font-mono rounded-lg outline-none border border-gray-400 bg-gray-100"
          value={calval}
        />
      </div>
      <div className="grid grid-cols-4 gap-3 p-4">
        {arr.map((ele, ind) => {
          const isOperator = ["+", "-", "*", "/", "=", "C", "←"].includes(ele);
          return (
            <button
              key={ind}
              className={`
                h-16 rounded-lg text-xl font-semibold
                ${isOperator ? "bg-purple-600 text-white hover:bg-purple-700" : "bg-gray-200 hover:bg-gray-300"}
                transition-colors duration-200
              `}
              onClick={() => buttonclicked(ele)}
            >
              {ele}
            </button>
          );
        })}
      </div>
    </>
  );
}

export default Buttons;
