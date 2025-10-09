import React, { useState, useCallback, useEffect, useRef } from "react";

const PasswordGenerator = () => {
  const [length, setLength] = useState(0);
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [charAllowed, setCharAllowed] = useState(false);
  const [password, setPassword] = useState("");

  const refhook = useRef();

  
  useEffect(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuwxyz";
    if (numberAllowed) str += "1234567890";
    if (charAllowed) str += "!@#$%^&*(){}|][><?/><.,";

    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length + 1);
      pass += str.charAt(char);
    }

    setPassword(pass);
  }, [length, numberAllowed, charAllowed]);

  const copytoclipboard = useCallback(() => {
    refhook.current?.select()
    window.navigator.clipboard.writeText(password)

  }, [password])

  return (
    <div>
      <div className="w-full max-w-md mx-auto rounded bordered px-4 py-8 text-white-500 bg-gray-400">
        <h1 className="text-center text-2xl mb-4">PASSWORD GENERATOR</h1>
        <div className="flex shadow rounded-lg mb-4 gap-5">
          <input
            type="text"
            value={password}
            className="w-full py-1 px-3 bg-white"
            placeholder="password"
            readOnly
            ref={refhook}
          ></input>
          <button className="bg-blue-700 text-white px-3 py-1" onClick={copytoclipboard}>COPY</button>
        </div>
        <div className="flex text-sm gap-x-2">
          <div className="flex item-center gap-x-1">
            <input
              type="range"
              min={8}
              max={100}
              value={length}
              className="cursor-pointer"
              onChange={(e) => setLength(e.target.value)}
            />
            <label className=" text-black">Lenght : {length} </label>
          </div>
          <div className="flex item-center gap-x-2">
            <input
              className="item-center"
              type="checkbox"
              defaultChecked={numberAllowed}
              id="numberInput"
              onChange={() => {
                setNumberAllowed((prev) => !prev);
              }}
            />
            <label className="mt-0">NUMBER</label>
          </div>
          <div className="flex item-center gap-x-2">
            <input
              className="item-center"
              type="checkbox"
              defaultChecked={charAllowed}
              id="charInput"
              onChange={() => {
                setCharAllowed((prev) => !prev);
              }}
            />
            <label className="mt-0">CHARACTER</label>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PasswordGenerator;
