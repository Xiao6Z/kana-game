// 五十音基础数据（包含清音）
const basicKanaData = [
    { hiragana: 'あ', katakana: 'ア', pronunciation: 'a' },
    { hiragana: 'い', katakana: 'イ', pronunciation: 'i' },
    { hiragana: 'う', katakana: 'ウ', pronunciation: 'u' },
    { hiragana: 'え', katakana: 'エ', pronunciation: 'e' },
    { hiragana: 'お', katakana: 'オ', pronunciation: 'o' },
    { hiragana: 'か', katakana: 'カ', pronunciation: 'ka' },
    { hiragana: 'き', katakana: 'キ', pronunciation: 'ki' },
    { hiragana: 'く', katakana: 'ク', pronunciation: 'ku' },
    { hiragana: 'け', katakana: 'ケ', pronunciation: 'ke' },
    { hiragana: 'こ', katakana: 'コ', pronunciation: 'ko' },
    { hiragana: 'さ', katakana: 'サ', pronunciation: 'sa' },
    { hiragana: 'し', katakana: 'シ', pronunciation: 'shi' },
    { hiragana: 'す', katakana: 'ス', pronunciation: 'su' },
    { hiragana: 'せ', katakana: 'セ', pronunciation: 'se' },
    { hiragana: 'そ', katakana: 'ソ', pronunciation: 'so' },
    { hiragana: 'た', katakana: 'タ', pronunciation: 'ta' },
    { hiragana: 'ち', katakana: 'チ', pronunciation: 'chi' },
    { hiragana: 'つ', katakana: 'ツ', pronunciation: 'tsu' },
    { hiragana: 'て', katakana: 'テ', pronunciation: 'te' },
    { hiragana: 'と', katakana: 'ト', pronunciation: 'to' },
    { hiragana: 'な', katakana: 'ナ', pronunciation: 'na' },
    { hiragana: 'に', katakana: 'ニ', pronunciation: 'ni' },
    { hiragana: 'ぬ', katakana: 'ヌ', pronunciation: 'nu' },
    { hiragana: 'ね', katakana: 'ネ', pronunciation: 'ne' },
    { hiragana: 'の', katakana: 'ノ', pronunciation: 'no' },
    { hiragana: 'は', katakana: 'ハ', pronunciation: 'ha' },
    { hiragana: 'ひ', katakana: 'ヒ', pronunciation: 'hi' },
    { hiragana: 'ふ', katakana: 'フ', pronunciation: 'fu' },
    { hiragana: 'へ', katakana: 'ヘ', pronunciation: 'he' },
    { hiragana: 'ほ', katakana: 'ホ', pronunciation: 'ho' },
    { hiragana: 'ま', katakana: 'マ', pronunciation: 'ma' },
    { hiragana: 'み', katakana: 'ミ', pronunciation: 'mi' },
    { hiragana: 'む', katakana: 'ム', pronunciation: 'mu' },
    { hiragana: 'め', katakana: 'メ', pronunciation: 'me' },
    { hiragana: 'も', katakana: 'モ', pronunciation: 'mo' },
    { hiragana: 'や', katakana: 'ヤ', pronunciation: 'ya' },
    { hiragana: 'ゆ', katakana: 'ユ', pronunciation: 'yu' },
    { hiragana: 'よ', katakana: 'ヨ', pronunciation: 'yo' },
    { hiragana: 'ら', katakana: 'ラ', pronunciation: 'ra' },
    { hiragana: 'り', katakana: 'リ', pronunciation: 'ri' },
    { hiragana: 'る', katakana: 'ル', pronunciation: 'ru' },
    { hiragana: 'れ', katakana: 'レ', pronunciation: 're' },
    { hiragana: 'ろ', katakana: 'ロ', pronunciation: 'ro' },
    { hiragana: 'わ', katakana: 'ワ', pronunciation: 'wa' },
    { hiragana: 'を', katakana: 'ヲ', pronunciation: 'wo' },
    { hiragana: 'ん', katakana: 'ン', pronunciation: 'n' }
];

