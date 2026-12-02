/*
 * 이번 주 성가리스트 — 주차별 데이터
 *
 * 새 주일을 추가할 때는 HYMN_WEEKS 배열의 "맨 앞"에 항목을 추가합니다.
 * (맨 앞 항목이 '이번 주'로 표시되고, 나머지는 '지난 주' 목록에서 고를 수 있습니다.)
 *
 * videos 의 키는 HYMN_SOURCES 의 key 와 같아야 하며, 없는 버전은 생략해도 됩니다.
 *   id  : YouTube 영상 ID (https://www.youtube.com/watch?v=<id>)
 *   sec : 영상 길이(초)
 */

window.HYMN_SOURCES = [
  { key: "voice",    label: "테너 음성", channel: "석비오의 성가",   note: "테너 파트를 목소리로 부른 음원입니다. (1절 위주)" },
  { key: "practice", label: "파트 연습", channel: "MAA",             note: "테너 파트 연습용 영상입니다." },
  { key: "score",    label: "악보",      channel: "그라티아스 뮤직", note: "NWC 악보를 보며 듣는 테너 파트입니다. (전 절)" },
  { key: "full",     label: "전체 곡",   channel: "Hymns Catholic",  note: "파트 구분 없이 곡 전체를 듣는 음원입니다." }
];

window.HYMN_WEEKS = [
  {
    id: "0426",
    date: "2026-04-26",
    name: "부활 제4주일",
    note: "성소 주일",
    color: "백",
    playlist: {
      title: "0426",
      visibility: "비공개",
      url: "https://www.youtube.com/playlist?list=PLDKSn8lRj4Os"
    },
    sections: [
      {
        key: "entrance",
        label: "입당",
        hymns: [
          {
            no: 55,
            title: "착하신 목자",
            videos: {
              voice:    { id: "rcadaYVXNPg", sec: 60 },
              practice: { id: "WEe8W338fzw", sec: 98 },
              score:    { id: "uEoxQBbaFw8", sec: 194 },
              full:     { id: "RHnFlTm82A0", sec: 188 }
            }
          }
        ]
      },
      {
        key: "offertory",
        label: "봉헌",
        hymns: [
          {
            no: 221,
            title: "받아 주소서",
            videos: {
              voice:    { id: "vzPlEGjDv0Y", sec: 70 },
              practice: { id: "0PbwzxTlhBA", sec: 58 },
              score:    { id: "8uUsLMuc6UQ", sec: 132 },
              full:     { id: "UWV5GqCOBOo", sec: 172 }
            }
          },
          {
            no: 220,
            title: "생활한 제물",
            videos: {
              voice:    { id: "1h8jeiqIF8c", sec: 44 },
              practice: { id: "g0YQAOadAUA", sec: 36 },
              score:    { id: "FUAe53xhpvw", sec: 106 },
              full:     { id: "DfJJIDAM4iE", sec: 148 }
            }
          }
        ]
      },
      {
        key: "communion",
        label: "성체",
        hymns: [
          {
            no: 180,
            title: "주님의 작은 그릇",
            videos: {
              voice:    { id: "TPZ5vy3JWYg", sec: 91 },
              practice: { id: "v1EhaFtNho0", sec: 53 },
              score:    { id: "RuAElpuYxYM", sec: 203 },
              full:     { id: "-5Qc_tyDJA4", sec: 194 }
            }
          },
          {
            no: 165,
            title: "주의 잔치",
            videos: {
              voice:    { id: "WoDK4bJExeQ", sec: 72 },
              practice: { id: "-xxSbTR2Aa8", sec: 49 },
              score:    { id: "p7HFzLIEVuI", sec: 222 },
              full:     { id: "JmKw8BybyX8", sec: 226 }
            }
          }
        ]
      },
      {
        key: "dismissal",
        label: "파견",
        hymns: [
          {
            no: 128,
            title: "형제여 기뻐하라 알렐루야",
            videos: {
              voice:    { id: "niLN_iLoLaQ", sec: 40 },
              practice: { id: "Ho-G34NnXVA", sec: 60 },
              score:    { id: "xDSOvxSfR1k", sec: 144 },
              full:     { id: "p4jutXsQkHE", sec: 141 }
            }
          }
        ]
      }
    ]
  }
];
