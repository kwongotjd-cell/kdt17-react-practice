import { useState } from "react";
import "./TrafficLight.css";

function TrafficLight() {
  // 상태 및 이벤트 함수 작성
  const [signal, setSignal] = useState("red");

  function changeSignal() {
    if (signal === "red") {
      setSignal("yellow");
    } else if (signal === "yellow") {
      setSignal("green");
    } else {
      setSignal("red");
    }
  }

  function resetSignal() {
    setSignal("red");
  }

  return (
    <main className="traffic-app">
      <h1>TRAFFIC LIGHT</h1>

      <div className="traffic-light">
        <div className={`light red ${signal === "red" ? "active" : ""}`}></div>
        <div
          className={`light yellow ${signal === "yellow" ? "active" : ""}`}
        ></div>
        <div
          className={`light green ${signal === "green" ? "active" : ""}`}
        ></div>
      </div>

      <p className="message">
        {signal === "red"
          ? "멈추세요!"
          : signal === "yellow"
            ? "주의하세요!"
            : "출발하세요!"}
      </p>

      <div className="actions">
        <button type="button" onClick={changeSignal}>
          신호 변경하기
        </button>
        <button type="button" onClick={resetSignal}>
          초기화
        </button>
      </div>
    </main>
  );
}

export default TrafficLight;
