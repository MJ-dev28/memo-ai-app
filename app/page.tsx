"use client";

import { useState, useEffect } from "react";

export default function Home() {
  const [memo, setMemo] = useState<string>("");
  const [result, setResult] = useState<string>("");
  const [savedMemos, setSavedMemos] = useState<string[]>([]);
  // 횟수 제한 상태 추가
  const [usageCount, setUsageCount] = useState<number>(0);

  useEffect(() => {
    // 1. 저장된 메모 불러오기
    const memos = localStorage.getItem("savedMemos");
    if (memos) setSavedMemos(JSON.parse(memos));

    // 2. 사용 횟수 체크 및 초기화 로직
    const today = new Date().toLocaleDateString(); // 오늘 날짜 (예: 2024. 5. 21.)
    const lastDate = localStorage.getItem("lastUsageDate");
    const savedCount = localStorage.getItem("usageCount");

    if (lastDate !== today) {
      // 날짜가 바뀌었으면 카운트 리셋
      localStorage.setItem("lastUsageDate", today);
      localStorage.setItem("usageCount", "0");
      setUsageCount(0);
    } else {
      // 오늘 이미 쓴 기록이 있다면 불러오기
      setUsageCount(savedCount ? parseInt(savedCount) : 0);
    }
  }, []);

  const handleClick = async () => {
    if (!memo.trim()) {
      setResult("메모를 입력해주세요.");
      return;
    }

    // [13단계 핵심] 5회 제한 체크
    if (usageCount >= 5) {
      alert("오늘 무료 사용량(5회)을 모두 소진했습니다. 내일 다시 이용해주세요! 🚀");
      return;
    }

    setResult("AI가 요약 중입니다...");

    try {
      const res = await fetch("/api/summarize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: memo }),
      });

      const data = await res.json();

      if (data.summary) {
        setResult(data.summary);

        // 메모 저장
        const newSaved = [data.summary, ...savedMemos];
        setSavedMemos(newSaved);
        localStorage.setItem("savedMemos", JSON.stringify(newSaved));

        // [13단계 핵심] 사용 횟수 증가 및 저장
        const newCount = usageCount + 1;
        setUsageCount(newCount);
        localStorage.setItem("usageCount", newCount.toString());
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
      <h1 style={{ textAlign: "center", marginBottom: "10px", color: "#1a73e8" }}>📝 AI 메모 정리 도우미</h1>
      
      {/* 사용 횟수 표시 (사용자에게 긴장감을 줌) */}
      <p style={{ textAlign: "center", color: "#5f6368", marginBottom: "30px", fontSize: "14px" }}>
        오늘 남은 횟수: <span style={{ color: usageCount >= 5 ? "red" : "#1a73e8", fontWeight: "bold" }}>{5 - usageCount}</span> / 5회
      </p>

      <textarea
        value={memo}
        onChange={(e) => setMemo(e.target.value)}
        placeholder="정리할 내용을 입력하세요..."
        rows={6}
        style={{ 
          width: "100%", padding: "15px", fontSize: "16px", borderRadius: "12px", 
          border: "2px solid #e0e0e0", boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
          outline: "none", resize: "none"
        }}
      />

      <button
        onClick={handleClick}
        style={{
          width: "100%", marginTop: "15px", padding: "15px", fontSize: "18px",
          cursor: usageCount >= 5 ? "not-allowed" : "pointer",
          backgroundColor: usageCount >= 5 ? "#ccc" : "#1a73e8",
          color: "white", border: "none", borderRadius: "12px", fontWeight: "bold",
        }}
        disabled={usageCount >= 5}
      >
        {usageCount >= 5 ? "오늘 사용량 초과" : "AI로 깔끔하게 정리하기"}
      </button>

      {/* 결과창 및 저장 목록은 기존과 동일하므로 생략 (위 코드에 포함됨) */}
      <div style={{ marginTop: "30px", padding: "20px", borderRadius: "12px", backgroundColor: "#f8f9fa", border: "1px solid #dee2e6", whiteSpace: "pre-wrap", minHeight: "100px" }}>
        <h3 style={{ marginTop: 0, fontSize: "16px", color: "#5f6368" }}>✨ 정리 결과</h3>
        {result || "내용을 입력하고 버튼을 누르면 AI가 정리해줍니다."}
      </div>

      {savedMemos.length > 0 && (
        <div style={{ marginTop: "50px" }}>
          <h2 style={{ fontSize: "20px", borderBottom: "2px solid #f1f3f4", paddingBottom: "10px" }}>📂 저장된 메모</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {savedMemos.map((m, idx) => (
              <div key={idx} style={{ padding: "15px", border: "1px solid #e8eaed", borderRadius: "10px", backgroundColor: "white", display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <span style={{ fontSize: "14px", color: "#3c4043", flex: 1, marginRight: "10px" }}>{m}</span>
                <button onClick={() => handleDelete(idx)} style={{ padding: "5px 10px", cursor: "pointer", border: "none", backgroundColor: "#feeef0", color: "#d93025", borderRadius: "6px", fontSize: "12px" }}>삭제</button>
              </div>
            ))}
          </div>
        </div>
      )}
    </main>
  );
}