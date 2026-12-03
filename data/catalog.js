/*
 * 성가 번호 → YouTube 영상 표
 *
 *   "번호": ["곡명", { voice: [영상ID, 길이(초)], practice: [...], score: [...], full: [...] }]
 *
 * 키(voice · practice · score · full)는 data/weeks.js 의 HYMN_SOURCES 와 같습니다.
 * 표에 없는 번호는 화면에서 'YouTube에서 테너 검색' 으로 찾아 주소를 붙여 넣어 연결할 수 있고,
 * 자주 쓰는 번호는 여기에 줄을 추가해 두면 다음부터 바로 재생됩니다.
 */
window.HYMN_CATALOG = {
  updated: "2026-12-02",
  hymns: {
    "55":  ["착하신 목자",              { voice: ["rcadaYVXNPg", 60], practice: ["WEe8W338fzw", 98], score: ["uEoxQBbaFw8", 194], full: ["RHnFlTm82A0", 188] }],
    "88":  ["임하소서 구세주여",        { voice: ["JqcUHs0IxaQ", 59], practice: ["ELb6CNIKa-Q", 47], score: ["vXAbQ-o2qdQ", 167], full: ["j5gX0NUji1s", 181] }],
    "89":  ["주 하느님 자비로이",       { voice: ["wFoJ62_ZtxY", 52], practice: ["SnqhMScOfKU", 39], score: ["cdhC0KGH-d8", 148], full: ["63AaI55VGJQ", 147] }],
    "128": ["형제여 기뻐하라 알렐루야", { voice: ["niLN_iLoLaQ", 40], practice: ["Ho-G34NnXVA", 60], score: ["xDSOvxSfR1k", 144], full: ["p4jutXsQkHE", 141] }],
    "157": ["예수 우리 맘에 오소서",    { voice: ["bMdOyeYBtpQ", 30], practice: ["tX0TI52sXsc", 78], score: ["qyYfgRXhFGo", 108], full: ["gNgu4lw-BRs", 113] }],
    "165": ["주의 잔치",                { voice: ["WoDK4bJExeQ", 72], practice: ["-xxSbTR2Aa8", 49], score: ["p7HFzLIEVuI", 222], full: ["JmKw8BybyX8", 226] }],
    "180": ["주님의 작은 그릇",         { voice: ["TPZ5vy3JWYg", 91], practice: ["v1EhaFtNho0", 53], score: ["RuAElpuYxYM", 203], full: ["-5Qc_tyDJA4", 194] }],
    "210": ["나의 생명 드리니",         { voice: ["Sv5kkdWOSfE", 41], practice: ["tih3vIAdBAo", 33], score: ["q5p_iBKhYwk", 176], full: ["HNi4NQCEY1c", 192] }],
    "220": ["생활한 제물",              { voice: ["1h8jeiqIF8c", 44], practice: ["g0YQAOadAUA", 36], score: ["FUAe53xhpvw", 106], full: ["DfJJIDAM4iE", 148] }],
    "221": ["받아 주소서",              { voice: ["vzPlEGjDv0Y", 70], practice: ["0PbwzxTlhBA", 58], score: ["8uUsLMuc6UQ", 132], full: ["UWV5GqCOBOo", 172] }],
    "498": ["예수여 기리리다",          { voice: ["mlCJJR4Sl2o", 55], practice: ["hVzlyN4ZeOk", 38], score: ["cgzz7v5S7TQ", 216], full: ["YyfkndkgiwQ", 211] }],
    "513": ["면병과 포도주",            { voice: ["yYOHlaUlWHc", 35], practice: ["Fe7he_1iEJk", 22], score: ["2bJ3LmbT880", 92], full: ["yvA3NbKvn-0", 93] }]
  }
};
