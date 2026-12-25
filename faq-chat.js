// Use the same questions and trusted answer markup as the FAQ page.
(() => {
  const mascot = '<img src="/assets/faq-mascot.webp" width="80" height="80" alt="">';
  const chat = document.createElement('div');
  chat.className = 'faq-chat';
  chat.innerHTML = `
    <button type="button" class="faq-launch" aria-haspopup="dialog" aria-controls="faq-panel">
      ${mascot}
      <span>よくある質問</span>
    </button>
    <dialog id="faq-panel" aria-labelledby="faq-heading">
      <div class="faq-bar">
        ${mascot}
        <h2 id="faq-heading">よくある質問</h2>
        <button type="button" class="faq-close" aria-label="閉じる" autofocus>×</button>
      </div>
      <div class="faq-body">
        <div class="faq-choices">
          <p>ご質問を選んでください。</p>
          ${rdFaqItems.map(([question]) => `
            <button type="button" class="faq-choice">${question}</button>`).join('')}
        </div>
        <div class="faq-reply" hidden>
          <p class="faq-asked"></p>
          <div class="faq-message">
            ${mascot}
            <p class="faq-answer" tabindex="-1"></p>
          </div>
          <button type="button" class="faq-back">ほかの質問を見る</button>
        </div>
      </div>
      <a class="faq-contact" href="/contact/">お問い合わせはこちら<span aria-hidden="true">→</span></a>
    </dialog>`;

  const panel = chat.querySelector('dialog');
  const body = panel.querySelector('.faq-body');
  const choices = panel.querySelector('.faq-choices');
  const reply = panel.querySelector('.faq-reply');
  const answer = reply.querySelector('.faq-answer');
  const back = reply.querySelector('.faq-back');
  let lastQuestion;

  chat.querySelector('.faq-launch').addEventListener('click', () => {
    choices.hidden = false;
    reply.hidden = true;
    panel.showModal();
    body.scrollTop = 0;
  });

  choices.querySelectorAll('button').forEach((button, index) => {
    button.addEventListener('click', () => {
      lastQuestion = button;
      const [question, response] = rdFaqItems[index];
      reply.querySelector('.faq-asked').textContent = question;
      answer.innerHTML = response;
      choices.hidden = true;
      reply.hidden = false;
      body.scrollTop = 0;
      answer.focus({preventScroll: true});
    });
  });

  back.addEventListener('click', () => {
    reply.hidden = true;
    choices.hidden = false;
    lastQuestion.focus();
  });
  panel.querySelector('.faq-close').addEventListener('click', () => panel.close());
  panel.addEventListener('click', event => {
    if (event.target === panel) panel.close();
  });
  document.body.append(chat);
})();
