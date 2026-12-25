// Reference-inspired presentation using photographs already in assets/.
const rdA = '/assets/';
const rdNav = [
  ['ホーム', '/'], ['事業案内', '/事業案内/'], ['収集運搬', '/事業案内/service1/'],
  ['中間処理', '/事業案内/service2/'], ['解体工事', '/事業案内/service3/'],
  ['会社概要', '/company/'], ['アクセス', '/access/'], ['採用情報', '/recruit/'],
  ['よくある質問', '/contact/question/']
];
const rdPath = decodeURI(location.pathname).replace(/index\.html$/, '').replace(/\/?$/, '/');
const rdButton = (label, url = '/contact/', secondary = false) => `<a class="rd-button${secondary ? ' rd-button-outline' : ''}" href="${url}">${label}<span aria-hidden="true">→</span></a>`;
const rdHeading = (en, title, lead = '') => `<div class="rd-heading"><span>${en}</span><h2>${title}</h2>${lead ? `<p>${lead}</p>` : ''}</div>`;
const rdHero = (title, lead, photo, actions = false) => `<section class="rd-hero" style="--hero-image:url('${rdA + photo}')"><div class="rd-wrap rd-hero-inner">${rdPath === '/' ? '<div class="rd-tag">MARUTOMI &nbsp; / &nbsp; TOYOHASHI</div>' : ''}<h1>${title}</h1><p>${lead}</p>${actions ? `<div class="rd-hero-actions">${rdButton('無料見積りを依頼')}${rdButton('事業内容を見る', '/事業案内/', true)}</div>` : ''}</div></section>`;
const rdStrip = (label, title, items) => `<section class="rd-strip"><div class="rd-wrap rd-strip-inner"><div class="rd-strip-title"><span>${label}</span><h2>${title}</h2></div><div class="rd-strip-items">${items.map(x => `<div><strong>${x[0]}</strong><p>${x[1]}</p></div>`).join('')}</div></div></section>`;
const rdCard = (title, description, visual, url) => `<a class="rd-photo-card" href="${url}">
    ${visual}
    <div>
      <h3>${title}</h3>
      <p>${description}</p>
      <span class="rd-arrow" aria-hidden="true">↗</span>
    </div>
  </a>`;

const rdPhotoCard = (title, description, photo, url) =>
  rdCard(title, description, `<img src="${rdA + photo}" alt="" loading="lazy">`, url);

// The service sheet has four columns and five rows with slightly different white margins.
const rdServiceArt = cell => {
  const x = [0, 33.25, 66.5, 100][cell % 4];
  const y = [1.5, 26.5, 52, 76.5, 100][Math.floor(cell / 4)];
  // Keep the adjacent artwork out of the two truck scenes in the bottom row.
  const crop = cell === 18 ? 'inset(5% 3% 0 0)' : 'inset(5% 0 0)';
  const trim = cell === 17 || cell === 18 ? `;clip-path:${crop}` : '';
  return `<span class="rd-service-art" aria-hidden="true" style="background-position:${x}% ${y}%${trim}"></span>`;
};

const rdProcess = (en, title, lead, items, id) => `<section class="rd-section rd-soft" id="${id}">
    ${rdHeading(en, title, lead)}
    <ol class="rd-wrap rd-collection-steps" style="--steps:${items.length}">
      ${items.map(([name, detail, art], index) => `<li>
        <span class="rd-collection-number">STEP ${index + 1}</span>
        ${art}
        <h3>${name}</h3>
        <p>${detail}</p>
      </li>`).join('')}
    </ol>
  </section>`;
