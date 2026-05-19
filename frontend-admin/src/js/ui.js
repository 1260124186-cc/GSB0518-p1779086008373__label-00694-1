import { CONFIG } from './config.js';
import { Utils } from './utils.js';

export class UI {
    constructor() {
        this.screens = {
            home: document.getElementById('home-screen'),
            game: document.getElementById('game-screen'),
            results: document.getElementById('results-screen')
        };

        this.elements = {
            levelGrid: document.getElementById('level-grid'),
            levelTitle: document.getElementById('game-level-title'),
            progressFill: document.getElementById('progress-fill'),
            progressText: document.getElementById('progress-text'),
            slotsContainer: document.getElementById('slots-container'),
            lettersContainer: document.getElementById('letters-container'),
            correctList: document.getElementById('correct-list'),
            wrongList: document.getElementById('wrong-list')
        };

        this.callbacks = {};
    }

    on(event, callback) {
        this.callbacks[event] = callback;
    }

    trigger(event, ...args) {
        if (this.callbacks[event]) this.callbacks[event](...args);
    }

    showScreen(screenId) {
        Object.values(this.screens).forEach(el => el.classList.add('hidden'));
        this.screens[screenId].classList.remove('hidden');
    }

    renderLevels() {
        this.elements.levelGrid.innerHTML = '';
        Object.values(CONFIG.LEVELS).forEach(level => {
            const card = document.createElement('div');
            card.className = 'card level-card';
            card.setAttribute('data-level', level.id);

            // 根据关卡ID选择不同的图标
            const icons = {
                1: 'fa-cube',
                2: 'fa-magic',
                3: 'fa-exchange-alt',
                4: 'fa-layer-group',
                5: 'fa-puzzle-piece'
            };

            card.innerHTML = `
                <div class="level-title">
                    <i class="fas ${icons[level.id] || 'fa-star'}" aria-hidden="true"></i>
                    ${level.title}
                </div>
                <div class="level-desc">${level.desc}</div>
            `;
            card.onclick = () => this.trigger('levelSelect', level.id);
            this.elements.levelGrid.appendChild(card);
        });
    }

    updateGameView(levelId, current, total) {
        const level = CONFIG.LEVELS[levelId];
        this.elements.levelTitle.textContent = level.title;

        const percentage = ((current - 1) / total) * 100;
        this.elements.progressFill.style.width = `${percentage}%`;
        this.elements.progressText.textContent = `${current} / ${total}`;
    }

    renderWordPuzzle(state) {
        // Render Slots
        this.elements.slotsContainer.innerHTML = '';
        const targetLength = state.target.length;

        // Create slots based on target length
        for (let i = 0; i < targetLength; i++) {
            const slot = document.createElement('div');
            const placedLetter = state.placed[i];

            slot.className = `slot ${placedLetter ? 'filled' : ''}`;
            slot.textContent = placedLetter ? placedLetter.char : '';

            if (placedLetter) {
                slot.onclick = () => this.trigger('slotClick', i);
            }

            this.elements.slotsContainer.appendChild(slot);
        }

        // Render Letters
        this.elements.lettersContainer.innerHTML = '';
        state.scrambled.forEach(letterObj => {
            const btn = document.createElement('div');
            btn.className = `letter-btn ${letterObj.used ? 'used' : ''}`;
            btn.textContent = letterObj.char;
            btn.onclick = () => this.trigger('letterClick', letterObj);
            this.elements.lettersContainer.appendChild(btn);
        });
    }

    showFeedback(isCorrect) {
        const slots = this.elements.slotsContainer.querySelectorAll('.slot');
        slots.forEach(slot => {
            slot.classList.remove('correct', 'wrong');
            slot.classList.add(isCorrect ? 'correct' : 'wrong');
        });

        if (isCorrect) {
            Utils.showToast('正确！太棒了！', 'success');
            // 确保音频已初始化（移动端必需）
            Utils.initAudio();
            // 播放鼓励音效 - 稍微延迟以确保视觉反馈先显示
            setTimeout(() => {
                Utils.playSuccessSound();
            }, 100);
        } else {
            Utils.showToast('再试一次！', 'error');
            // 确保音频已初始化（移动端必需）
            Utils.initAudio();
            // 播放失败音效 - 稍微延迟以确保视觉反馈先显示
            setTimeout(() => {
                Utils.playErrorSound();
            }, 100);
        }
    }

    resetSlotStatus() {
        const slots = this.elements.slotsContainer.querySelectorAll('.slot');
        slots.forEach(slot => {
            slot.classList.remove('correct', 'wrong');
        });
    }

    showResults(history) {
        this.showScreen('results');
        this.elements.correctList.innerHTML = '';
        this.elements.wrongList.innerHTML = '';

        history.forEach(item => {
            const li = document.createElement('li');
            li.className = `word-item ${item.correct ? 'correct' : 'wrong'}`;
            li.innerHTML = `
                <span>${item.word}</span>
                <i class="fas fa-volume-up" aria-hidden="true"></i>
            `;
            li.onclick = () => {
                // 确保音频已初始化（移动端必需）
                Utils.initAudio();
                Utils.speak(item.word);
            };

            if (item.correct) {
                this.elements.correctList.appendChild(li);
            } else {
                this.elements.wrongList.appendChild(li);
            }
        });
    }
}
