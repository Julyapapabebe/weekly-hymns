/*
 * 이번 주 성가리스트 — 기본으로 들어 있는 목록
 *
 * 목록은 화면의 '이미지 올리기' 로 만들어 공유 링크로 나누는 것이 기본이고,
 * 여기에는 처음 열었을 때 보여 줄 목록을 적어 둡니다. (맨 앞 항목이 먼저 보입니다)
 *
 *   md    : 날짜 MMDD
 *   color : 전례색 (백 · 홍 · 녹 · 자 · 장미)
 *   picks : 입당(entrance) · 봉헌(offertory) · 성체(communion) · 파견(dismissal) 성가 번호
 *
 * 각 번호의 영상은 data/catalog.js 에서 찾습니다.
 */

// 맨 앞 항목이 기본 음원입니다.
window.HYMN_SOURCES = [
  { key: "practice", label: "파트 연습", channel: "MAA",             note: "테너 파트 연습용 영상입니다." },
  { key: "voice",    label: "테너 음성", channel: "석비오의 성가",   note: "테너 파트를 목소리로 부른 음원입니다. (1절 위주)" },
  { key: "score",    label: "악보",      channel: "그라티아스 뮤직", note: "NWC 악보를 보며 듣는 테너 파트입니다. (전 절)" },
  { key: "full",     label: "전체 곡",   channel: "Hymns Catholic",  note: "파트 구분 없이 곡 전체를 듣는 음원입니다." }
];

window.HYMN_WEEKS = [
  {
    md: "1206",
    name: "대림 제2주일",
    note: "",
    color: "자",
    picks: { entrance: [89], offertory: [513, 210], communion: [157, 498], dismissal: [88] }
  },
  {
    md: "0426",
    name: "부활 제4주일",
    note: "성소 주일",
    color: "백",
    playlist: { title: "0426", visibility: "비공개", url: "https://www.youtube.com/playlist?list=PLDKSn8lRj4Os" },
    picks: { entrance: [55], offertory: [221, 220], communion: [180, 165], dismissal: [128] }
  }
];