const rdHeader = `<a class="skip" href="#main">本文へ移動</a><div class="rd-topbar"><div class="rd-wrap"><a href="tel:0532295001">0532-29-5001</a><a href="/contact/">お問い合わせ</a><a href="/access/">アクセス</a></div></div><header class="rd-header"><div class="rd-wrap rd-header-inner"><a class="rd-brand" href="/"><img src="${rdA}logo.png" alt=""><strong>有限会社 丸富</strong></a><button class="rd-menu" type="button" aria-label="メニューを開く" aria-expanded="false"><span></span><span></span><span></span></button><nav class="rd-nav" aria-label="メインメニュー">${rdNav.map(x => `<a href="${x[1]}"${rdPath === x[1] ? ' aria-current="page"' : ''}>${x[0]}</a>`).join('')}<a class="rd-nav-contact" href="/contact/">お問い合わせ　↗</a></nav></div></header>`;
const rdFooter = `<section class="rd-contact-band"><div class="rd-wrap"><div><h2>廃棄物のこと、まずはご相談ください。</h2><p>収集運搬・中間処理・解体工事のご相談、お見積りは無料です。</p></div><div class="rd-contact-cta"><a href="tel:0532295001">☎ 0532-29-5001</a><small>受付時間 8:00～17:00（日曜を除く）</small>${rdButton('お問い合わせ・無料見積り')}</div></div></section><footer class="rd-footer"><div class="rd-wrap rd-footer-main"><div><a class="rd-footer-brand" href="/">有限会社 丸富</a><p>〒441-3124 愛知県豊橋市寺沢町字睦美26番地5<br>TEL 0532-29-5001　FAX 0532-21-1773</p></div><nav aria-label="フッターメニュー">${rdNav.map(x => `<a href="${x[1]}">${x[0]}</a>`).join('')}<a href="/contact/">お問い合わせ</a></nav></div><div class="rd-wrap rd-copyright">© 有限会社丸富 All Rights Reserved.　<a href="/privacy-policy/">プライバシーポリシー</a></div></footer>`;

const rdNews = `<section class="rd-news">
  <h2>News &amp; Event</h2>
  <article>
    <time datetime="2026-12-25">2026.12.25</time>
    <h3>年末年始休業のお知らせ</h3>
    <p><span>2026年12月30日（水）</span>～<span>2027年1月5日（火）</span><br><span>1月6日（水）</span>より通常営業いたします。</p>
  </article>
  <article>
    <time datetime="2026-12-25">2026.12.25</time>
    <h3>ホームページをリニューアルしました</h3>
    <p>回収できる品目や作業の流れを、イラストで分かりやすくご紹介しています。</p>
  </article>
</section>`;

const rdHome = `<main id="main">${rdHero('現場を動かす。<br><span>この街のために。</span>','産業廃棄物の収集運搬・中間処理・解体工事。<br>豊橋から、愛知県全域と静岡県西部へ。','plant.jpeg',true)}<section class="rd-section">${rdHeading('OUR SERVICES','事業内容','廃棄物の収集運搬・中間処理・解体工事を通じて、資源の循環と地域の環境保全に貢献しています。')}<div class="rd-wrap rd-card-grid">${rdPhotoCard('収集運搬','廃棄物を安全・確実に収集し、適切な処理先へ運搬します。','container-truck.jpeg','/事業案内/service1/')}${rdPhotoCard('中間処理','選別・破砕を通じて再資源化し、最終処分量を減らします。','recycling-materials.jpeg','/事業案内/service2/')}${rdPhotoCard('解体工事','建物や内装の解体から廃棄物の処理まで対応します。','on-site-collection.jpeg','/事業案内/service3/')}</div></section>${rdStrip('OUR STRENGTH','丸富が選ばれる理由',[['自社中間処理施設','自社施設での選別・破砕を通じ、安定した処理を実現。'],['適正処理・再資源化','廃プラスチックや木くずなどの資源を再利用。'],['地域に根ざした対応','豊橋市を拠点に愛知県全域・静岡県西部へ。']])}<section class="rd-section rd-home-highlights"><div class="rd-wrap rd-highlight-grid"><a class="rd-highlight rd-environment" href="/company/"><h2>環境・社会貢献活動</h2><p>不法投棄の撤去作業や530運動など、地域のために取り組んでいます。</p><span>詳しく見る ›</span></a><a class="rd-highlight rd-permits" href="/company/#permits"><h2>許可一覧</h2><p>収集運搬・中間処理・解体工事に必要な許可をご案内します。</p><span>許可を見る ›</span></a></div><div class="rd-wrap rd-home-info"><section><h2>営業カレンダー</h2><div id="rd-calendar"></div></section>${rdNews}<section id="service-area"><h2>対応エリア</h2><strong>愛知県全域・静岡県西部</strong><img src="${rdA}service-area.png" width="1536" height="1024" alt="愛知県全域と静岡県西部を緑色で示した対応エリアの概略図" loading="lazy"><p>豊橋市を拠点に、地域の現場に対応します。</p></section></div></section></main>`;
const rdServices = `<main id="main">${rdHero('事業案内','収集運搬から中間処理、解体工事まで。','truck.jpeg')}<section class="rd-section">${rdHeading('OUR SERVICES','事業内容','現場の状況や廃棄物に合わせてご提案します。')}<div class="rd-wrap rd-card-grid">${rdPhotoCard('収集運搬','産業廃棄物を排出場所から処理施設へ運搬します。','container-truck.jpeg','/事業案内/service1/')}${rdPhotoCard('中間処理','選別・破砕で再資源化を進めます。','recycling-materials.jpeg','/事業案内/service2/')}${rdPhotoCard('解体工事','解体から廃棄物の処理まで一貫対応。','on-site-collection.jpeg','/事業案内/service3/')}</div></section>${rdStrip('ONE STOP SERVICE','収集から処理まで',[['収集運搬','愛知県・静岡県の現場へ'],['中間処理','自社施設で適正に処理'],['解体工事','建物・内装の解体に対応']])}</main>`;
// Each row of the illustration sheet contains four cells. The last row shows the collection steps.
const rdCollectionArt = cell => {
  const x = (cell % 4) * 100 / 3;
  const y = Math.floor(cell / 4) * 100 / 3;
  return `<span class="rd-collection-art" aria-hidden="true" style="background-position:${x}% ${y}%"></span>`;
};