// 浊音和半浊音
const dakuonData = [
    { hiragana: 'が', katakana: 'ガ', pronunciation: 'ga' },
    { hiragana: 'ぎ', katakana: 'ギ', pronunciation: 'gi' },
    { hiragana: 'ぐ', katakana: 'グ', pronunciation: 'gu' },
    { hiragana: 'げ', katakana: 'ゲ', pronunciation: 'ge' },
    { hiragana: 'ご', katakana: 'ゴ', pronunciation: 'go' },
    { hiragana: 'ざ', katakana: 'ザ', pronunciation: 'za' },
    { hiragana: 'じ', katakana: 'ジ', pronunciation: 'ji' },
    { hiragana: 'ず', katakana: 'ズ', pronunciation: 'zu' },
    { hiragana: 'ぜ', katakana: 'ゼ', pronunciation: 'ze' },
    { hiragana: 'ぞ', katakana: 'ゾ', pronunciation: 'zo' },
    { hiragana: 'だ', katakana: 'ダ', pronunciation: 'da' },
    { hiragana: 'ぢ', katakana: 'ヂ', pronunciation: 'ji' },
    { hiragana: 'づ', katakana: 'ヅ', pronunciation: 'zu' },
    { hiragana: 'で', katakana: 'デ', pronunciation: 'de' },
    { hiragana: 'ど', katakana: 'ド', pronunciation: 'do' },
    { hiragana: 'ば', katakana: 'バ', pronunciation: 'ba' },
    { hiragana: 'び', katakana: 'ビ', pronunciation: 'bi' },
    { hiragana: 'ぶ', katakana: 'ブ', pronunciation: 'bu' },
    { hiragana: 'べ', katakana: 'ベ', pronunciation: 'be' },
    { hiragana: 'ぼ', katakana: 'ボ', pronunciation: 'bo' },
    { hiragana: 'ぱ', katakana: 'パ', pronunciation: 'pa' },
    { hiragana: 'ぴ', katakana: 'ピ', pronunciation: 'pi' },
    { hiragana: 'ぷ', katakana: 'プ', pronunciation: 'pu' },
    { hiragana: 'ぺ', katakana: 'ペ', pronunciation: 'pe' },
    { hiragana: 'ぽ', katakana: 'ポ', pronunciation: 'po' }
];

// 拗音
const yoonData = [
    { hiragana: 'きゃ', katakana: 'キャ', pronunciation: 'kya' },
    { hiragana: 'きゅ', katakana: 'キュ', pronunciation: 'kyu' },
    { hiragana: 'きょ', katakana: 'キョ', pronunciation: 'kyo' },
    { hiragana: 'しゃ', katakana: 'シャ', pronunciation: 'sha' },
    { hiragana: 'しゅ', katakana: 'シュ', pronunciation: 'shu' },
    { hiragana: 'しょ', katakana: 'ショ', pronunciation: 'sho' },
    { hiragana: 'ちゃ', katakana: 'チャ', pronunciation: 'cha' },
    { hiragana: 'ちゅ', katakana: 'チュ', pronunciation: 'chu' },
    { hiragana: 'ちょ', katakana: 'チョ', pronunciation: 'cho' },
    { hiragana: 'にゃ', katakana: 'ニャ', pronunciation: 'nya' },
    { hiragana: 'にゅ', katakana: 'ニュ', pronunciation: 'nyu' },
    { hiragana: 'にょ', katakana: 'ニョ', pronunciation: 'nyo' },
    { hiragana: 'ひゃ', katakana: 'ヒャ', pronunciation: 'hya' },
    { hiragana: 'ひゅ', katakana: 'ヒュ', pronunciation: 'hyu' },
    { hiragana: 'ひょ', katakana: 'ヒョ', pronunciation: 'hyo' },
    { hiragana: 'みゃ', katakana: 'ミャ', pronunciation: 'mya' },
    { hiragana: 'みゅ', katakana: 'ミュ', pronunciation: 'myu' },
    { hiragana: 'みょ', katakana: 'ミョ', pronunciation: 'myo' },
    { hiragana: 'りゃ', katakana: 'リャ', pronunciation: 'rya' },
    { hiragana: 'りゅ', katakana: 'リュ', pronunciation: 'ryu' },
    { hiragana: 'りょ', katakana: 'リョ', pronunciation: 'ryo' },
    { hiragana: 'ぎゃ', katakana: 'ギャ', pronunciation: 'gya' },
    { hiragana: 'ぎゅ', katakana: 'ギュ', pronunciation: 'gyu' },
    { hiragana: 'ぎょ', katakana: 'ギョ', pronunciation: 'gyo' },
    { hiragana: 'じゃ', katakana: 'ジャ', pronunciation: 'ja' },
    { hiragana: 'じゅ', katakana: 'ジュ', pronunciation: 'ju' },
    { hiragana: 'じょ', katakana: 'ジョ', pronunciation: 'jo' },
    { hiragana: 'びゃ', katakana: 'ビャ', pronunciation: 'bya' },
    { hiragana: 'びゅ', katakana: 'ビュ', pronunciation: 'byu' },
    { hiragana: 'びょ', katakana: 'ビョ', pronunciation: 'byo' },
    { hiragana: 'ぴゃ', katakana: 'ピャ', pronunciation: 'pya' },
    { hiragana: 'ぴゅ', katakana: 'ピュ', pronunciation: 'pyu' },
    { hiragana: 'ぴょ', katakana: 'ピョ', pronunciation: 'pyo' }
];

