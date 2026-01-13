"use client";

import { useState, useEffect } from "react";

export default function Home() {
  const [memo, setMemo] = useState<string>(""); // 입력된 메모
  const [result, setResult] = useState<string>(""); // AI 정리 결과
  const [savedMemos, setSavedMemos] = useState<string[]>([]); // 저장된 메모 리스트

  // localStorage에서 저장된 메모 불러오기
  useEffect(() => {
    const memos = localStorage.getItem("savedMemos");
    if (memos) setSavedMemos(JSON.parse(memos));
  }, []);

  // 버튼 클릭 시
  const handleClick = async () => {
    const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY;
    console.log("API 키:", apiKey);
    console.log("입력된 메모:", memo);

    // ===== Gemini API 호출 예시 =====
    // 실제 API 호출에 맞게 수정 필요
    const aiResponse = `AI가 정리한 메모: ${memo}`;
    setResult(aiResponse);

    // 메모 저장
    const newSaved = [...savedMemos, aiResponse];
    setSavedMemos(newSaved);
    localStorage.setItem("savedMemos", JSON.stringify(newSaved));

    // 입력창 초기화
    setMemo("");
  };

  // 개별 메모 삭제
  const handleDelete = (index: number) => {
    const newSaved = savedMemos.filter((_, i) => i !== index);
    setSavedMemos(newSaved);
    localStorage.setItem("savedMemos", JSON.stringify(newSaved));
  };

  return (
    <main style={{ padding: 20, maxWidth: 600, margin: "auto" }}>
      <h1>AI 메모 정리 앱</h1>

      {/* 입력칸 */}
      <textarea
        value={memo}
        onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
          setMemo(e.target.value)
        }
        placeholder="메모를 입력하세요"
        rows={6}
        style={{ width: "100%", padding: 10, fontSize: 16 }}
      />

      {/* 버튼 */}
      <button
        onClick={handleClick}
        style={{
          marginTop: 10,
          padding: "10px 20px",
          fontSize: 16,
          cursor: "pointer",
          backgroundColor: "#0070f3",
          color: "white",
          border: "none",
          borderRadius: 5,
          boxShadow: "0 2px 5px rgba(0,0,0,0.2)",
        }}
      >
        정리하기
      </button>

      {/* 결과칸 */}
      <div
        style={{
          marginTop: 20,
          minHeight: 50,
          padding: 10,
          border: "1px solid #ccc",
          backgroundColor: "#f9f9f9",
        }}
      >
        {result || "결과가 여기에 표시됩니다"}
      </div>

      {/* 저장된 메모 목록 */}
      {savedMemos.length > 0 && (
        <div style={{ marginTop: 30 }}>
          <h2>저장된 메모</h2>
          <ul>
            {savedMemos.map((m, idx) => (
              <li
                key={idx}
                style={{
                  marginBottom: 10,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: 5,
                  border: "1px solid #ddd",
                  borderRadius: 4,
                  backgroundColor: "#f4f4f4",
                }}
              >
                <span>{m}</span>
                <button
                  onClick={() => handleDelete(idx)}
                  style={{
                    marginLeft: 10,
                    padding: "2px 8px",
                    cursor: "pointer",
                    border: "none",
                    backgroundColor: "#ff4d4f",
                    color: "white",
                    borderRadius: 4,
                  }}
                >
                  삭제
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </main>
  );
}
