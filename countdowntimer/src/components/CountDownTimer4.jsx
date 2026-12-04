import { use, useEffect, useState } from "react";

export default function CountDownTimer4() {
  const [time, setTime] = useState({
    hrs: "",
    mins: "",
    secs: "",
  });
  const [timeLeft, setTimeLeft] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [stared, setStarted] = useState(false);

  useEffect(
    function () {
      if (!isRunning) return;

      if (timeLeft <= 0) {
        setIsRunning(false);
      }

      const timerId = setInterval(function () {
        setTimeLeft((time) => time - 1);
      }, 1000);

      return () => clearInterval(timerId);
    },

    [isRunning, timeLeft],
  );

  function handleTimeChange(e) {
    const { name, value } = e.target;

    setTime((time) => ({ ...time, [name]: value }));
  }

  function handleToggle() {
    if (stared) {
      setIsRunning(false);
      return;
    }

    const h = time.hrs || 0;
    const m = time.mins || 0;
    const s = time.secs || 0;
    const timeL = h * 3600 + m * 60 + s;

    setTimeLeft(timeL);
    setIsRunning(true);
    setStarted(true);
  }

  function handleReset() {
    setIsRunning(false);
    setStarted(false);
    setTime({
      hrs: "",
      mins: "",
      secs: "",
    });
  }

  const displayTime = {
    hrs: Math.floor(timeLeft / 3600),
    mins: Math.floor((timeLeft % 3600) / 60),
    secs: timeLeft % 60,
  };

  const padd = (num) => (num < 10 ? `0${num}` : num);

  return (
    <div className="container">
      <h1>countdown timer</h1>
      <div className="inputs">
        <input
          type="text"
          placeholder="hh"
          value={stared ? padd(displayTime.hrs) : time.hrs}
          name="hrs"
          onChange={handleTimeChange}
        />
        :
        <input
          type="text"
          placeholder="mm"
          value={stared ? padd(displayTime.mins) : time.mins}
          name="mins"
          onChange={handleTimeChange}
        />
        :
        <input
          type="text"
          placeholder="ss"
          value={stared ? padd(displayTime.secs) : time.secs}
          name="secs"
          onChange={handleTimeChange}
        />
      </div>
      <div className="btns">
        <button onClick={handleToggle}>{isRunning ? "pause" : "start"}</button>
        <button onClick={handleReset}>reset</button>
      </div>
    </div>
  );
}
