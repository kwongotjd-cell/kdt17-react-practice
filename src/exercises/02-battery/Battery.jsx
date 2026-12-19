import { useState, useRef, useEffect } from "react";
import "./Battery.css";

function Battery() {
  const [battery, setBattery] = useState(40);
  const [record, setRecord] = useState(null);
  const [isPowerOn, setIsPowerOn] = useState(false);

  const batteryRef = useRef(40);
  const chargeCount = useRef(0);
  const lastCharge = useRef(null);
  const history = useRef([]);
  const timerRef = useRef(null);

  function handleCharge() {
    const before = batteryRef.current;

    if (before >= 100) return;

    const after = before + 10;

    lastCharge.current = before;
    chargeCount.current += 1;

    history.current.push(`충전 ${before}%에서 ${after}%로 증가`);

    batteryRef.current = after;
    setBattery(after);
    setRecord(null);
  }

  function handleUse(type = "사용") {
    const before = batteryRef.current;

    if (before <= 0) return;

    const after = before - 10;

    history.current.push(`${type} ${before}%에서 ${after}%로 감소`);

    batteryRef.current = after;
    setBattery(after);
    setRecord(null);

    if (after === 0) {
      stopPower();
    }
  }

  function handleHistory() {
    setRecord({
      count: chargeCount.current,
      lastCharge: lastCharge.current,
      history: [...history.current],
    });
  }

  function stopPower() {
    clearInterval(timerRef.current);
    timerRef.current = null;
    setIsPowerOn(false);
  }

  function handlePower() {
    if (timerRef.current !== null) {
      stopPower();
      return;
    }

    if (batteryRef.current === 0) return;

    setIsPowerOn(true);

    timerRef.current = setInterval(() => {
      handleUse("자동 방전");
    }, 10000);
  }

  function handleReset() {
    stopPower();

    batteryRef.current = 40;
    setBattery(40);

    chargeCount.current = 0;
    lastCharge.current = null;
    history.current = [];

    setRecord(null);
  }

  useEffect(() => {
    return () => {
      clearInterval(timerRef.current);
      timerRef.current = null;
    };
  }, []);

  let color = "";
  let message = "";

  if (battery === 0) {
    color = "red";
    message = "배터리가 방전되었습니다.";
  } else if (battery <= 20) {
    color = "red";
    message = "배터리가 부족합니다.";
  } else if (battery <= 50) {
    color = "yellow";
    message = "배터리 충전이 필요합니다.";
  } else if (battery < 100) {
    color = "green";
    message = "배터리 사용 가능";
  } else {
    color = "green";
    message = "충전이 완료되었습니다!";
  }

  return (
    <main className="battery-app">
      <div className="battery-card">
        <header className="battery-header">
          <h1>Battery Simulator</h1>
          <span className="battery-version">V.01</span>
        </header>
        <section className="battery-display">
          <p className="battery-label">BATTERY LEVEL</p>
          <p className="battery-percent">
            <strong>{battery}</strong>
            <span>%</span>
          </p>
          <div className="battery-gauge">
            <div className="battery-body">
              <div className={`battery-cells ${color}`}>
                {Array.from({ length: 10 }, (_, index) => (
                  <span
                    key={index}
                    className={`cell ${index < battery / 10 ? "active" : ""}`}
                  ></span>
                ))}
              </div>
            </div>

            <div className="battery-terminal"></div>
          </div>

          <div className="battery-scale">
            <span>0%</span>
            <span>50%</span>
            <span>100%</span>
          </div>

          <p className={`battery-message ${color}`} aria-live="polite">
            {message}
          </p>
        </section>

        <div className="battery-actions">
          <button
            type="button"
            className="btn-use"
            onClick={() => handleUse()}
            disabled={battery === 0}
          >
            <svg
              className="bi bi-dash"
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M4 8a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7A.5.5 0 0 1 4 8" />
            </svg>
            사용하기
          </button>

          <button
            type="button"
            className="btn-charge"
            onClick={handleCharge}
            disabled={battery === 100}
          >
            <svg
              className="bi bi-plus"
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M8 4a.5.5 0 0 1 .5.5v3h3a.5.5 0 0 1 0 1h-3v3a.5.5 0 0 1-1 0v-3h-3a.5.5 0 0 1 0-1h3v-3A.5.5 0 0 1 8 4" />
            </svg>
            충전하기
          </button>
        </div>

        <div className="battery-footer">
          <button type="button" className="btn-history" onClick={handleHistory}>
            충전 기록 확인
          </button>

          <button type="button" className="btn-reset" onClick={handleReset}>
            <svg
              className="bi bi-arrow-clockwise"
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="currentColor"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M8 3a5 5 0 1 0 4.546 2.914.5.5 0 0 1 .908-.417A6 6 0 1 1 8 2z"
              />
              <path d="M8 4.466V.534a.25.25 0 0 1 .41-.192l2.36 1.966c.12.1.12.284 0 .384L8.41 4.658A.25.25 0 0 1 8 4.466" />
            </svg>
            초기화
          </button>
        </div>

        {/* 추가 미션 3. 전원 버튼 및 자동 방전 */}
        <button
          type="button"
          className="power"
          aria-pressed={isPowerOn}
          onClick={handlePower}
          disabled={battery === 0}
        >
          {isPowerOn ? "전원 끄기" : "전원 켜기"}
        </button>

        {/* 추가 미션 1, 2. 충전 기록 확인 */}
        {record !== null && (
          <section className="record">
            <strong>누적 충전 {record.count}회</strong>

            <p>
              {record.lastCharge === null
                ? "마지막 충전 기록이 없습니다."
                : `마지막 충전 직전 ${record.lastCharge}%`}
            </p>

            <ol>
              {record.history.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ol>
          </section>
        )}
      </div>
    </main>
  );
}

export default Battery;
