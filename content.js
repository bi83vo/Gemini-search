// content.js (高速化・最終版)
(async function() {
  const params = new URLSearchParams(window.location.search);
  const query = params.get('q');

  if (!query) return;

  // 指定されたセレクタ候補のいずれか一つに一致する要素が表示されるまで待つ関数
  async function waitForElement(selectors, timeout = 10000) {
    return new Promise(resolve => {
      const startTime = Date.now();
      const interval = setInterval(() => {
        if (Date.now() - startTime > timeout) {
          clearInterval(interval);
          resolve(null);
          return;
        }
        for (const selector of selectors) {
          const element = document.querySelector(selector);
          if (element) {
            clearInterval(interval);
            resolve(element);
            return;
          }
        }
      }, 100); // ★変更点：チェック間隔を500msから100msに短縮
    });
  }

  // 1. 入力欄を探す
  const inputElement = await waitForElement(['.ql-editor.textarea']);
  if (!inputElement) {
    console.error('Gemini Submitter: 入力欄が見つかりませんでした。');
    return;
  }

  // 2. テキストを入力し、イベントを発火
  inputElement.innerHTML = `<p>${query.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</p>`;
  inputElement.dispatchEvent(new Event('input', { bubbles: true }));
  
  // 3. 送信ボタンが押せる状態になるまで待機
  await new Promise(resolve => setTimeout(resolve, 200)); // ★変更点：待機時間を500msから200msに短縮

  // 4. 送信ボタンの可能性がありそうな名前をすべて試す
  const sendButtonSelectors = [
    'button[aria-label="送信"]',
    'button[aria-label="Send message"]',
    'button.send-button',
    '[data-testid="send-button"]'
  ];
  const sendButton = await waitForElement(sendButtonSelectors);
  
  if (sendButton) {
    // 5. 見つかったボタンをクリック
    sendButton.click();
  } else {
    // 6. もし見つからなかった場合、ユーザーに通知
    console.error('Gemini Submitter: 送信ボタンが見つかりませんでした。');
    alert('【Gemini拡張機能エラー】\n\n送信ボタンが見つかりませんでした。\nGeminiのサイトデザインが大幅に変更された可能性があります。');
  }
})();