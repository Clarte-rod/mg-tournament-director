const checksumChecker = document.getElementById('checksum-check');
const checksumFile = document.getElementById('checksum-file');
const checksumResult = document.getElementById('checksum-file-result');
const checksumDropZone = document.getElementById('checksum-drop-zone');

if (globalThis.crypto?.subtle && typeof globalThis.File?.prototype.arrayBuffer === 'function') {
  const downloads = Array.from(document.querySelectorAll('[data-checksum-size]'), entry => ({
    size: Number(entry.dataset.checksumSize),
    platform: entry.querySelector('summary').textContent.trim(),
    digest: entry.querySelector('.checksum-value code').textContent.trim(),
  }));

  function showChecksumResult(state, message) {
    checksumResult.dataset.state = state;
    checksumResult.textContent = message;
  }

  async function verifyChecksum(file) {
    if (!file || checksumFile.disabled) return;

    // Web Crypto reads the entire file at once. Only read files that have a published size.
    const candidates = downloads.filter(download => download.size === file.size);
    if (candidates.length === 0) {
      showChecksumResult('mismatch', '一致しません。選んだファイルのサイズが、このページの配布ファイルと異なります。');
      return;
    }

    checksumFile.disabled = true;
    showChecksumResult('checking', 'ファイルを読み込んで照合しています…');
    try {
      const bytes = await crypto.subtle.digest('SHA-256', await file.arrayBuffer());
      const digest = Array.from(new Uint8Array(bytes), byte => byte.toString(16).padStart(2, '0')).join('');
      const match = candidates.find(download => download.digest === digest);

      if (match) {
        showChecksumResult('match', `一致しました。配布中の${match.platform}と同じファイルです。`);
      } else {
        showChecksumResult('mismatch', 'SHA-256が一致しません。ダウンロードしたファイルを確認してください。');
      }
    } catch {
      showChecksumResult('error', 'ファイルを読み取れませんでした。もう一度選ぶか、下の手順で手動照合してください。');
    } finally {
      checksumFile.disabled = false;
    }
  }

  function isFileDrag(event) {
    return Array.from(event.dataTransfer?.types ?? []).includes('Files');
  }

  checksumChecker.hidden = false;
  checksumFile.addEventListener('change', () => {
    const file = checksumFile.files[0];
    checksumFile.value = '';
    void verifyChecksum(file);
  });

  checksumDropZone?.addEventListener('dragover', event => {
    if (!isFileDrag(event)) return;
    event.preventDefault();
    event.dataTransfer.dropEffect = checksumFile.disabled ? 'none' : 'copy';
    checksumDropZone.classList.toggle('is-drag-over', !checksumFile.disabled);
  });

  checksumDropZone?.addEventListener('dragleave', event => {
    if (!(event.relatedTarget instanceof Node && checksumDropZone.contains(event.relatedTarget))) {
      checksumDropZone.classList.remove('is-drag-over');
    }
  });

  checksumDropZone?.addEventListener('drop', event => {
    const files = event.dataTransfer?.files;
    if (!files?.length && !isFileDrag(event)) return;
    event.preventDefault();
    checksumDropZone.classList.remove('is-drag-over');
    if (checksumFile.disabled) return;
    if (files?.length !== 1) {
      showChecksumResult('error', 'インストーラーを1つずつドロップしてください。');
      return;
    }
    void verifyChecksum(files[0]);
  });
}
