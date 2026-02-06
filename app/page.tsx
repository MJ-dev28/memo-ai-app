"use client";

import { useState, useEffect } from "react";
// 방금 설치한 구글 공식 라이브러리를 불러옵니다.

export default function Home() {
  const [memo, setMemo] = useState<string>("");
  const [result, setResult] = useState<string>("");
  const [savedMemos, setSavedMemos] = useState<string[]>([]);

  // 저장된 메모 불러오기
  useEffect(() => {
    const memos = localStorage.getItem("savedMemos");
    if (memos) setSavedMemos(JSON.parse(memos));
  }, []);

const handleClick = async () => {
  if (!memo.trim()) {
    setResult("메모를 입력해주세요.");
    return;
  }

  setResult("AI가 요약 중입니다...");

  try {
    const res = await fetch("/api/summarize", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ text: memo }),
    });

    const data = await res.json();

    console.log("OpenAI response:", data);

    if (data.summary) {
      setResult(data.summary);

      const newSaved = [data.summary, ...savedMemos];
      setSavedMemos(newSaved);
      localStorage.setItem("savedMemos", JSON.stringify(newSaved));
    } else {
      setResult("요약 실패");
    }
  } catch (error) {
    setResult("서버 연결 오류 발생");
  }
};

const handleDelete = (index: number) => {
  const newSaved = savedMemos.filter((_, i) => i !== index);
  setSavedMemos(newSaved);
  localStorage.setItem("savedMemos", JSON.stringify(newSaved));
};

  return (
    <main style={{ padding: "40px 20px", maxWidth: "600px", margin: "auto", fontFamily: "'Pretendard', sans-serif" }}>
      <h1 style={{ textAlign: "center", marginBottom: "30px", color: "#1a73e8" }}>📝 AI 메모 정리 도우미</h1>

      <textarea
        value={memo}
        onChange={(e) => setMemo(e.target.value)}
        placeholder="정리할 내용을 입력하세요 (예: 회의 내용, 일기, 공부 기록 등)"
        rows={6}
        style={{ 
          width: "100%", 
          padding: "15px", 
          fontSize: "16px", 
          borderRadius: "12px", 
          border: "2px solid #e0e0e0",
          boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
          outline: "none",
          resize: "none"
        }}
      />

      <button
        onClick={handleClick}
        style={{
          width: "100%",
          marginTop: "15px",
          padding: "15px",
          fontSize: "18px",
          cursor: "pointer",
          backgroundColor: "#1a73e8",
          color: "white",
          border: "none",
          borderRadius: "12px",
          fontWeight: "bold",
          boxShadow: "0 4px 6px rgba(26, 115, 232, 0.2)"
        }}
      >
        AI로 깔끔하게 정리하기
      </button>

      {/* 결과창 */}
      <div
        style={{
          marginTop: "30px",
          padding: "20px",
          borderRadius: "12px",
          backgroundColor: "#f8f9fa",
          border: "1px solid #dee2e6",
          whiteSpace: "pre-wrap",
          lineHeight: "1.6",
          minHeight: "100px"
        }}
      >
        <h3 style={{ marginTop: 0, fontSize: "16px", color: "#5f6368" }}>✨ 정리 결과</h3>
        {result || "내용을 입력하고 버튼을 누르면 AI가 정리해줍니다."}
      </div>

      {/* 저장 목록 */}
      {savedMemos.length > 0 && (
        <div style={{ marginTop: "50px" }}>
          <h2 style={{ fontSize: "20px", borderBottom: "2px solid #f1f3f4", paddingBottom: "10px" }}>📂 저장된 메모</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {savedMemos.map((m, idx) => (
              <div
                key={idx}
                style={{
                  padding: "15px",
                  border: "1px solid #e8eaed",
                  borderRadius: "10px",
                  backgroundColor: "white",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  boxShadow: "0 1px 3px rgba(0,0,0,0.05)"
                }}
              >
                <span style={{ fontSize: "14px", color: "#3c4043", flex: 1, marginRight: "10px" }}>{m}</span>
                <button
                  onClick={() => handleDelete(idx)}
                  style={{
                    padding: "5px 10px",
                    cursor: "pointer",
                    border: "none",
                    backgroundColor: "#feeef0",
                    color: "#d93025",
                    borderRadius: "6px",
                    fontSize: "12px",
                    fontWeight: "bold"
                  }}
                >
                  삭제
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </main>
  );
}