const rdMaterials = [
  '燃え殻', '木くず', '紙くず', '廃プラスチック',
  '繊維くず', '汚泥', '廃油', '動植物性残渣',
  'がれき類', '金属くず', 'ガラス陶磁器くず'
];
const rdCollectionSteps = [
  ['お問い合わせ', '廃棄物の種類・量・発生場所などをお聞かせください。', rdCollectionArt(12)],
  ['お見積り・ご契約', 'ご相談内容に合わせてお見積りします。内容をご確認のうえ、ご契約ください。', rdCollectionArt(13)],
  ['回収', 'ご希望の日時・場所へ伺い、回収します。', rdCollectionArt(14)]
];

const rdCollectionGuide = `
  <section class="rd-section" id="materials">
    ${rdHeading('MATERIALS', '主な対象品目', '品目や回収方法はお気軽にご相談ください。')}
    <ul class="rd-wrap rd-materials">
      ${rdMaterials.map((name, index) => `<li>${rdCollectionArt(index)}${name}</li>`).join('')}
    </ul>
  </section>
  ${rdProcess('FLOW', '回収までの流れ', 'お問い合わせから回収まで、スムーズに対応します。', rdCollectionSteps, 'collection-flow')}`;

const rdCollection = `<main id="main">${rdHero('収集運搬','廃棄物の発生現場から中間処理施設・最終処分場まで運搬します。','container-truck.jpeg',true)}${rdCollectionGuide}<section class="rd-section">${rdHeading('VEHICLE & CONTAINER','車両・コンテナ紹介','現場の条件に合わせて適切な車両やコンテナをご提案します。')}<div class="rd-wrap rd-vehicle-grid">${[['4tパッカー車','packer.jpeg'],['4tコンテナ車','container-truck.jpeg'],['8㎥コンテナ','container-8.jpg'],['3㎥BOX','box-3.png']].map(x=>`<div><img src="${rdA+x[1]}" alt="${x[0]}" loading="lazy"><h3>${x[0]}</h3></div>`).join('')}</div></section></main>`;
const rdFleetNames = ['4tパッカー車 1台', '4tユニック車 1台', '4tコンテナ車 1台', '4tキャブオーバ 1台', '8tコンテナ車 1台', '3tコンテナ車 1台', '1㎥BOX', '2㎥BOX', '3㎥BOX', '4㎥コンテナ', '5㎥コンテナ', '8㎥コンテナ'];
const rdFleetPhotos = {
  '4tパッカー車 1台': 'packer.jpeg',
  '3tコンテナ車 1台': 'container-truck.jpeg',
  '3㎥BOX': 'box-3.png',
  '8㎥コンテナ': 'container-8.jpg'
};
const rdFleetGrid = `<div class="rd-wrap rd-vehicle-grid">${rdFleetNames.map(name => `<div class="rd-vehicle-card"><div class="rd-vehicle-photo"${rdFleetPhotos[name] ? ' style="position:relative;background:#fff"' : ''}>${rdFleetPhotos[name] ? `<img src="${rdA + rdFleetPhotos[name]}" alt="${name}" loading="lazy" style="position:absolute;inset:0;width:100%;height:100%;object-fit:contain;object-position:center">` : '<span>準備中</span>'}</div><h3>${name}</h3></div>`).join('')}</div>`;
const rdCollectionComplete = rdCollection.replace(/<div class="rd-wrap rd-vehicle-grid">[\s\S]*?<\/div><\/section><\/main>$/, rdFleetGrid + '</section></main>');
const rdProcessing = `<main id="main">${rdHero('中間処理','選別・破砕を通じて、資源の循環につなげます。','recycling-materials.jpeg',true)}
  <section class="rd-section">
    ${rdHeading('OUR SERVICES','中間処理の特長','廃棄物の減量化と再資源化に取り組んでいます。')}
    <div class="rd-wrap rd-card-grid rd-illustrated rd-four">
      ${rdCard('選別', '品目・材質に応じて分けます。', rdServiceArt(0), '#process')}
      ${rdCard('破砕・圧縮', '再利用しやすい形に整えます。', rdServiceArt(1), '#process')}
      ${rdCard('再資源化', 'RPFや燃料チップへつなげます。', rdServiceArt(2), '#process')}
      ${rdCard('減量化', '最終処分量の削減を目指します。', rdServiceArt(3), '#process')}
    </div>
  </section>
  ${rdStrip('TARGET MATERIALS','対象品目',[['廃プラスチック','RPF（固形燃料）へ'],['木くず','燃料チップへ'],['紙くず','再資源化へ'],['ガラス陶磁器くず','適正に処理']])}
  ${rdProcess('PROCESS','中間処理の流れ','搬入から選別・処理、再資源化まで。', [
    ['搬入', '事業所や工事現場から産業廃棄物を搬入します。', rdServiceArt(4)],
    ['選別', '品目や材質に応じて分けます。', rdServiceArt(5)],
    ['中間処理', '破砕・圧縮などの処理を行います。', rdServiceArt(6)],
    ['再資源化', 'RPFや燃料チップなどに再生します。', rdServiceArt(7)]
  ], 'process')}
</main>`;
const rdDemolition = `<main id="main">${rdHero('解体工事','豊橋市を中心に、解体から廃棄物の処理まで一貫して対応します。','on-site-collection.jpeg',true)}
  <section class="rd-section">
    ${rdHeading('OUR SERVICES','対応内容','建物の規模や用途に応じた解体工事から、残置物の撤去まで。')}
    <div class="rd-wrap rd-card-grid rd-illustrated">
      ${rdCard('内装解体', '店舗・事務所・住宅などの内装解体に対応します。', rdServiceArt(8), '#flow')}
      ${rdCard('建物解体', '建物の構造に合わせ、安全に作業します。', rdServiceArt(9), '#flow')}
      ${rdCard('不用品撤去', '解体工事に伴う不用品の搬出・回収もご相談ください。', rdServiceArt(10), '#flow')}
    </div>
  </section>
  ${rdProcess('FLOW','解体工事の流れ','お問い合わせから工事完了まで丁寧に対応します。', [
    ['お問い合わせ', '建物や工事内容についてご相談ください。', rdServiceArt(11)],
    ['現地確認・お見積り', '現地を確認し、お見積りします。', rdServiceArt(12)],
    ['工事着手', '近隣への配慮と安全管理のもと作業します。', rdServiceArt(13)],
    ['完了確認', '工事の仕上がりをご確認いただきます。', rdServiceArt(14)]
  ], 'flow')}
  ${rdStrip('OUR VALUE','丸富の強み',[['一貫対応','解体から廃棄物の処理まで'],['丁寧で確実な作業','安全と周辺環境に配慮'],['地域密着','豊橋市を中心に対応']])}</main>`;
