"use client";

import React, { useState } from "react";

// ==========================================
// 1. 기본 인터페이스 (부모)
// ==========================================
interface Animal {
  name: string;
  age: number;
}

// ==========================================
// 2. 인터페이스 확장 (자식) - Animal의 속성을 모두 물려받음
// ==========================================
interface Dog extends Animal {
  breed: string; // 추가 프로퍼티
}

// ==========================================
// 3. 다중 확장 (손주) - Dog와 Animal을 모두 물려받음
// ==========================================
// 참고: Dog가 이미 Animal을 상속받았기 때문에 extends Dog만 써도 되지만,
// 콤마(,)를 통해 여러 인터페이스를 동시에 상속받을 수 있음을 보여주는 예시입니다.
interface Puppy extends Dog, Animal {
  isVaccinated: boolean;
}

export default function InterfaceExtendsPage() {
  // --- 상태 관리 ---

  // 일반 강아지 객체 (Dog 타입: name, age, breed 필수)
  const [myDog, setMyDog] = useState<Dog>({
    name: "초코",
    age: 3,
    breed: "말티즈",
  });

  // 어린 강아지 객체 (Puppy 타입: name, age, breed, isVaccinated 필수)
  const [myPuppy, setMyPuppy] = useState<Puppy>({
    name: "우유",
    age: 1,
    breed: "비숑",
    isVaccinated: false,
  });

  // --- 이벤트 핸들러 ---
  const ageUpDog = () => {
    setMyDog({ ...myDog, age: myDog.age + 1 });
  };

  const vaccinatePuppy = () => {
    setMyPuppy({ ...myPuppy, isVaccinated: true });
    alert(`${myPuppy.name}의 예방접종이 완료되었습니다!`);
  };

  const noVaccinatePuppy = () => {
    setMyPuppy({ ...myPuppy, isVaccinated: false });
    alert(`${myPuppy.name}의 예방접종이 초기화 되었습니다!`);
  };

  return (
    <div
      style={{ padding: "20px", fontFamily: "sans-serif", maxWidth: "600px" }}
    >
      <h1 style={{ borderBottom: "2px solid #333", paddingBottom: "10px" }}>
        TypeScript Interface 확장 (Extends) 실습
      </h1>

      {/* 1. Dog 타입 출력 영역 */}
      <div
        style={{
          marginBottom: "20px",
          padding: "15px",
          backgroundColor: "#f0f8ff",
          borderRadius: "8px",
        }}
      >
        <h3>🐶 일반 반려견 (Dog 타입)</h3>
        <p>
          <em>Animal(name, age) + Dog(breed)</em>
        </p>
        <ul>
          <li>
            <strong>이름:</strong> {myDog.name}
          </li>
          <li>
            <strong>나이:</strong> {myDog.age}살
          </li>
          <li>
            <strong>견종:</strong> {myDog.breed}
          </li>
        </ul>
        <button
          onClick={ageUpDog}
          style={{
            padding: "8px 16px",
            cursor: "pointer",
            backgroundColor: "#0070f3",
            color: "white",
            border: "none",
            borderRadius: "4px",
          }}
        >
          {myDog.name} 나이 +1
        </button>
      </div>

      {/* 2. Puppy 타입 출력 영역 */}
      <div
        style={{
          marginBottom: "20px",
          padding: "15px",
          backgroundColor: "#fff5ee",
          borderRadius: "8px",
        }}
      >
        <h3>🐾 어린 강아지 (Puppy 타입)</h3>
        <p>
          <em>Dog(name, age, breed) + Puppy(isVaccinated)</em>
        </p>
        <ul>
          <li>
            <strong>이름:</strong> {myPuppy.name}
          </li>
          <li>
            <strong>나이:</strong> {myPuppy.age}살
          </li>
          <li>
            <strong>견종:</strong> {myPuppy.breed}
          </li>
          <li>
            <strong>접종 여부:</strong>{" "}
            <span
              style={{
                color: myPuppy.isVaccinated ? "green" : "red",
                fontWeight: "bold",
              }}
            >
              {myPuppy.isVaccinated ? "완료" : "미접종"}
            </span>
          </li>
        </ul>
        <button
          onClick={vaccinatePuppy}
          disabled={myPuppy.isVaccinated}
          style={{
            padding: "8px 16px",
            cursor: myPuppy.isVaccinated ? "not-allowed" : "pointer",
            backgroundColor: myPuppy.isVaccinated ? "#ccc" : "#ff7f50",
            color: "white",
            border: "none",
            borderRadius: "4px",
          }}
        >
          {myPuppy.isVaccinated ? "접종 완료됨" : "예방접종 맞히기"}
        </button>
        <button
          onClick={noVaccinatePuppy}
          style={{
            padding: "8px 16px",
            // cursor: myPuppy.isVaccinated ? "not-allowed" : "pointer",
            // backgroundColor: myPuppy.isVaccinated ? "#ccc" : "#ff7f50",
            color: "white",
            border: "none",
            borderRadius: "4px",
          }}
        >
          초기화
        </button>
      </div>
    </div>
  );
}
