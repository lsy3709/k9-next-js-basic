"use client";

import React, { useState } from "react";

// ==========================================
// 1. 함수 타입을 type으로 분리하여 정의
// ==========================================
// '두 개의 숫자를 받아 하나의 숫자를 반환하는 함수'의 모양 자체를 타입으로 만듭니다.
type MathOperation = (a: number, b: number) => number;

// 위에서 만든 타입을 적용하면, 매개변수 a, b에 일일이 타입을 안 적어도 됩니다!
const add: MathOperation = (a, b) => a + b;
const subtract: MathOperation = (a, b) => a - b;

// ==========================================
// 2. 콜백 함수 타입 정의
// ==========================================
// 함수가 다른 함수(callback)를 인자로 받을 때의 타입 지정 방법입니다.
function processItems(
  items: string[],
  callback: (item: string, index: number) => void,
): void {
  // 배열의 요소마다 넘겨받은 콜백 함수를 실행합니다.
  items.forEach(callback);
}

export default function FunctionTypesAndCallbacksPage() {
  // --- 상태 관리 ---
  const [calcResult, setCalcResult] = useState<number | null>(null);
  const [logs, setLogs] = useState<string[]>([]);

  // --- 이벤트 핸들러 ---
  const handleCalculate = (operation: "add" | "subtract") => {
    if (operation === "add") {
      setCalcResult(add(20, 8)); // 28
    } else {
      setCalcResult(subtract(20, 8)); // 12
    }
  };

  const handleProcessItems = () => {
    const fruits = ["사과", "바나나", "포도"];
    const tempLogs: string[] = []; // 결과를 임시로 담을 배열

    // processItems 실행: 두 번째 인자로 '어떻게 처리할지' 결정하는 함수(콜백)를 넘깁니다.
    processItems(fruits, (item, idx) => {
      // 콘솔 대신 화면에 보여주기 위해 배열에 문자열을 담습니다.
      const message = `과일 바구니 ${idx}번 칸: ${item}`;
      console.log(message); // F12 콘솔에서도 확인 가능
      tempLogs.push(message);
    });

    // 완성된 결과 배열을 React 상태에 넣어 화면을 업데이트합니다.
    setLogs(tempLogs);
  };

  return (
    <div
      style={{ padding: "20px", fontFamily: "sans-serif", maxWidth: "600px" }}
    >
      <h1 style={{ borderBottom: "2px solid #333", paddingBottom: "10px" }}>
        TypeScript 함수 타입 & 콜백 실습
      </h1>

      {/* 1. 함수 타입 (MathOperation) 영역 */}
      <section
        style={{
          marginBottom: "20px",
          padding: "15px",
          backgroundColor: "#eef2ff",
          borderRadius: "8px",
        }}
      >
        <h3>1. 함수 타입 별칭 (MathOperation)</h3>
        <p>
          함수의 입력/출력 뼈대를 <code>type</code>으로 미리 만들어두고
          재사용합니다.
        </p>
        <div style={{ display: "flex", gap: "10px", marginBottom: "10px" }}>
          <button
            onClick={() => handleCalculate("add")}
            style={{
              padding: "8px 12px",
              cursor: "pointer",
              backgroundColor: "#3b82f6",
              color: "white",
              border: "none",
              borderRadius: "4px",
            }}
          >
            add(20, 8) 실행
          </button>
          <button
            onClick={() => handleCalculate("subtract")}
            style={{
              padding: "8px 12px",
              cursor: "pointer",
              backgroundColor: "#ef4444",
              color: "white",
              border: "none",
              borderRadius: "4px",
            }}
          >
            subtract(20, 8) 실행
          </button>
        </div>
        <p>
          <strong>연산 결과:</strong>{" "}
          {calcResult !== null ? calcResult : "버튼을 눌러주세요."}
        </p>
      </section>

      {/* 2. 콜백 함수 영역 */}
      <section
        style={{
          padding: "15px",
          backgroundColor: "#fffbe1",
          borderRadius: "8px",
        }}
      >
        <h3>2. 콜백(Callback) 함수 타입</h3>
        <p>함수의 인자로 또 다른 함수를 안전하게 넘기는 방법을 확인합니다.</p>
        <button
          onClick={handleProcessItems}
          style={{
            padding: "8px 12px",
            cursor: "pointer",
            backgroundColor: "#f59e0b",
            color: "white",
            border: "none",
            borderRadius: "4px",
            marginBottom: "10px",
          }}
        >
          배열 데이터 콜백으로 처리하기
        </button>

        {/* 결과 로그 출력 (리스트 렌더링) */}
        {logs.length > 0 && (
          <ul
            style={{
              backgroundColor: "#fff",
              padding: "15px 30px",
              borderRadius: "4px",
              border: "1px solid #ccc",
            }}
          >
            {logs.map((log, index) => (
              <li key={index} style={{ marginBottom: "5px" }}>
                {log}
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
