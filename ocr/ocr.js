/*
 * 성가표 이미지 → 글자 인식 (브라우저 안에서만 동작, 이미지를 어디에도 보내지 않음)
 * 인식 엔진과 한국어 데이터는 ocr/vendor/ocr-ko.js 한 파일에 들어 있고, 처음 쓸 때만 불러옵니다.
 * 읽은 글을 번호로 바꾸는 규칙은 ocr/parse.js (window.Hymns) 에 있습니다.
 */
(() => {
  'use strict';
  let loading;
  function loadAssets() {
    if (window.HymnOcrAssets) return Promise.resolve(window.HymnOcrAssets);
    if (!loading) loading = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.onload = () => window.HymnOcrAssets ? resolve(window.HymnOcrAssets) : reject(Error('인식 데이터가 비어 있습니다.'));
      script.onerror = () => reject(Error('인식 엔진 파일을 열 수 없습니다. 앱 폴더 전체가 있는지 확인하세요.'));
      script.src = 'ocr/vendor/ocr-ko.js';
      document.head.append(script);
    }).catch(e => { loading = null; throw e; });
    return loading;
  }
  function scaled(image) {
    const w = image.naturalWidth, h = image.naturalHeight;
    const s = Math.min(2, 1650/w, 2500/h, Math.sqrt(3200000/(w*h)));
    const c = document.createElement('canvas');
    c.width = Math.max(1, Math.round(w*s)); c.height = Math.max(1, Math.round(h*s));
    const ctx = c.getContext('2d', {willReadFrequently:true});
    ctx.fillStyle = 'white'; ctx.fillRect(0, 0, c.width, c.height);
    ctx.drawImage(image, 0, 0, c.width, c.height);
    return c;
  }
  async function png(canvas) {
    const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
    if (!blob) throw Error('이미지를 변환하지 못했습니다.');
    return new Uint8Array(await blob.arrayBuffer());
  }
  // The pinned Tesseract worker protocol lets us terminate even during WASM/model initialization.
  function session(source, signal) {
    const url = URL.createObjectURL(new Blob([source], {type:'text/javascript'}));
    let worker;
    try { worker = new Worker(url); } finally { URL.revokeObjectURL(url); }
    let seq = 0, pending;
    function close() {
      worker.terminate();
      if (pending) { pending.reject(Error('인식이 중단되었습니다.')); pending = null; }
      signal.removeEventListener('abort', close);
    }
    signal.addEventListener('abort', close, {once:true});
    worker.onerror = () => {
      if (pending) pending.reject(Error('이 브라우저에서 인식 엔진을 실행할 수 없습니다.'));
      close();
    };
    worker.onmessage = ({data:m}) => {
      if (!pending || pending.id !== m.jobId || m.status === 'progress') return;
      const job = pending; pending = null;
      if (m.status === 'resolve') job.resolve(m.data); else job.reject(Error(String(m.data)));
    };
    function call(action, payload) {
      signal.throwIfAborted();
      return new Promise((resolve, reject) => {
        const jobId = String(++seq);
        pending = {id:jobId, resolve, reject};
        worker.postMessage({workerId:'choir',jobId,action,payload});
      });
    }
    return {call, close};
  }
  // Real lists have a wide gutter after the label, and another between hymn numbers.
  // Split on ink-free columns, never on a guessed fixed row index or hymn number.
  function numberCells(c, box) {
    const h = box.y1-box.y0;
    if (h < 8 || box.x1-box.x0 < 2*h) return [];
    const ctx = c.getContext('2d');
    const w = box.x1-box.x0;
    const pixels = ctx.getImageData(box.x0,box.y0,w,h).data;
    const groups = [];
    for (let x=0; x<w; x++) {
      let count = 0;
      for (let y=0; y<h; y++) {
        const i = (y*w+x)*4;
        if ((pixels[i]+2*pixels[i+1]+pixels[i+2])/4 < 145) count++;
      }
      if (count < Math.max(2,h*.04)) continue;
      const prev = groups.at(-1);
      if (!prev || x-prev.right > Math.max(8,h*.57)) groups.push({left:x,right:x});
      else prev.right = x;
    }
    if (groups.length < 2 || groups.length > 7) return [];
    return groups.slice(1).map(({left,right}) => {
      const sw=right-left+1, pad=Math.ceil(h*.25), crop=document.createElement('canvas');
      crop.width=sw+2*pad; crop.height=h+2*pad;
      const cx=crop.getContext('2d');
      cx.fillStyle='white'; cx.fillRect(0,0,crop.width,crop.height);
      cx.drawImage(c,box.x0+left,box.y0,sw,h,pad,pad,sw,h);
      return crop;
    });
  }
  async function recognize(image, signal, say) {
    say('한국어 인식 엔진을 여는 중입니다.');
    const assets = await loadAssets();
    signal.throwIfAborted();
    const w = session(assets.worker,signal);
    try {
      const language = Uint8Array.from(atob(assets.language), c => c.charCodeAt(0));
      await w.call('load', {options:{lstmOnly:true}});
      await w.call('loadLanguage', {langs:[{code:'kor',data:language}],options:{lstmOnly:true,cacheMethod:'none'}});
      await w.call('initialize', {langs:'kor',oem:1,config:{}});
      const c=scaled(image);
      const read = async (canvas, options, output) => w.call('recognize', {image:await png(canvas),options,output});
      say('날짜와 전례 항목을 읽고 있습니다.');
      const full = await read(c,{tessedit_pageseg_mode:'6',preserve_interword_spaces:'1'},{text:true,blocks:true});
      const draft = Hymns.parseText(full.text);
      const notes = [];
      const lines = (full.blocks || []).flatMap(b => b.paragraphs.flatMap(p => p.lines));
      const rowCounts = {};
      for (const line of lines) {
        const key = Hymns.sectionAtStart(line.text);
        if (key) rowCounts[key] = (rowCounts[key] || 0) + 1;
      }
      for (const line of lines) {
        const key=Hymns.sectionAtStart(line.text);
        if (!key || rowCounts[key] !== 1 || /절|주일|대축일/.test(line.text)) continue;
        const cells = numberCells(c,line.bbox);
        if (!cells.length) continue;
        const kr = Hymns.sections.find(([k])=>k===key)[1];
        say(kr + ' 번호 칸을 따로 읽어 대조하고 있습니다.');
        const ns = [];
        for (const cell of cells) {
          const r = await read(cell, {tessedit_pageseg_mode:'8',tessedit_char_whitelist:'0123456789'}, {text:true});
          const s=r.text.trim();
          if (!/^[1-9]\d{0,2}$/.test(s)) break;
          ns.push(Number(s));
        }
        if (ns.length !== cells.length) { notes.push(kr); continue; }
        const refined = ns.join(' ');
        if (draft[key] && draft[key] !== refined) notes.push(kr);
        draft[key]=refined;
      }
      return {draft,notes,raw:full.text};
    } finally { w.close(); }
  }
  // 이미지를 고르는 동안 인식 엔진 파일을 미리 받아 두면 인식이 조금 빨리 시작됩니다.
  const preload = () => { loadAssets().catch(() => {}); };
  window.HymnOCR = {recognize, preload};
})();
