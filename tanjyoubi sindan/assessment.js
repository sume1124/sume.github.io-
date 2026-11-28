'use strict';
const userNameInput = document.getElementById('user-name');
const monthInput = document.getElementById('birth-month');
const dayInput = document.getElementById('birth-day');
const assessmentButton = document.getElementById('assessment');
const resultDivision = document.getElementById('result-area');
const tweetDivision = document.getElementById('tweet-area');

assessmentButton.addEventListener(
  'click',
  () => {
    const userName = userNameInput.value;
    // 文字列を数値として扱うため 1 を掛ける
    const month = monthInput.value * 1;
    const day = dayInput.value * 1;
    if (userName.length === 0) {
      // 名前が空の時は処理を終了する
      return;
    }
    // 月が 整数でない時は処理を終了する
    if (!(month >= 1 && month <= 12 && month % 1 === 0)) {
      return;
    }
    if (!(day >= 1 && day <= 31 && day % 1 === 0)) {
      return;
    }
    // 存在しない日付の時は処理を終了する
    if (month === 2 && day > 29) {
      return;
    }
    if ((month === 4 || month === 6 || month === 9 || month === 11) && day > 30) {
      return;
    }

    // 診断結果表示エリアの作成
    resultDivision.innerText = '';
    
    // headerDivision の作成
    const headerDivision = document.createElement('div');
    headerDivision.setAttribute('class', 'card-header text-bg-primary py-2');
    headerDivision.innerText = '占い結果';

    // bodyDivision の作成
    const bodyDivision = document.createElement('div');
    bodyDivision.setAttribute('class', 'card-body py-2');

    const paragraph = document.createElement('p');
    paragraph.setAttribute('class', 'card-text mb-0');
    const result = assessment(userName, month, day);
    paragraph.innerText = result;
    bodyDivision.appendChild(paragraph);

    // resultDivision に Bootstrap のスタイルを適用する
    resultDivision.setAttribute('class', 'card d-inline-block');

    // headerDivision と bodyDivision を resultDivision に差し込む
    resultDivision.appendChild(headerDivision);
    resultDivision.appendChild(bodyDivision);

    // ツイートエリア
    tweetDivision.innerText = '';
    const anchor = document.createElement('a');
    const hrefValue =
      'https://x.com/intent/tweet?button_hashtag=' +
      encodeURIComponent('誕生日占い') +
      '&ref_src=twsrc%5Etfw';

    anchor.setAttribute('href', hrefValue);
    anchor.setAttribute('class', 'twitter-hashtag-button');
    anchor.setAttribute('data-text', result);
    anchor.innerText = 'Tweet #誕生日占い';

    tweetDivision.appendChild(anchor);

    const script = document.createElement('script');
    script.setAttribute('src', 'https://platform.twitter.com/widgets.js');
    tweetDivision.appendChild(script);
  }
);

userNameInput.addEventListener(
  'keydown',
  (event) => {
    if (event.key === 'Enter') {
      assessmentButton.dispatchEvent(new Event('click'))
    }
  }
)

monthInput.addEventListener(
  'keydown',
  (event) => {
    if (event.key === 'Enter') {
      assessmentButton.dispatchEvent(new Event('click'))
    }
  }
)

dayInput.addEventListener(
  'keydown',
  (event) => {
    if (event.key === 'Enter') {
      assessmentButton.dispatchEvent(new Event('click'))
    }
  }
)

const answers = [
  '###userName###の運勢は大吉です。思い切って新しいことを始めると、良い流れがやってきます。',
  '###userName###の運勢は中吉です。周りの人との会話から、大切なヒントが見つかるでしょう。',
  '###userName###の運勢は小吉です。焦らず一歩ずつ進めば、確実に前へ進めます。',
  '###userName###の運勢は吉です。身近な人への感謝を伝えると、運気がさらに上がります。',
  '###userName###の運勢は末吉です。今は準備の時期です。やがて努力が実を結びます。',
  '###userName###の運勢は大吉です。直感を信じて選んだ道が、良い結果につながります。',
  '###userName###の運勢は中吉です。意外な人との出会いが、世界を広げてくれます。',
  '###userName###の運勢は小吉です。部屋を整えると、頭の中もすっきりして運気が上向きます。',
  '###userName###の運勢は吉です。好きなことに時間を使うほど、運が味方してくれます。',
  '###userName###の運勢は末吉です。無理をせず休むことが、次の幸運への近道です。',
  '###userName###の運勢は中吉です。長く温めていた計画を動かすのに良いタイミングです。',
  '###userName###の運勢は大吉です。笑顔でいるだけで、周りに幸運が集まってきます。'
];

/**
 * 名前と誕生日を渡すと占い結果を返す関数
 * @param {string} userName ユーザの名前
 * @param {number} month 誕生月
 * @param {number} day 誕生日
 * @return {string} 占い結果
 */
function assessment(userName, month, day) {
  // 誕生月と誕生日から回答の添字を求める（同じ誕生日なら同じ結果になる）
  const index = (month * 31 + day) % answers.length;
  let result = answers[index];

  result = result.replaceAll('###userName###', userName);
  return result;
}
