/* The output comes from check-examples.py. The web page never evaluates code. */
(() => {
  'use strict';
  const {el, zh} = MA;
  const t = (en, cn) => zh ? cn : en;
  const block = document.querySelector('.lesson-body pre.code > code.lang-python');
  const data = MA.data('ma-python');
  if (!block || !data) return;
  const pre = block.parentElement;
  const source = block.textContent;
  const result = data.sample;
  // If the text changed after the last test, keep the new example readable
  // without displaying measurements or a download for an earlier version.
  const verified = result && source.trim() === result.source.trim();
  const name = verified ? result.file : 'Python';
  const panel = el('div', {class:'py-example', role:'group', 'aria-label':name});
  const status = el('span', {class:'py-status', role:'status'});
  const copy = el('button', {type:'button', class:'w-btn', text:t('Copy code','复制代码')});
  const wrap = el('button', {type:'button', class:'w-btn', text:t('Wrap lines','自动换行')});
  const nameTag = el('span', {class:'py-language', text:'Python', title:name});
  const toolbar = el('div', {class:'py-bar'}, nameTag, wrap, copy);
  pre.before(panel);
  panel.append(toolbar, pre);
  pre.tabIndex = 0;
  pre.setAttribute('aria-label',name);

  const reflow = on => {
    wrap.setAttribute('aria-pressed', String(on));
    panel.classList.toggle('py-wrap',on);
  };
  reflow(window.matchMedia('(max-width: 680px)').matches);
  wrap.addEventListener('click', () => reflow(!panel.classList.contains('py-wrap')));
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(source.trimEnd() + '\n');
      status.textContent = t('Copied','已复制');
    } catch (_) {
      const selection = window.getSelection();
      if (!selection) return;
      const range = document.createRange();
      range.selectNodeContents(block);
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = t('Code selected. Use Copy on your device.','已选中代码，请使用设备的复制功能。');
    }
  });
  const footer = el('div',{class:'py-foot'},status);
  if (verified) {
    const output = el('pre', {class:'py-output', tabindex:0, text:result.output});
    const summary = el('summary', {text:t('Sample output','运行结果示例')});
    panel.append(el('details', {class:'py-run'}, summary, output));
    footer.append(el('a', {href:data.archive, download:'examples.zip',
      text:t('75 scripts & notebooks','75 个脚本与笔记本') + ' ↓'}));
  }
  panel.append(footer);
})();

