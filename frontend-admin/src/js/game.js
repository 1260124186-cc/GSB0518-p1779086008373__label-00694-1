import { API } from './api.js';
import { Utils } from './utils.js';
import { CONFIG } from './config.js';

export class Game {
    constructor(ui) {
        this.ui = ui;
        this.state = {
            currentLevel: null,
            words: [], // { text: "word", solved: false, attempts: 0 }
            currentIndex: 0,
            currentWordState: {
                target: "",
                scrambled: [],
                placed: []
            },
            history: [] // { word: "word", correct: boolean }
        };
    }

    async startLevel(levelId, isRetry = false) {
        this.state.currentLevel = levelId;
        this.ui.showScreen('game');
        Utils.showLoading(true, '正在生成关卡单词...');

        try {
            let uniqueWords = [];

            if (isRetry) {
                // Load from storage if available
                const stored = Utils.store.get('last_session');
                if (stored && stored.levelId === levelId && stored.words.length === 10) {
                    uniqueWords = stored.words;
                }
            }

            // 如果没有从存储加载到足够的单词，则从 API 获取
            // 最多尝试 3 次，确保获得 10 个不重复的单词
            let attempts = 0;
            const maxAttempts = 3;

            while (uniqueWords.length < 10 && attempts < maxAttempts) {
                attempts++;
                const words = await API.generateWords(levelId);

                // Normalize and filter valid words
                const normalizedWords = words.map(w => w.toLowerCase().trim()).filter(w => /^[a-z]+$/.test(w));

                // Add new unique words to the list
                for (const word of normalizedWords) {
                    if (!uniqueWords.includes(word)) {
                        uniqueWords.push(word);
                        if (uniqueWords.length >= 10) break;
                    }
                }

                if (uniqueWords.length < 10) {
                    console.log(`Attempt ${attempts}: Got ${uniqueWords.length} unique words, need ${10 - uniqueWords.length} more`);
                }
            }

            if (uniqueWords.length < 10) {
                throw new Error(`无法生成足够的单词，仅获得 ${uniqueWords.length} 个`);
            }

            this.state.words = uniqueWords.slice(0, 10);

            // Save for retry
            Utils.store.set('last_session', {
                levelId,
                words: this.state.words
            });

            this.state.currentIndex = 0;
            this.state.history = [];
            this.loadWord(0);

        } catch (error) {
            Utils.showToast('生成失败: ' + error.message, 'error');
            this.ui.showScreen('home');
        } finally {
            Utils.showLoading(false);
        }
    }

    loadWord(index) {
        if (index >= this.state.words.length) {
            this.finishGame();
            return;
        }

        this.state.currentIndex = index;
        const word = this.state.words[index];

        // Scramble
        const letters = word.split('');
        const scrambled = Utils.shuffle([...letters]);

        this.state.currentWordState = {
            target: word,
            scrambled: scrambled.map((l, i) => ({ id: i, char: l, used: false })),
            placed: [] // Array of { id, char }
        };

        this.ui.updateGameView(this.state.currentLevel, index + 1, this.state.words.length);
        this.ui.renderWordPuzzle(this.state.currentWordState);
    }

    handleLetterClick(letterObj) {
        // 如果字母已被使用，检查是否在已放置的字母中，如果是则撤回
        if (letterObj.used) {
            const placedIndex = this.state.currentWordState.placed.findIndex(p => p.id === letterObj.id);
            if (placedIndex !== -1) {
                // 撤回：从已放置列表中移除
                this.state.currentWordState.placed.splice(placedIndex, 1);
                // 标记为未使用
                const letterInScramble = this.state.currentWordState.scrambled.find(l => l.id === letterObj.id);
                if (letterInScramble) letterInScramble.used = false;

                this.ui.renderWordPuzzle(this.state.currentWordState);
                this.ui.resetSlotStatus(); // 清除颜色状态
                return;
            }
            return; // 如果不在已放置列表中，不做任何操作
        }

        // 添加字母到已放置列表
        this.state.currentWordState.placed.push(letterObj);
        // 标记为已使用
        const letterInScramble = this.state.currentWordState.scrambled.find(l => l.id === letterObj.id);
        if (letterInScramble) letterInScramble.used = true;

        this.ui.renderWordPuzzle(this.state.currentWordState);
        this.checkWord();
    }

    handleSlotClick(index) {
        const placedLetter = this.state.currentWordState.placed[index];
        if (!placedLetter) return;

        // Remove from placed
        this.state.currentWordState.placed.splice(index, 1);
        // Mark as unused
        const letterInScramble = this.state.currentWordState.scrambled.find(l => l.id === placedLetter.id);
        if (letterInScramble) letterInScramble.used = false;

        this.ui.renderWordPuzzle(this.state.currentWordState);
        this.ui.resetSlotStatus(); // Clear colors
    }

    checkWord() {
        const currentWord = this.state.currentWordState.placed.map(l => l.char).join('');
        const targetWord = this.state.currentWordState.target;

        if (currentWord.length === targetWord.length) {
            if (currentWord === targetWord) {
                // Correct
                this.ui.showFeedback(true);
                // 确保音频已初始化（移动端必需）
                Utils.initAudio();
                Utils.speak(targetWord);

                // 检查是否是最后一个单词
                const isLastWord = this.state.currentIndex === this.state.words.length - 1;
                if (isLastWord) {
                    // 记录当前单词到历史
                    this.state.history.push({
                        word: this.state.words[this.state.currentIndex],
                        correct: true
                    });
                    // 延迟后自动跳转到结果页面
                    setTimeout(() => this.finishGame(), 1500);
                }
                // 非最后一个单词时，用户需要点击"下一个"按钮
            } else {
                // Wrong
                this.ui.showFeedback(false);
            }
        }
    }

    pronounceCurrent() {
        // 确保音频已初始化（移动端必需）
        Utils.initAudio();
        Utils.speak(this.state.currentWordState.target);
    }

    nextWord(wasCorrect = false) {
        // 检查是否是最后一个单词且已正确完成（已在 checkWord 中处理）
        const isLastWord = this.state.currentIndex === this.state.words.length - 1;
        if (isLastWord && wasCorrect) {
            // 最后一个单词正确时，已在 checkWord 中自动跳转，这里不重复处理
            return;
        }

        // Record history
        this.state.history.push({
            word: this.state.words[this.state.currentIndex],
            correct: wasCorrect
        });

        this.loadWord(this.state.currentIndex + 1);
    }

    skipWord() {
        this.nextWord(false);
    }

    resetCurrentWord() {
        this.loadWord(this.state.currentIndex);
    }

    finishGame() {
        this.ui.showResults(this.state.history);
    }
}
