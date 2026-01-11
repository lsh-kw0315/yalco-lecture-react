import { useState, useEffect } from "react";

const Timer = () => {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);

    return () => {
      clearInterval(interval);
      console.log("Timer cleaned up");
    };
  }, []);
  //UnMount 시 콜백은 정리할 리소스가 필요할 때 사용한다.

  return <p>Timer: {seconds} seconds</p>;
};

export default Timer;
