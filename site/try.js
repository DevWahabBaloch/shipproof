// Reads a folder in the browser and hands it to the scanner. Nothing is sent anywhere.
(() => {
  const box = document.getElementById('try-box');
  const status = document.getElementById('try-status');
  const result = document.getElementById('try-result');
  const input = document.getElementById('try-input');
  const SKIP = new Set(['.git', '.dart_tool', 'build', 'Pods', '.symlinks', 'ephemeral',
    'node_modules', '.gradle', '.idea', '.fvm', 'example', 'test_driver']);
  const TEXT = /\.(dart|rules|json|sql|gradle|kts|plist|xml|ya?ml|txt|env|properties|pem|key|cfg|ini|toml)$|(^|\/)\.env[\w.\-]*$|(^|\/)\.gitignore$/;
  const MAX_BYTES = 1024 * 1024, MAX_FILES = 20000;
  let busy = false;

  const el = (tag, props, ...children) => {
    const node = Object.assign(document.createElement(tag), props);
    node.append(...children);
    return node;
  };

  let engine;
  const loadEngine = () => engine ??= new Promise((ok, fail) => {
    const s = el('script', { src: 'scanner.js' });
    s.onload = ok;
    s.onerror = () => { engine = null; fail(new Error('The scanner did not load. Reload the page and try again.')); };
    document.head.append(s);
  });

  // Each source yields [path inside the project, () => Promise<File>].
  async function* fromHandle(dir, prefix = '') {
    for await (const [name, handle] of dir.entries()) {
      if (handle.kind === 'directory') { if (!SKIP.has(name)) yield* fromHandle(handle, prefix + name + '/'); }
      else yield [prefix + name, () => handle.getFile()];
    }
  }
  async function* fromEntry(dir, prefix = '') {
    const reader = dir.createReader();
    for (;;) {
      const batch = await new Promise((ok, fail) => reader.readEntries(ok, fail));
      if (!batch.length) return;
      for (const e of batch) {
        if (e.isDirectory) { if (!SKIP.has(e.name)) yield* fromEntry(e, prefix + e.name + '/'); }
        else yield [prefix + e.name, () => new Promise((ok, fail) => e.file(ok, fail))];
      }
    }
  }
  async function* fromList(files) {
    for (const f of files) {
      const parts = f.webkitRelativePath.split('/').slice(1);
      if (!parts.slice(0, -1).some(p => SKIP.has(p))) yield [parts.join('/'), async () => f];
    }
  }

  async function scan(name, source) {
    if (busy) return;
    busy = true;
    box.classList.add('busy');
    result.replaceChildren();
    status.textContent = 'Reading ' + name + '…';
    try {
      const paths = [], contents = {};
      for await (const [path, open] of source) {
        paths.push(path);
        if (paths.length > MAX_FILES) throw new Error('That folder has too many files. Pick the folder that holds pubspec.yaml.');
        if (!TEXT.test(path)) continue;
        try {
          const file = await open();
          if (file.size <= MAX_BYTES) contents[path] = await file.text();
        } catch { /* unreadable files are skipped, as on the command line */ }
      }
      await loadEngine();
      const out = JSON.parse(window.shipproofScan(JSON.stringify({ name, paths, contents })));
      if (out.error) status.textContent = out.error;
      else show(name, out.findings, out.report);
    } catch (e) {
      status.textContent = e.message || 'That folder could not be read.';
    } finally {
      busy = false;
      box.classList.remove('busy');
    }
  }

  function download(name, report) {
    const url = URL.createObjectURL(new Blob([report], { type: 'text/html' }));
    const a = el('a', { href: url, download: name + '-report.html' });
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function show(name, findings, report) {
    const count = s => findings.filter(f => f.severity === s).length;
    const hold = findings.some(f => f.severity === 'critical' || f.severity === 'high');
    status.textContent = '';
    const summary = ['critical', 'high', 'medium', 'low'].map(s => count(s) + ' ' + s).join(', ');
    result.append(
      el('div', { className: 'try-head' },
        el('strong', { className: 'try-stamp' + (hold ? '' : ' ok') }, hold ? 'HOLD' : 'NO BLOCKERS'),
        el('div', {}, el('h3', {}, name), el('p', {}, findings.length ? summary
          : 'No known release blockers found. Static checks cannot prove an app is secure.')),
        el('button', { className: 'btn', type: 'button', onclick: () => download(name, report) }, 'Download report')),
      ...findings.map((f, i) => {
        const where = f.file ? f.file + (f.line ? ':' + f.line : '') : '';
        const copy = el('button', { className: 'try-copy', type: 'button' }, 'Copy prompt for your coding agent');
        copy.onclick = async () => {
          const prompt = 'Fix this release issue in my Flutter app: ' + f.title + (where ? ' (' + where + ')' : '') + '. ' + f.fix + ' Run the tests afterwards and show proof.';
          try { await navigator.clipboard.writeText(prompt); copy.textContent = 'Copied'; }
          catch { copy.textContent = 'Could not copy'; }
        };
        const item = el('details', { className: 'try-item ' + f.severity, open: i === 0 },
          el('summary', {}, el('span', { className: 'try-sev' }, f.severity), ' ' + f.title),
          el('code', {}, where),
          el('p', {}, f.why),
          el('p', {}, el('b', {}, 'Fix: '), f.fix),
          copy);
        item.style.animationDelay = Math.min(i, 8) * 70 + 'ms';
        return item;
      }));
    result.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }

  document.getElementById('try-pick').addEventListener('click', async () => {
    if (!window.showDirectoryPicker) return input.click();
    let dir;
    try { dir = await window.showDirectoryPicker(); }
    catch (e) { if (e.name !== 'AbortError') input.click(); return; }
    scan(dir.name, fromHandle(dir));
  });
  input.addEventListener('change', () => {
    const files = [...input.files];
    if (files.length) scan(files[0].webkitRelativePath.split('/')[0], fromList(files));
    input.value = '';
  });
  // A folder dropped just outside the box must not navigate away from the page.
  addEventListener('dragover', e => e.preventDefault());
  addEventListener('drop', e => e.preventDefault());
  box.addEventListener('dragover', () => box.classList.add('over'));
  box.addEventListener('dragleave', () => box.classList.remove('over'));
  box.addEventListener('drop', e => {
    box.classList.remove('over');
    const entry = e.dataTransfer.items[0]?.webkitGetAsEntry?.();
    if (entry?.isDirectory) scan(entry.name, fromEntry(entry));
    else status.textContent = 'Drop the project folder itself, the one that holds pubspec.yaml.';
  });
})();
