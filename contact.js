const copyButton = document.querySelector('.email-copy');
const address = copyButton.querySelector('span');
const status = document.querySelector('.copy-status');

copyButton.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(address.textContent);
    status.textContent = 'Email address copied.';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(address);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    status.textContent = 'Address selected. Use your device’s Copy command.';
  }
});
