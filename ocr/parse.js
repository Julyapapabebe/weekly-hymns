/*
 * 성가표에서 읽은 글 → 날짜 · 주일 이름 · 입당/봉헌/성체/파견 번호
 *
 * 화답송과 '신앙의 신비여' 줄은 번호를 가져오지 않습니다.
 * ocr/ocr.js 가 window.Hymns 의 sections · parseText · sectionAtStart 를 사용합니다.
 */
(() => {
  'use strict';

  const sections = [
    ['entrance', '입당', 'Entrance'], ['offertory', '봉헌', 'Offertory'],
    ['communion', '성체', 'Communion'], ['dismissal', '파견', 'Dismissal'],
  ];
  const blank = () => ({date: '', day: '', ...Object.fromEntries(sections.map(([key]) => [key, '']))});
  const normalize = value => String(value ?? '').normalize('NFKC').trim();
  const fields = { 입당: 'entrance', 봉헌: 'offertory', 성체: 'communion', 파견: 'dismissal' };
  const markers = /입[ \t]*당|봉[ \t]*헌|성[ \t]*체|파[ \t]*견|화[ \t]*답[ \t]*송|신[ \t]*앙[ \t]*의[ \t]*신[ \t]*비(?:[ \t]*여)?/g;

  // 이 글꼴에서는 "성체"가 "성제"로 읽히는 일이 잦습니다. 번호가 따라오는 줄 머리에서만 바로잡습니다.
  const rowText = s => normalize(s).replace(/^성[ \t]*제(?=[\s:_|.-]*\d)/, '성체');
  const sectionAtStart = text => fields[rowText(text).match(/^(입\s*당|봉\s*헌|성\s*체|파\s*견)/)?.[1].replace(/\s/g, '')] || '';

  /** "12/06", "12.6", "12월 6일", "1206" → "1206". 날짜가 아니면 빈 글자. */
  function dateKey(value) {
    const s = normalize(value);
    const m = /^(\d{1,2})\s*(?:[./-]|월)\s*(\d{1,2})(?:\s*일)?$/.exec(s) || /^(\d{2})(\d{2})$/.exec(s);
    if (!m || +m[1] < 1 || +m[1] > 12 || +m[2] < 1 ||
        +m[2] > [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][+m[1] - 1]) return '';
    return m[1].padStart(2, '0') + m[2].padStart(2, '0');
  }

  /** "221 220" → [221, 220]. 번호가 아닌 것이 섞이면 오류. */
  function numbers(value) {
    const s = normalize(value).replace(/(\d)\s*번/g, '$1');
    if (!s) return [];
    const tokens = s.split(/[\s,·ㆍ/]+/u);
    if (!tokens.every(x => /^\d{1,3}$/.test(x) && +x > 0)) throw Error('1~999 사이의 성가 번호를 띄어쓰기로 구분해 주세요.');
    return tokens.map(Number);
  }

  function parseText(raw) {
    const text = normalize(raw).replace(/\r/g, '');
    const out = blank();
    const d = text.match(/(?:^|\D)(\d{1,2}\s*(?:[/.]|월)\s*\d{1,2})(?!\d)/);
    const k = d && dateKey(d[1]);
    if (k) out.date = k.slice(0, 2) + '/' + k.slice(2);
    const day = text.match(/(대림|부활|연중|사순|성탄)\s*(?:제\s*)?(\d+)\s*주\s*일/);
    if (day) out.day = day[1] + ' 제' + day[2] + '주일';
    // 번호는 실제 항목 줄에만 붙입니다. ("성체 성혈 대축일" 같은 제목 줄에는 붙이지 않음)
    let carry = '';
    for (const original of text.split('\n')) {
      const line = rowText(original);
      const marks = [...line.matchAll(markers)];
      if (!marks.length && carry && /^[\s\d,·/번]+$/.test(line) && line.trim()) {
        try { out[carry] = numbers(line).join(' '); } catch { /* 애매한 줄은 비워 둡니다. */ }
      }
      carry = '';
      marks.forEach((m, i) => {
        const key = fields[m[0].replace(/\s/g, '')];
        if (!key) return;
        const tail = line.slice(m.index + m[0].length, marks[i + 1]?.index)
          .replace(/^[\s:：_|.-]*(?:성가\s*[:：]?)?[\s_|]*/, '').trim();
        if (!tail) { carry = key; return; }
        const run = tail.match(/^\d+(?:\s*번)?(?:[\s,/·ㆍ]+\d+(?:\s*번)?)*/)?.[0];
        if (!run || /^[가-힣A-Za-z\d]/.test(tail.slice(run.length))) return;
        try { out[key] = [out[key], numbers(run).join(' ')].filter(Boolean).join(' '); } catch { /* 사용자가 원본을 보고 확인합니다. */ }
      });
    }
    return out;
  }

  /** 날짜 줄의 주일 이름, 괄호 안의 메모와 전례색을 읽습니다. 예: "04/26 부활 제 4주일 / (성소 주일) (백)" */
  const COLORS = ['장미', '백', '홍', '녹', '자', '흑'];
  function parseExtras(raw) {
    const text = normalize(raw).replace(/\r/g, '');
    const out = {day: '', note: '', color: ''};
    const groups = [...text.matchAll(/[(\[]\s*([^()\[\]\n]{1,20}?)\s*[)\]]/g)].map(m => m[1].replace(/\s+/g, ' ').trim());
    for (const group of groups) {
      const compact = group.replace(/\s/g, '');
      if (COLORS.includes(compact)) { if (!out.color) out.color = compact; }
      else if (!out.note && /[가-힣]{2,}/.test(group) && !/^\d+절$/.test(compact)) out.note = group;
    }
    const line = text.split('\n').find(s => /(?:^|\D)\d{1,2}\s*[/.]\s*\d{1,2}(?!\d)/.test(s));
    if (line) {
      const rest = line.replace(/^.*?\d{1,2}\s*[/.]\s*\d{1,2}/, '').replace(/[(\[][^()\[\]]*[)\]]/g, ' ')
        .replace(/[^0-9A-Za-z가-힣 ]+/g, ' ').replace(/제\s+(\d)/g, '제$1').replace(/(\d)\s+주/g, '$1주')
        .replace(/\s+/g, ' ').trim();
      if (/[가-힣]{2,}/.test(rest) && rest.length <= 30) out.day = rest;
    }
    return out;
  }

  window.Hymns = {sections, blank, sectionAtStart, dateKey, numbers, parseText, parseExtras};
})();