// 合并所有五十音数据
const allKanaData = [...basicKanaData, ...dakuonData, ...yoonData];

// 游戏状态
let gameState = {
    currentRound: 0,
    totalRounds: 0,
    correctCount: 0,
    wrongCount: 0,
    wrongAnswers: [],
    questions: [],
    isWaiting: false,
    practiceMode: '2',
    lastAnswerCorrect: false
};

const STORAGE_KEY = 'fifty-sound-practice-mode';

function loadPracticeMode() {
    try {
        const savedMode = localStorage.getItem(STORAGE_KEY);
        if (savedMode === '1' || savedMode === '2') {
            gameState.practiceMode = savedMode;
        } else {
            gameState.practiceMode = '2';
        }
        const radioBtn = document.querySelector(`input[name="practice-mode"][value="${gameState.practiceMode}"]`);
        if (radioBtn) {
            radioBtn.checked = true;
        }
    } catch (e) {
        console.warn('无法加载设置:', e);
        gameState.practiceMode = '2';
    }
}

function savePracticeMode(mode) {
    try {
        localStorage.setItem(STORAGE_KEY, mode);
        gameState.practiceMode = mode;
    } catch (e) {
        console.warn('无法保存设置:', e);
        gameState.practiceMode = mode;
    }
}

// DOM 元素
const startScreen = document.getElementById('start-screen');
const gameScreen = document.getElementById('game-screen');
const resultScreen = document.getElementById('result-screen');
const roundsInput = document.getElementById('rounds-input');
const startBtn = document.getElementById('start-btn');
const currentRoundEl = document.getElementById('current-round');
const totalRoundsEl = document.getElementById('total-rounds');
const kanaCharEl = document.getElementById('kana-char');
const kanaTypeEl = document.getElementById('kana-type');
const answerInput = document.getElementById('answer-input');
const submitBtn = document.getElementById('submit-btn');
const feedbackEl = document.getElementById('feedback');
const statTotal = document.getElementById('stat-total');
const statCorrect = document.getElementById('stat-correct');
const statWrong = document.getElementById('stat-wrong');
const statRate = document.getElementById('stat-rate');
const wrongList = document.getElementById('wrong-list');
const wrongTbody = document.getElementById('wrong-tbody');
const restartBtn = document.getElementById('restart-btn');
const nextBtn = document.getElementById('next-btn');
const settingsBtn = document.getElementById('settings-btn');
const settingsPanel = document.getElementById('settings-panel');
const closeSettingsBtn = document.getElementById('close-settings');

// 数组随机排序函数
function shuffleArray(array) {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
}

// 显示界面
function showScreen(screen) {
    startScreen.classList.add('hidden');
    gameScreen.classList.add('hidden');
    resultScreen.classList.add('hidden');
    screen.classList.remove('hidden');
}

// 开始游戏
function startGame() {
    const totalRounds = parseInt(roundsInput.value);
    
    if (isNaN(totalRounds) || totalRounds <= 0) {
        alert('请输入有效的数字!');
        return;
    }
    
    const questions = shuffleArray([...allKanaData]).slice(0, totalRounds);
    
    gameState = {
        currentRound: 0,
        totalRounds,
        correctCount: 0,
        wrongCount: 0,
        wrongAnswers: [],
        questions,
        isWaiting: false,
        practiceMode: gameState.practiceMode,
        lastAnswerCorrect: false
    };
    
    totalRoundsEl.textContent = totalRounds;
    showScreen(gameScreen);
    askQuestion();
}

// 提问函数
function askQuestion() {
    if (gameState.currentRound >= gameState.totalRounds) {
        showResults();
        return;
    }
    
    gameState.currentRound++;
    const currentQuestion = gameState.questions[gameState.currentRound - 1];
    
    const showHiragana = Math.random() > 0.5;
    const displayChar = showHiragana ? currentQuestion.hiragana : currentQuestion.katakana;
    
    currentRoundEl.textContent = gameState.currentRound;
    kanaCharEl.textContent = displayChar;
    kanaTypeEl.textContent = showHiragana ? '(平假名)' : '(片假名)';
    
    gameState.currentQuestion = currentQuestion;
    gameState.showHiragana = showHiragana;
    
    answerInput.value = '';
    feedbackEl.textContent = '';
    feedbackEl.className = 'feedback';
    answerInput.disabled = false;
    submitBtn.disabled = false;
    nextBtn.classList.add('hidden');
    gameState.isWaiting = false;
    
    answerInput.focus();
}

