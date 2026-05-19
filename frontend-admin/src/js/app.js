import { Game } from './game.js';
import { UI } from './ui.js';
import { Utils } from './utils.js';

document.addEventListener('DOMContentLoaded', () => {
    const ui = new UI();
    const game = new Game(ui);

    // Initialize UI
    ui.renderLevels();

    // 初始化音频系统 - 在用户第一次交互时
    const initAudioOnInteraction = () => {
        Utils.initAudio();
        // 移除事件监听器，只需要初始化一次
        document.removeEventListener('touchstart', initAudioOnInteraction);
        document.removeEventListener('click', initAudioOnInteraction);
    };

    // 监听用户交互来初始化音频（移动端必需）
    document.addEventListener('touchstart', initAudioOnInteraction, { once: true });
    document.addEventListener('click', initAudioOnInteraction, { once: true });

    // Event Bindings

    // Level Selection
    ui.on('levelSelect', (levelId) => {
        // 确保音频已初始化
        Utils.initAudio();
        game.startLevel(levelId);
    });

    // Game Interactions
    ui.on('letterClick', (letterObj) => game.handleLetterClick(letterObj));
    ui.on('slotClick', (index) => game.handleSlotClick(index));

    // Buttons
    document.getElementById('btn-pronounce').onclick = () => {
        // 确保音频已初始化（移动端必需）
        Utils.initAudio();
        game.pronounceCurrent();
    };

    document.getElementById('btn-next').onclick = () => {
        // Check if word is complete/correct before allowing next?
        // Or just allow skipping? Requirement says "Next" and "Skip".
        // Usually "Next" implies finished. "Skip" implies give up.
        // For simplicity, Next checks correctness, if correct moves on.
        // If not correct, maybe it acts like "Submit"?
        // Let's make Next move on if correct, or just move on anyway if user wants to force it.
        // Based on typical flow: User fills slots -> Auto check -> If correct, show Next.
        // If user is stuck, they click Skip.
        // But the requirement has "Next", "Skip", "Reset".
        // Let's make "Next" only work if the word is filled.
        const isFilled = game.state.currentWordState.placed.length === game.state.currentWordState.target.length;
        if (isFilled) {
             // If it's filled, we check. If correct, we go next. If wrong, we stay?
             // The check happens automatically on fill.
             // So "Next" is primarily for after the success state.
             // But if the user clicks it while wrong, maybe we just move on?
             // Let's treat Next as "Confirm/Advance".
             game.nextWord(game.state.currentWordState.placed.map(l=>l.char).join('') === game.state.currentWordState.target);
        } else {
            Utils.showToast('请先完成单词拼写', 'info');
        }
    };

    document.getElementById('btn-skip').onclick = () => game.skipWord();
    document.getElementById('btn-reset').onclick = () => game.resetCurrentWord();

    // Result Screen Buttons
    document.getElementById('btn-retry').onclick = () => {
        if (game.state.currentLevel) {
            game.startLevel(game.state.currentLevel, true);
        }
    };

    document.getElementById('btn-new-game').onclick = () => {
        if (game.state.currentLevel) {
            game.startLevel(game.state.currentLevel, false);
        }
    };

    document.getElementById('btn-home').onclick = () => {
        ui.showScreen('home');
    };
});
