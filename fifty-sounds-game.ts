import * as readline from 'readline';

// 五十音数据结构
interface KanaData {
  hiragana: string;
  katakana: string;
  pronunciation: string;
}

// 初始化readline接口
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// 五十音基础数据（包含清音）
const basicKanaData: KanaData[] = [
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

// 添加浊音和半浊音
const dakuonData: KanaData[] = [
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

// 添加拗音（Yōon）
const yoonData: KanaData[] = [
  // き行拗音
  { hiragana: 'きゃ', katakana: 'キャ', pronunciation: 'kya' },
  { hiragana: 'きゅ', katakana: 'キュ', pronunciation: 'kyu' },
  { hiragana: 'きょ', katakana: 'キョ', pronunciation: 'kyo' },
  
  // し行拗音
  { hiragana: 'しゃ', katakana: 'シャ', pronunciation: 'sha' },
  { hiragana: 'しゅ', katakana: 'シュ', pronunciation: 'shu' },
  { hiragana: 'しょ', katakana: 'ショ', pronunciation: 'sho' },
  
  // ち行拗音
  { hiragana: 'ちゃ', katakana: 'チャ', pronunciation: 'cha' },
  { hiragana: 'ちゅ', katakana: 'チュ', pronunciation: 'chu' },
  { hiragana: 'ちょ', katakana: 'チョ', pronunciation: 'cho' },
  
  // に行拗音
  { hiragana: 'にゃ', katakana: 'ニャ', pronunciation: 'nya' },
  { hiragana: 'にゅ', katakana: 'ニュ', pronunciation: 'nyu' },
  { hiragana: 'にょ', katakana: 'ニョ', pronunciation: 'nyo' },
  
  // ひ行拗音
  { hiragana: 'ひゃ', katakana: 'ヒャ', pronunciation: 'hya' },
  { hiragana: 'ひゅ', katakana: 'ヒュ', pronunciation: 'hyu' },
  { hiragana: 'ひょ', katakana: 'ヒョ', pronunciation: 'hyo' },
  
  // み行拗音
  { hiragana: 'みゃ', katakana: 'ミャ', pronunciation: 'mya' },
  { hiragana: 'みゅ', katakana: 'ミュ', pronunciation: 'myu' },
  { hiragana: 'みょ', katakana: 'ミョ', pronunciation: 'myo' },
  
  // り行拗音
  { hiragana: 'りゃ', katakana: 'リャ', pronunciation: 'rya' },
  { hiragana: 'りゅ', katakana: 'リュ', pronunciation: 'ryu' },
  { hiragana: 'りょ', katakana: 'リョ', pronunciation: 'ryo' },
  
  // ぎ行拗音（浊音）
  { hiragana: 'ぎゃ', katakana: 'ギャ', pronunciation: 'gya' },
  { hiragana: 'ぎゅ', katakana: 'ギュ', pronunciation: 'gyu' },
  { hiragana: 'ぎょ', katakana: 'ギョ', pronunciation: 'gyo' },
  
  // じ行拗音（浊音）
  { hiragana: 'じゃ', katakana: 'ジャ', pronunciation: 'ja' },
  { hiragana: 'じゅ', katakana: 'ジュ', pronunciation: 'ju' },
  { hiragana: 'じょ', katakana: 'ジョ', pronunciation: 'jo' },
  
  // び行拗音（浊音）
  { hiragana: 'びゃ', katakana: 'ビャ', pronunciation: 'bya' },
  { hiragana: 'びゅ', katakana: 'ビュ', pronunciation: 'byu' },
  { hiragana: 'びょ', katakana: 'ビョ', pronunciation: 'byo' },
  
  // ぴ行拗音（半浊音）
  { hiragana: 'ぴゃ', katakana: 'ピャ', pronunciation: 'pya' },
  { hiragana: 'ぴゅ', katakana: 'ピュ', pronunciation: 'pyu' },
  { hiragana: 'ぴょ', katakana: 'ピョ', pronunciation: 'pyo' }
];

// 合并所有五十音数据
const allKanaData = [...basicKanaData, ...dakuonData, ...yoonData];

// 状态接口
interface GameState {
  currentRound: number;
  totalRounds: number;
  correctCount: number;
  wrongCount: number;
  wrongAnswers: { question: KanaData; userAnswer: string }[];
  questions: KanaData[];
}

// 开始
function startGame() {
  console.log('================================');
  console.log('        五十音练习               ');
  console.log('================================\n');
  
  rl.question('请输入本轮练习的题目数量 (例如: 10, 15): ', (input) => {
    const totalRounds = parseInt(input);
    
    if (isNaN(totalRounds) || totalRounds <= 0) {
      console.log('请输入有效的数字!');
      rl.close();
      return;
    }
    
    // 随机选择指定数量的题目
    const questions = shuffleArray([...allKanaData]).slice(0, totalRounds);
    
    const gameState: GameState = {
      currentRound: 0,
      totalRounds,
      correctCount: 0,
      wrongCount: 0,
      wrongAnswers: [],
      questions
    };
    
    console.log(`\n开始练习! 共 ${totalRounds} 题\n`);
    askQuestion(gameState);
  });
}

// 提问函数
function askQuestion(gameState: GameState) {
  if (gameState.currentRound >= gameState.totalRounds) {
    showResults(gameState);
    return;
  }
  
  gameState.currentRound++;
  const currentQuestion = gameState.questions[gameState.currentRound - 1];
  
  // 随机选择显示平假名或片假名
  const showHiragana = Math.random() > 0.5;
  const displayChar = showHiragana ? currentQuestion.hiragana : currentQuestion.katakana;
  const otherChar = showHiragana ? currentQuestion.katakana : currentQuestion.hiragana;
  
  console.log(`问题 ${gameState.currentRound}/${gameState.totalRounds}:`);
  console.log(`显示: ${displayChar} (${showHiragana ? '平假名' : '片假名'})`);
  
  rl.question('请输入它的读音: ', (userAnswer) => {
    // 转换为小写并去除空格进行比较
    const normalizedAnswer = userAnswer.toLowerCase().trim();
    const correctAnswer = currentQuestion.pronunciation;
    
    if (normalizedAnswer === correctAnswer) {
      console.log('✓ 正确!');
      console.log(`对应的${showHiragana ? '片假名' : '平假名'}: ${otherChar}`);
      console.log('');
      gameState.correctCount++;
    } else {
      console.log(`✗ 错误! 正确读音是: ${correctAnswer}`);
      console.log(`对应的${showHiragana ? '片假名' : '平假名'}: ${otherChar}`);
      
      // 查找用户输入的读音实际对应的假名（如果存在）
      const matchingKana = allKanaData.find(kana => kana.pronunciation === normalizedAnswer);
      if (matchingKana) {
        console.log(`\n您输入的读音 "${normalizedAnswer}" 对应:`);
        console.log(`平假名: ${matchingKana.hiragana}, 片假名: ${matchingKana.katakana}`);
      }
      
      console.log('');
      gameState.wrongCount++;
      gameState.wrongAnswers.push({
        question: currentQuestion,
        userAnswer
      });
    }
    
    setTimeout(() => {
      askQuestion(gameState);
    }, 500);
  });
}

// 显示结果
function showResults(gameState: GameState) {
  console.log('================================');
  console.log('          练习完成!             ');
  console.log('================================\n');
  
  console.log(`总题数: ${gameState.totalRounds}`);
  console.log(`正确数: ${gameState.correctCount}`);
  console.log(`错误数: ${gameState.wrongCount}`);
  console.log(`正确率: ${((gameState.correctCount / gameState.totalRounds) * 100).toFixed(1)}%\n`);
  
  if (gameState.wrongAnswers.length > 0) {
    console.log('错误题目详情:');
    console.log('='.repeat(90));
    // 使用制表符来确保对齐
    console.log('平假名\t|\t片假名\t|\t正确读音\t| | |\t你的回答\t|\t对应平假名\t|\t对应片假名');
    console.log('='.repeat(90));
    
    gameState.wrongAnswers.forEach(item => {
      // 查找用户输入的读音实际对应的假名（如果存在）
      const normalizedUserAnswer = item.userAnswer.toLowerCase().trim();
      const matchingKana = allKanaData.find(kana => kana.pronunciation === normalizedUserAnswer);
      const correspondingHiragana = matchingKana ? matchingKana.hiragana : '';
      const correspondingKatakana = matchingKana ? matchingKana.katakana : '';
      
      // 使用制表符分隔各列，确保对齐
      console.log(
        `${item.question.hiragana}\t|\t` +
        `${item.question.katakana}\t|\t` +
        `${item.question.pronunciation}\t| | |\t` +
        `${item.userAnswer}\t|\t` +
        `${correspondingHiragana}\t|\t` +
        `${correspondingKatakana}`
      );
    });
    
    console.log('='.repeat(90) + '\n');
  }
  
  rl.question('是否重新开始练习? (y/n): ', (answer) => {
    if (answer.toLowerCase() === 'y') {
      console.log('\n');
      startGame();
    } else {
      console.log('\n谢谢使用五十音练习! 再见!');
      rl.close();
    }
  });
}

// 数组随机排序函数
function shuffleArray<T>(array: T[]): T[] {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
}

// 启动
startGame();

// 处理程序结束
rl.on('close', () => {
  process.exit(0);
});