const rdCompanyRows = [['会社名','有限会社丸富'],['代表者','巳山富生'],['所在地','〒441-3124 愛知県豊橋市寺沢町字睦美26番地5'],['電話・FAX','TEL 0532-29-5001 / FAX 0532-21-1773'],['創業・設立','丸富商店 創業 1977年 / 有限会社丸富 設立 1988年'],['資本金','600万円'],['事業内容','産業廃棄物処理業（中間処理）、産業廃棄物収集運搬業、建物解体'],['従業員数','12人（2022年11月現在）']];
const rdCompany = `<main id="main">${rdHero('会社概要','豊橋に根ざし、環境と向き合う。','truck.jpeg')}<section class="rd-section">${rdHeading('COMPANY PROFILE','会社情報')}<div class="rd-wrap rd-profile"><img src="${rdA}truck.jpeg" alt="丸富の車両" loading="lazy"><dl>${rdCompanyRows.map(x=>`<div><dt>${x[0]}</dt><dd>${x[1]}</dd></div>`).join('')}</dl></div></section><section class="rd-history"><div class="rd-wrap"><div><span>HISTORY</span><h2>沿革</h2><p>地域の環境保全と資源循環のために、歩みを重ねてきました。</p></div><ol>${[['1977','丸富商店を創業'],['1988','有限会社丸富を設立'],['1990','産業廃棄物収集運搬業許可取得'],['1998','寺沢工場を開設'],['2016','静岡県の収集運搬業許可取得'],['2020','解体工事業の許可取得'],['2022','トラックスケール導入']].map(x=>`<li><b>${x[0]}年</b>${x[1]}</li>`).join('')}</ol></div></section><section id="permits" class="rd-section">${rdHeading('PERMITS','許可一覧')}<div class="rd-wrap rd-permits">${[['産業廃棄物収集運搬業許可','愛知県','aichi-transport.pdf'],['産業廃棄物収集運搬業許可','静岡県','shizuoka-transport.pdf'],['産業廃棄物処分業許可','豊橋市','toyohashi-disposal.pdf'],['一般建設業許可（解体工事業）','愛知県','construction.pdf']].map(x=>`<a href="${rdA}permits/${x[2]}" target="_blank" rel="noopener"><span>▤</span><h3>${x[0]}</h3><p>${x[1]}</p><small>許可証を見る ›</small></a>`).join('')}</div></section></main>`;
const rdAccess = `<main id="main">${rdHero('アクセス','本社・寺沢工場へのご案内。','truck.jpeg')}
  <section class="rd-section">
    <div class="rd-wrap rd-access-grid"><div>${rdHeading('ACCESS','本社・寺沢工場')}<dl>${[['所在地','〒441-3124<br>愛知県豊橋市寺沢町字睦美26番地5'],['TEL','0532-29-5001'],['FAX','0532-21-1773'],['アクセス','23号線 豊橋東バイパス<br>小松原インターより約3分']].map(x=>`<div><dt>${x[0]}</dt><dd>${x[1]}</dd></div>`).join('')}</dl></div><div class="rd-map"><iframe src="${mapEmbedUrl}" title="有限会社丸富 本社・寺沢工場の地図" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe><a href="https://www.google.com/maps/search/?api=1&query=%E6%84%9B%E7%9F%A5%E7%9C%8C%E8%B1%8A%E6%A9%8B%E5%B8%82%E5%AF%BA%E6%B2%A2%E7%94%BA%E5%AD%97%E7%9D%A6%E7%BE%8E26%E7%95%AA%E5%9C%B05" target="_blank" rel="noopener">地図を開く ↗</a></div></div></section>
  ${rdProcess('DELIVERY FLOW','持込搬入の流れ','初めての方もスムーズにご利用いただけます。', [
    ['北側入口から計量器へ', '北側の入口からご入場ください。', rdServiceArt(15)],
    ['事務所で受付', 'マニフェストを提出し、受付を行います。', rdServiceArt(16)],
    ['荷下ろし', '係員の案内に従い、荷下ろしをします。', rdServiceArt(17)],
    ['再計量', '荷下ろし後、再度計量します。', rdServiceArt(18)],
    ['事務所へ', '計量票を確認して手続き完了です。', rdServiceArt(19)]
  ], 'delivery-flow')}
</main>`;
const rdRecruitItems = [['仕事内容','廃棄物の仕分け作業'],['応募資格','未経験者歓迎'],['雇用形態','正社員・パート・アルバイト'],['勤務地','寺沢工場（愛知県豊橋市寺沢町字睦美26番地5）'],['勤務時間','8:00～17:00（昼休憩1時間）※応相談'],['給与','応相談'],['休日休暇','日曜日、長期休暇、有給休暇'],['待遇','各種保険制度、退職金制度']];
const rdFormNotice = `<p class="rd-form-notice" role="note">フォームは現在メンテナンス中です。お電話またはLINEでご連絡ください。</p>`;
const rdRecruit = `<main id="main">${rdHero('採用情報','地域の環境を守る仕事を、ともに。','truck.jpeg')}<section class="rd-section"><div class="rd-wrap rd-recruit-intro"><img src="${rdA}on-site-collection.jpeg" alt="現場での作業" loading="lazy"><div><span>RECRUIT</span><h2>未経験の方も大歓迎。<br>幅広い世代が活躍しています。</h2><p>丸富では、未経験からスタートした社員も多数活躍しています。地域の環境を守る、やりがいのある仕事を私たちと一緒に始めませんか？</p>${rdButton('電話で応募する','tel:0532295001')}</div></div></section><section class="rd-section rd-soft">${rdHeading('RECRUITMENT','募集要項')}<div class="rd-wrap rd-recruit-table">${rdRecruitItems.map(x=>`<div><strong>${x[0]}</strong><span>${x[1]}</span></div>`).join('')}</div></section><section class="rd-section">${rdHeading('APPLICATION','応募について')}<div class="rd-wrap rd-form-intro"><p>ご応募・ご質問は電話またはLINEで承ります。</p><a href="tel:0532295001">☎ 0532-29-5001</a><a href="https://lin.ee/gRmGSXl" target="_blank" rel="noopener">LINEで応募する ↗</a>${rdFormNotice}</div></section></main>`;
const rdFaqItems = [['営業時間を教えて下さい。','月曜日～土曜日（日曜休み）の8:00～17:00です。GW・お盆・年末年始は休業します。'],['廃棄物の持ち込みはできますか？','可能です。月曜日～土曜日の8:30～12:00、13:00～16:30に受け付けています。'],['処分できない物はなにがありますか？','<a href="/contact/info/">持ち込みについて</a>をご参照ください。'],['支払い方法はなにがありますか？','現金と振込のみです。カード・電子マネーは使用できません。'],['マニフェストを用意してもらうことはできますか？','可能です。1枚50円で販売し、印字にも対応しています。'],['コンテナではなく、その場で積込をしてもらえますか？','可能です。積込手数料は1人当たり2,000円/㎥です。'],['電子マニフェストは対応していますか？','対応しています。'],['荷下ろしを手伝ってもらえますか？','お手伝いします。'],['個人でコンテナは頼めますか？','可能です。種類や量に合わせてご提案します。']];
const rdFaq = `<main id="main">${rdHero('よくある質問','お問い合わせの多いご質問をまとめました。','truck.jpeg')}<section class="rd-section">${rdHeading('FAQ','よくある質問','お客様からよくいただくご質問と、その回答をご案内します。')}<div class="rd-wrap rd-faq">${rdFaqItems.map(x=>`<details><summary><b>Q</b>${x[0]}</summary><div><b>A</b><p>${x[1]}</p></div></details>`).join('')}</div></section></main>`;
const rdContact = `<main id="main">${rdHero('お問い合わせ','お問い合わせ・お見積り・ご質問など、お気軽にご連絡ください。','truck.jpeg')}<section class="rd-section">${rdHeading('CONTACT','お問い合わせについて','お見積りは、ご契約の有無にかかわらず無料で承っております。')}<div class="rd-wrap rd-contact-cards"><div><h3>LINE 友だち追加</h3><p>写真の送付や簡単なご相談も、LINEで気軽にお問い合わせいただけます。</p>${rdButton('LINE 友だち追加','https://lin.ee/gRmGSXl')}</div><div><h3>☎ 0532-29-5001</h3><p>お電話でのご相談・お見積りもお気軽にご連絡ください。</p><small>受付時間 8:00～17:00（日曜を除く）</small>${rdButton('電話する','tel:0532295001')}</div></div></section><section class="rd-section rd-soft">${rdHeading('INQUIRY FORM','お問い合わせフォーム')}<div class="rd-wrap rd-form-intro"><p>現在フォームはメンテナンス中です。電話またはLINEをご利用ください。</p><a href="tel:0532295001">☎ 0532-29-5001</a><a href="https://lin.ee/gRmGSXl" target="_blank" rel="noopener">LINEで問い合わせる ↗</a></div></section></main>`;
const rdForm = (recruit = false) => `<section class="rd-section rd-form-section">${rdHeading(recruit ? 'APPLICATION FORM' : 'INQUIRY FORM', recruit ? '応募フォーム' : 'お問い合わせフォーム')}<div class="rd-wrap rd-form-panel"><p>下記のフォームは現在メンテナンス中です。お電話またはLINEでご連絡ください。</p><div class="rd-form-fields">${(recruit ? ['お名前','ふりがな','電話番号','メールアドレス','ご希望の雇用形態','お問い合わせ・ご要望'] : ['会社名','お名前','電話番号','メールアドレス','ご用件','メッセージ本文']).map((label, i) => `<label><span>${label}</span>${i === 5 ? '<textarea disabled></textarea>' : `<input type="text" disabled>`}</label>`).join('')}</div><button type="button" disabled>現在送信できません</button><div class="rd-form-help"><a href="tel:0532295001">電話 0532-29-5001</a><a href="https://lin.ee/gRmGSXl" target="_blank" rel="noopener">LINEで連絡する ↗</a></div></div></section>`;
const rdPages = {'/':rdHome,'/services/':rdServices,'/事業案内/':rdServices,'/事業案内/service1/':rdCollectionComplete,'/事業案内/service2/':rdProcessing,'/事業案内/service3/':rdDemolition,'/company/':rdCompany,'/access/':rdAccess,'/recruit/':rdRecruit.replace('</main>', rdForm(true) + '</main>'),'/contact/question/':rdFaq,'/contact/':rdContact.replace(/<section class="rd-section rd-soft">[\s\S]*?<\/section><\/main>$/, rdForm() + '</main>')};
if (rdPages[rdPath]) {
  document.getElementById('app').innerHTML = `<div class="redesign ${rdPath === '/' ? 'rd-home' : 'rd-sub'}">${rdHeader}${rdPages[rdPath]}${rdFooter}</div>`;
  if (typeof window !== 'undefined') {
    const menu = document.querySelector('.rd-menu');
    menu.addEventListener('click', () => {
      const open = menu.getAttribute('aria-expanded') !== 'true';
      menu.setAttribute('aria-expanded', String(open));
      menu.setAttribute('aria-label', open ? 'メニューを閉じる' : 'メニューを開く');
      document.querySelector('.rd-nav').classList.toggle('open', open);
    });
    const calendar = document.getElementById('rd-calendar');
    if (calendar) {
      const additionalClosures = {
        '2026-12': [12, 30, 31],
        '2027-1': [1, 2, 3, 4, 5, 16, 23]
      };
      let offset = 0;
      const render = () => {
        const date = new Date(); date.setDate(1); date.setMonth(date.getMonth() + offset);
        const year = date.getFullYear(), month = date.getMonth(), start = date.getDay(), days = new Date(year, month + 1, 0).getDate();
        const closedDays = additionalClosures[`${year}-${month + 1}`] ?? [];
        let cells = '日月火水木金土'.split('').map((day, index) => `<b class="${index === 0 ? 'sunday' : ''}">${day}</b>`).join('');
        for (let i = 0; i < start; i++) cells += '<i></i>';
        for (let day = 1; day <= days; day++) {
          const closed = (start + day - 1) % 7 === 0 || closedDays.includes(day);
          cells += `<span${closed ? ' class="closed" title="休業日" aria-label="' + day + '日、休業日"' : ''}>${day}</span>`;
        }
        calendar.innerHTML = `<div class="rd-cal-top"><button type="button" aria-label="前の月" data-month="-1">‹</button><strong>${year}年${month + 1}月</strong><button type="button" aria-label="次の月" data-month="1">›</button></div><div class="rd-cal-grid">${cells}</div><small><span class="rd-cal-closed-key"></span>ピンク：休業日</small>`;
      };
      calendar.addEventListener('click', event => { const button = event.target.closest('[data-month]'); if (button) { offset += Number(button.dataset.month); render(); } });
      render();
    }
  }
}
