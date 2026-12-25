(() => {
  const questions = [
    ["営業時間を教えて下さい。", "月曜日～土曜日（日曜休み）の8:00～17:00です。GW・お盆・年末年始は休業します。"],
    ["廃棄物の持ち込みはできますか？", "可能です。月曜日～土曜日の8:30～12:00、13:00～16:30に受け付けています。"],
    ["処分できない物はなにがありますか？", "<a href=\"/contact/info/\">持ち込みについて</a>をご参照ください。"],
    ["支払い方法はなにがありますか？", "現金と振込のみです。カード・電子マネーは使用できません。"],
    ["マニフェストを用意してもらうことはできますか？", "可能です。1枚50円で販売し、印字にも対応しています。"],
    ["コンテナではなく、その場で積込をしてもらえますか？", "可能です。積込手数料は1人当たり2,000円/㎥です。"],
    ["電子マニフェストは対応していますか？", "対応しています。"],
    ["荷下ろしを手伝ってもらえますか？", "お手伝いします。"],
    ["個人でコンテナは頼めますか？", "可能です。種類や量に合わせてご提案します。"]
  ];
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
          ${questions.map(([question]) => `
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

  function openQuestions() {
    choices.hidden = false;
    reply.hidden = true;
    panel.showModal();
    body.scrollTop = 0;
  }
  chat.querySelector('.faq-launch').addEventListener('click', openQuestions);

  choices.querySelectorAll('button').forEach((button, index) => {
    button.addEventListener('click', () => {
      lastQuestion = button;
      const [question, response] = questions[index];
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

  // Old FAQ bookmarks now point to the home page with this fragment.
  function openFromLink() {
    if (location.hash !== '#faq') return;
    history.replaceState(history.state, '', location.pathname + location.search);
    openQuestions();
  }
  window.addEventListener('hashchange', openFromLink);
  openFromLink();
})();
