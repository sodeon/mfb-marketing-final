/**
 * 講者備忘錄同步視窗（完全離線可用，支援 file:// 單檔模式）
 * 按下 N 鍵開啟；可同步顯示當前講稿、下一步提示、演講計時器，並遙控簡報前後頁。
 */
export function createSpeakerNotesController(deckApi) {
  let notesWin = null;
  let timerSeconds = 0;
  let timerRunning = false;
  let timerInterval = null;

  const formatTime = (sec) => {
    const m = String(Math.floor(sec / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
    return `${m}:${s}`;
  };

  function renderTimer() {
    if (!notesWin || notesWin.closed) return;
    const clockEl = notesWin.document.getElementById('sn-clock');
    const toggleBtn = notesWin.document.getElementById('sn-timer-toggle');
    if (clockEl) clockEl.textContent = formatTime(timerSeconds);
    if (toggleBtn) toggleBtn.textContent = timerRunning ? '暫停計時' : '開始計時';
  }

  function startStopTimer() {
    if (timerRunning) {
      timerRunning = false;
      clearInterval(timerInterval);
      timerInterval = null;
    } else {
      timerRunning = true;
      timerInterval = setInterval(() => {
        timerSeconds += 1;
        renderTimer();
      }, 1000);
    }
    renderTimer();
  }

  function resetTimer() {
    timerSeconds = 0;
    renderTimer();
  }

  function sync() {
    if (!notesWin || notesWin.closed) return;
    const doc = notesWin.document;
    const state = deckApi.getState();
    const meta = deckApi.slidesMeta();
    const currentSlide = meta[state.slideIndex];
    if (!currentSlide) return;

    const progressEl = doc.getElementById('sn-progress');
    const titleEl = doc.getElementById('sn-title');
    const stepEl = doc.getElementById('sn-step');
    const noteEl = doc.getElementById('sn-note');
    const nextEl = doc.getElementById('sn-next');

    const sNum = String(state.slideIndex + 1).padStart(2, '0');
    const sTot = String(meta.length).padStart(2, '0');
    if (progressEl) progressEl.textContent = `Slide ${sNum} / ${sTot}`;
    if (titleEl) titleEl.textContent = currentSlide.title;
    if (stepEl) {
      stepEl.textContent = `${state.label}（Step ${state.stepIndex} / ${currentSlide.labels.length - 1}）`;
    }

    const currentNote =
      (currentSlide.notes && currentSlide.notes[state.label]) ||
      '（此步驟尚未填寫講稿，可於 slide 模組的 notes 欄位或 script.md 補充）';
    if (noteEl) noteEl.textContent = currentNote;

    let nextHint = '已達最後一個步驟';
    if (state.stepIndex + 1 < currentSlide.labels.length) {
      const nextLabel = currentSlide.labels[state.stepIndex + 1];
      const preview = currentSlide.notes?.[nextLabel] || '進入下一個動畫狀態';
      nextHint = `下一步（${nextLabel}）：${preview}`;
    } else if (state.slideIndex + 1 < meta.length) {
      const nextSlide = meta[state.slideIndex + 1];
      nextHint = `下一頁（${nextSlide.id}）：${nextSlide.title}`;
    }
    if (nextEl) nextEl.textContent = nextHint;
    renderTimer();
  }

  function openOrFocus() {
    if (notesWin && !notesWin.closed) {
      notesWin.focus();
      sync();
      return notesWin;
    }

    notesWin = window.open(
      '',
      'marketing-final-speaker-notes',
      'width=660,height=780,menubar=no,toolbar=no,location=no,status=no',
    );
    if (!notesWin) return null;

    notesWin.document.open();
    notesWin.document.write(`<!doctype html>
<html lang="zh-Hant">
<head>
  <meta charset="UTF-8" />
  <title>講者備忘錄｜Speaker Notes</title>
  <style>
    * { box-sizing: border-box; }
    body {
      margin: 0;
      padding: 24px;
      background: #141414;
      color: #F8F7F4;
      font-family: "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif;
      display: flex;
      flex-direction: column;
      gap: 18px;
      min-height: 100vh;
    }
    .topbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-bottom: 1px solid #2e2e2e;
      padding-bottom: 14px;
    }
    .badge {
      display: inline-block;
      padding: 4px 12px;
      border-radius: 999px;
      background: #E53935;
      color: #fff;
      font-weight: 700;
      font-size: 14px;
    }
    .timer-box {
      display: flex;
      align-items: center;
      gap: 10px;
    }
    #sn-clock {
      font-size: 28px;
      font-weight: 800;
      font-variant-numeric: tabular-nums;
      letter-spacing: 0.04em;
    }
    button {
      border: 1px solid #444;
      background: #242424;
      color: #F8F7F4;
      border-radius: 8px;
      padding: 8px 14px;
      font-size: 14px;
      font-weight: 600;
      cursor: pointer;
      font-family: inherit;
    }
    button:hover { background: #333; }
    button.primary { background: #E53935; border-color: #E53935; }
    h1 { margin: 0; font-size: 24px; }
    .step-meta { color: #a8a8a8; font-size: 15px; font-weight: 600; }
    .note-card {
      flex: 1;
      background: #1e1e1e;
      border: 1px solid #303030;
      border-radius: 14px;
      padding: 22px;
      font-size: 22px;
      line-height: 1.7;
      white-space: pre-wrap;
    }
    .next-card {
      background: #1a1a1a;
      border-left: 4px solid #E53935;
      border-radius: 8px;
      padding: 14px 16px;
      color: #d0d0d0;
      font-size: 15px;
      line-height: 1.5;
    }
    .controls {
      display: flex;
      gap: 12px;
      justify-content: space-between;
    }
    .controls button { flex: 1; padding: 12px; font-size: 16px; }
  </style>
</head>
<body>
  <div class="topbar">
    <span id="sn-progress" class="badge">Slide 01 / 01</span>
    <div class="timer-box">
      <span id="sn-clock">00:00</span>
      <button id="sn-timer-toggle" type="button">開始計時</button>
      <button id="sn-timer-reset" type="button">歸零</button>
    </div>
  </div>
  <div>
    <h1 id="sn-title">簡報標題</h1>
    <div id="sn-step" class="step-meta">step-0</div>
  </div>
  <div id="sn-note" class="note-card"></div>
  <div id="sn-next" class="next-card"></div>
  <div class="controls">
    <button id="sn-prev" type="button">← 上一步 (PageUp)</button>
    <button id="sn-next-btn" class="primary" type="button">下一步 (PageDown) →</button>
  </div>
</body>
</html>`);
    notesWin.document.close();

    notesWin.document.getElementById('sn-prev')?.addEventListener('click', () => deckApi.prev());
    notesWin.document.getElementById('sn-next-btn')?.addEventListener('click', () => deckApi.next());
    notesWin.document
      .getElementById('sn-timer-toggle')
      ?.addEventListener('click', () => startStopTimer());
    notesWin.document
      .getElementById('sn-timer-reset')
      ?.addEventListener('click', () => resetTimer());

    // 在備忘錄視窗按下簡報筆按鍵時，一樣同步操作主畫面
    notesWin.addEventListener('keydown', (e) => {
      if (e.code === 'ArrowRight' || e.code === 'Space' || e.code === 'PageDown') {
        e.preventDefault();
        deckApi.next();
      } else if (e.code === 'ArrowLeft' || e.code === 'PageUp') {
        e.preventDefault();
        deckApi.prev();
      }
    });

    notesWin.addEventListener('beforeunload', () => {
      clearInterval(timerInterval);
      timerInterval = null;
      timerRunning = false;
    });

    sync();
    return notesWin;
  }

  return {
    openOrFocus,
    sync,
    isOpen: () => Boolean(notesWin && !notesWin.closed),
  };
}
