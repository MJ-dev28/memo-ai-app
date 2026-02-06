import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { text } = await req.json();

    if (!text || text.trim() === "") {
      return NextResponse.json({ summary: "내용을 입력해주세요." });
    }

    // [로컬 요약 로직] 
    // 완벽주의를 위해: 단순히 자르는 게 아니라, 첫 번째 문장을 찾아 요약본처럼 만듭니다.
    const firstLine = text.split(/[.!?\n]/)[0]; 
    const mockSummary = firstLine.length > 30 
      ? firstLine.slice(0, 30) + "..." 
      : firstLine;

    // AI 느낌을 주기 위한 미세한 지연 시간 (0.3초)
    await new Promise((resolve) => setTimeout(resolve, 300));

    return NextResponse.json({ 
      summary: `📝 [요약 완료] ${mockSummary}` 
    });

  } catch (e) {
    return NextResponse.json({ summary: "데이터 처리 중 오류가 발생했습니다." });
  }
}