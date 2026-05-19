// 音频初始化状态
let audioInitialized = false;
let audioContext = null;
let speechSynthesisReady = false;

export const Utils = {
    // 初始化音频系统（必须在用户交互时调用）
    initAudio() {
        if (audioInitialized) return;

        // 初始化 Web Audio API
        try {
            if (window.AudioContext || window.webkitAudioContext) {
                audioContext = new (window.AudioContext || window.webkitAudioContext)();
                // 如果上下文被暂停，尝试恢复
                if (audioContext.state === 'suspended') {
                    audioContext.resume().catch(() => {
                        console.log('Audio context resume failed');
                    });
                }
            }
        } catch (e) {
            console.log('Audio context initialization failed', e);
        }

        // 初始化 Speech Synthesis（iOS Safari 需要）
        if (window.speechSynthesis) {
            // iOS Safari 需要先调用 getVoices() 来初始化
            try {
                const voices = window.speechSynthesis.getVoices();
                if (voices.length > 0) {
                    speechSynthesisReady = true;
                } else {
                    // 如果 voices 为空，等待 voiceschanged 事件
                    const onVoicesChanged = () => {
                        speechSynthesisReady = true;
                        window.speechSynthesis.removeEventListener('voiceschanged', onVoicesChanged);
                    };
                    window.speechSynthesis.addEventListener('voiceschanged', onVoicesChanged);
                    // 再次尝试获取 voices
                    window.speechSynthesis.getVoices();
                }
            } catch (e) {
                console.log('Speech synthesis initialization failed', e);
                speechSynthesisReady = true; // 假设可用
            }
        }

        audioInitialized = true;
    },

    // Shuffle array (Fisher-Yates)
    shuffle(array) {
        let currentIndex = array.length, randomIndex;
        while (currentIndex != 0) {
            randomIndex = Math.floor(Math.random() * currentIndex);
            currentIndex--;
            [array[currentIndex], array[randomIndex]] = [
                array[randomIndex], array[currentIndex]];
        }
        return array;
    },

    // Text to Speech - 移动端优化版本
    speak(text) {
        if (!window.speechSynthesis) {
            console.error('Browser does not support TTS');
            return;
        }

        // 确保已初始化
        if (!audioInitialized) {
            this.initAudio();
        }

        // Cancel any current speaking
        window.speechSynthesis.cancel();

        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'en-US';
        utterance.rate = 0.8; // Slightly slower for learning

        // 检测浏览器类型
        const userAgent = navigator.userAgent;
        const isChrome = /Chrome/i.test(userAgent) && !/Edg/i.test(userAgent);
        const isSafari = /^((?!chrome|android).)*safari/i.test(userAgent) ||
                        /iPad|iPhone|iPod/.test(userAgent);

        // 为所有浏览器选择高质量语音
        // Safari 必须显式设置 voice，Chrome 在 macOS 上默认 voice 可能是低质量的
        try {
            const voices = window.speechSynthesis.getVoices();
            let selectedVoice = null;

            if (isChrome) {
                // Chrome: 优先选择 Google 高质量语音，其次是系统高质量语音
                selectedVoice = voices.find(v =>
                    v.lang.startsWith('en') &&
                    v.name.toLowerCase().includes('google') &&
                    (v.name.toLowerCase().includes('us') || v.name.toLowerCase().includes('uk'))
                );

                // 如果没有 Google 语音，尝试其他高质量语音
                if (!selectedVoice) {
                    selectedVoice = voices.find(v =>
                        v.lang.startsWith('en') &&
                        (v.name.toLowerCase().includes('enhanced') ||
                         v.name.toLowerCase().includes('premium') ||
                         v.name.toLowerCase().includes('natural'))
                    );
                }

                // Chrome 如果找不到高质量语音，不设置 voice，让浏览器使用默认
                // 这样可以避免选到低质量语音
            } else if (isSafari) {
                // Safari: 优先选择 Siri 或其他高质量语音
                selectedVoice = voices.find(v =>
                    v.lang.startsWith('en') &&
                    (v.name.toLowerCase().includes('enhanced') ||
                     v.name.toLowerCase().includes('premium') ||
                     v.name.toLowerCase().includes('siri') ||
                     v.name.toLowerCase().includes('karen') ||
                     v.name.toLowerCase().includes('samantha'))
                );

                // Safari 必须设置 voice，否则可能无法播放
                if (!selectedVoice) {
                    selectedVoice = voices.find(v => v.lang.startsWith('en'));
                }

                // 如果还是没有，使用第一个可用语音（Safari 必需）
                if (!selectedVoice && voices.length > 0) {
                    selectedVoice = voices[0];
                }
            }

            if (selectedVoice) {
                utterance.voice = selectedVoice;
            }
        } catch (e) {
            // 忽略错误，使用默认 voice
        }

        // 错误处理
        utterance.onerror = (e) => {
            console.log('Speech synthesis error:', e);
        };

        window.speechSynthesis.speak(utterance);
    },

    // Play success sound using Web Audio API - 经典成功音效（移动端优化）
    playSuccessSound() {
        // 确保已初始化
        if (!audioInitialized) {
            this.initAudio();
        }

        // 获取或创建 AudioContext，统一使用全局 audioContext
        if (!audioContext) {
            try {
                audioContext = new (window.AudioContext || window.webkitAudioContext)();
            } catch (e) {
                console.log('Audio context creation failed', e);
                this.playBeep();
                return;
            }
        }

        // 如果上下文被暂停，尝试恢复
        if (audioContext.state === 'suspended') {
            audioContext.resume().then(() => {
                this._playSuccessSoundInternal(audioContext);
            }).catch(() => {
                console.log('Audio context resume failed, using fallback');
                this.playBeep();
            });
        } else {
            this._playSuccessSoundInternal(audioContext);
        }
    },

    // 内部播放成功音效的实现
    _playSuccessSoundInternal(ctx) {
        try {
            const baseTime = ctx.currentTime;

            // 创建更丰富的成功旋律：C5 - E5 - G5 - C6 (大三和弦上行)
            const melody = [
                { freq: 523.25, duration: 150, start: 0 },    // C5
                { freq: 659.25, duration: 150, start: 150 }, // E5
                { freq: 783.99, duration: 150, start: 300 }, // G5
                { freq: 1046.50, duration: 300, start: 450 } // C6 (高音，更明亮)
            ];

            melody.forEach(note => {
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();

                osc.connect(gain);
                gain.connect(ctx.destination);

                // 使用更悦耳的音色
                osc.type = 'sine';
                osc.frequency.value = note.freq;

                const startTime = baseTime + note.start / 1000;
                const endTime = startTime + note.duration / 1000;

                // 更平滑的音量包络
                gain.gain.setValueAtTime(0, startTime);
                gain.gain.linearRampToValueAtTime(0.4, startTime + 0.02); // 快速起音
                gain.gain.linearRampToValueAtTime(0.3, startTime + note.duration / 2000); // 保持
                gain.gain.exponentialRampToValueAtTime(0.001, endTime); // 平滑衰减

                osc.start(startTime);
                osc.stop(endTime);
            });

            // 添加和声效果（低音C3，增强丰富度）
            const bassOsc = ctx.createOscillator();
            const bassGain = ctx.createGain();
            bassOsc.connect(bassGain);
            bassGain.connect(ctx.destination);

            bassOsc.type = 'sine';
            bassOsc.frequency.value = 130.81; // C3

            bassGain.gain.setValueAtTime(0, baseTime);
            bassGain.gain.linearRampToValueAtTime(0.15, baseTime + 0.02);
            bassGain.gain.exponentialRampToValueAtTime(0.001, baseTime + 0.75);

            bassOsc.start(baseTime);
            bassOsc.stop(baseTime + 0.75);

        } catch (e) {
            console.log('Audio playback failed, using fallback', e);
            // Fallback: use a simple beep
            this.playBeep();
        }
    },

    // Play error sound using Web Audio API - 失败音效（移动端优化）
    playErrorSound() {
        // 确保已初始化
        if (!audioInitialized) {
            this.initAudio();
        }

        // 获取或创建 AudioContext，统一使用全局 audioContext
        if (!audioContext) {
            try {
                audioContext = new (window.AudioContext || window.webkitAudioContext)();
            } catch (e) {
                console.log('Audio context creation failed', e);
                this.playBeep();
                return;
            }
        }

        // 如果上下文被暂停，尝试恢复
        if (audioContext.state === 'suspended') {
            audioContext.resume().then(() => {
                this._playErrorSoundInternal(audioContext);
            }).catch(() => {
                console.log('Audio context resume failed, using fallback');
                this.playBeep();
            });
        } else {
            this._playErrorSoundInternal(audioContext);
        }
    },

    // 内部播放失败音效的实现
    _playErrorSoundInternal(ctx) {
        try {
            const baseTime = ctx.currentTime;

            // 创建低沉的失败音效：低音下行
            const notes = [
                { freq: 392.00, duration: 100, start: 0 },   // G4
                { freq: 349.23, duration: 100, start: 100 },  // F4
                { freq: 293.66, duration: 200, start: 200 }   // D4
            ];

            notes.forEach(note => {
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();

                osc.connect(gain);
                gain.connect(ctx.destination);

                // 使用更低沉音色
                osc.type = 'sine';
                osc.frequency.value = note.freq;

                const startTime = baseTime + note.start / 1000;
                const endTime = startTime + note.duration / 1000;

                // 音量包络
                gain.gain.setValueAtTime(0, startTime);
                gain.gain.linearRampToValueAtTime(0.3, startTime + 0.01);
                gain.gain.linearRampToValueAtTime(0.2, startTime + note.duration / 2000);
                gain.gain.exponentialRampToValueAtTime(0.001, endTime);

                osc.start(startTime);
                osc.stop(endTime);
            });

        } catch (e) {
            console.log('Error sound playback failed, using fallback', e);
            // Fallback: use a simple beep
            this.playBeep();
        }
    },

    // Simple beep fallback - 移动端兼容
    playBeep() {
        try {
            const audio = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBSuBzvLZiTYIGWi77+efTRAMUKfj8LZjHAY4kdfyzHksBSR3x/DdkEAKFF606euoVRQKRp/g8r5sIQUrgc7y2Yk2CBlou+/nn00QDFCn4/C2YxwGOJHX8sx5LAUkd8fw3ZBACg==');
            audio.volume = 0.3;
            audio.preload = 'auto';

            // 移动端需要用户交互，这里尝试播放
            const playPromise = audio.play();
            if (playPromise !== undefined) {
                playPromise.catch(error => {
                    console.log('Audio play failed:', error);
                    // 如果播放失败，至少尝试初始化音频系统
                    if (!audioInitialized) {
                        this.initAudio();
                    }
                });
            }
        } catch (e) {
            console.log('Beep audio creation failed', e);
        }
    },

    // Local Storage Wrapper
    store: {
        get(key) {
            try {
                return JSON.parse(localStorage.getItem(key));
            } catch (e) {
                return null;
            }
        },
        set(key, value) {
            localStorage.setItem(key, JSON.stringify(value));
        }
    },

    // Toast Notification
    showToast(message, type = 'info') {
        const container = document.getElementById('toast-container');
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.textContent = message;

        container.appendChild(toast);

        // Remove after 3 seconds
        setTimeout(() => {
            toast.style.opacity = '0';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    },

    // Loading Spinner
    showLoading(show, message = 'Loading...') {
        const overlay = document.getElementById('loading-overlay');
        const msgEl = overlay.querySelector('p');
        if (show) {
            msgEl.textContent = message;
            overlay.classList.remove('hidden');
        } else {
            overlay.classList.add('hidden');
        }
    }
};
