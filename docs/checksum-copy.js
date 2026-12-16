for (const button of document.querySelectorAll('[data-copy-checksum]')) {
  const value = document.getElementById(button.dataset.copyChecksum);
  const status = button.closest('details').querySelector('[role="status"]');
  button.hidden = false;

  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(value.textContent.trim());
      status.textContent = 'コピーしました。';
    } catch {
      const selection = window.getSelection();
      if (!selection) {
        status.textContent = '値を選択してコピーしてください。';
        return;
      }
      const range = document.createRange();
      range.selectNodeContents(value);
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = '値を選択しました。コピーしてください。';
    }
  });
}