// 提交答案
function submitAnswer() {
    if (gameState.isWaiting) return;
    
    const userAnswer = answerInput.value;
    if (!userAnswer.trim()) {
        alert('请输入读音!');
        return;
    }
    
    gameState.isWaiting = true;
    answerInput.disabled = true;
    submitBtn.disabled = true;
    
    const normalizedAnswer = userAnswer.toLowerCase().trim();
    const currentQuestion = gameState.currentQuestion;
    const showHiragana = gameState.showHiragana;
    const correctAnswer = currentQuestion.pronunciation;
    const otherChar = showHiragana ? currentQuestion.katakana : currentQuestion.hiragana;
    
    const isCorrect = normalizedAnswer === correctAnswer;
    gameState.lastAnswerCorrect = isCorrect;
    
    if (isCorrect) {
        feedbackEl.className = 'feedback correct';
        feedbackEl.innerHTML = `✓ 正确!<br>对应的${showHiragana ? '片假名' : '平假名'}: ${otherChar}`;
        gameState.correctCount++;
    } else {
        feedbackEl.className = 'feedback wrong';
        let feedbackHtml = `✗ 错误! 正确读音是: ${correctAnswer}<br>对应的${showHiragana ? '片假名' : '平假名'}: ${otherChar}`;
        
        const matchingKana = allKanaData.find(kana => kana.pronunciation === normalizedAnswer);
        if (matchingKana) {
            feedbackHtml += `<br>您输入的读音 "${normalizedAnswer}" 对应: 平假名 ${matchingKana.hiragana}, 片假名 ${matchingKana.katakana}`;
        }
        
        feedbackEl.innerHTML = feedbackHtml;
        gameState.wrongCount++;
        gameState.wrongAnswers.push({
            question: currentQuestion,
            userAnswer
        });
    }
    
    const mode = gameState.practiceMode;
    
    if (mode === '1') {
        if (isCorrect) {
            setTimeout(() => {
                askQuestion();
            }, 800);
        } else {
            nextBtn.classList.remove('hidden');
            nextBtn.focus();
        }
    } else {
        nextBtn.classList.remove('hidden');
        nextBtn.focus();
    }
}

// 显示结果
function showResults() {
    statTotal.textContent = gameState.totalRounds;
    statCorrect.textContent = gameState.correctCount;
    statWrong.textContent = gameState.wrongCount;
    statRate.textContent = ((gameState.correctCount / gameState.totalRounds) * 100).toFixed(1);
    
    // 显示错题详情
    if (gameState.wrongAnswers.length > 0) {
        wrongList.classList.remove('hidden');
        wrongTbody.innerHTML = '';
        
        gameState.wrongAnswers.forEach(item => {
            const normalizedUserAnswer = item.userAnswer.toLowerCase().trim();
            const matchingKana = allKanaData.find(kana => kana.pronunciation === normalizedUserAnswer);
            const correspondingHiragana = matchingKana ? matchingKana.hiragana : '-';
            const correspondingKatakana = matchingKana ? matchingKana.katakana : '-';
            
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${item.question.hiragana}</td>
                <td>${item.question.katakana}</td>
                <td>${item.question.pronunciation}</td>
                <td>${item.userAnswer}</td>
                <td>${correspondingHiragana}</td>
                <td>${correspondingKatakana}</td>
            `;
            wrongTbody.appendChild(tr);
        });
    } else {
        wrongList.classList.add('hidden');
    }
    
    showScreen(resultScreen);
}

// 重新开始
function restartGame() {
    showScreen(startScreen);
    roundsInput.focus();
}

// 事件绑定
startBtn.addEventListener('click', startGame);
submitBtn.addEventListener('click', submitAnswer);
restartBtn.addEventListener('click', restartGame);
nextBtn.addEventListener('click', askQuestion);

function openSettingsPanel() {
    settingsPanel.classList.remove('hidden');
    const overlay = document.createElement('div');
    overlay.className = 'settings-overlay';
    overlay.id = 'settings-overlay';
    document.body.appendChild(overlay);
    overlay.addEventListener('click', closeSettingsPanel);
}

function closeSettingsPanel() {
    settingsPanel.classList.add('hidden');
    const overlay = document.getElementById('settings-overlay');
    if (overlay) {
        overlay.remove();
    }
}

settingsBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (settingsPanel.classList.contains('hidden')) {
        openSettingsPanel();
    } else {
        closeSettingsPanel();
    }
});

closeSettingsBtn.addEventListener('click', closeSettingsPanel);

document.querySelectorAll('input[name="practice-mode"]').forEach(radio => {
    radio.addEventListener('change', (e) => {
        savePracticeMode(e.target.value);
    });
});

// 回车键提交
answerInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        submitAnswer();
    }
});

roundsInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        startGame();
    }
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !settingsPanel.classList.contains('hidden')) {
        closeSettingsPanel();
    }
});

loadPracticeMode();
roundsInput.focus();
