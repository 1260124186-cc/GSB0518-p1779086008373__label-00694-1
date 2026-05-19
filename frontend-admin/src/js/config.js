const getEnv = (key, fallback = '') => {
    if (typeof window !== 'undefined' && window.__ENV && window.__ENV[key]) {
        return window.__ENV[key];
    }
    if (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env[key]) {
        return import.meta.env[key];
    }
    if (typeof process !== 'undefined' && process.env && process.env[key]) {
        return process.env[key];
    }
    return fallback;
};

export const CONFIG = {
    API_KEY: getEnv('VITE_ZHIPU_API_KEY'),
    API_URL: 'https://open.bigmodel.cn/api/paas/v4/chat/completions',

    LEVELS: {
        1: {
            id: 1,
            title: 'CVC 关卡',
            desc: '辅音+元音+辅音 (如: pen, what)',
            prompt: `Generate 10 English words following CVC-based patterns suitable for phonics learning.
Requirements:
- Word length: 3-10 letters total, with a balanced mix:
  * 4-5 short words (3-5 letters): simple CVC like "cat", "bed", or extended CVCC/CCVC like "best", "stop"
  * 5-6 longer words (6-10 letters): compound or multi-syllable words built on CVC patterns like "sunset", "fantastic", "problem"
- Core pattern: Based on Consonant-Vowel-Consonant structure (can include consonant clusters)
- CRITICAL: All 10 words must be completely unique - no duplicates allowed, no repeated words, each word appears exactly once
- DO NOT include these example words: pen, what, cat, dog, hat, bat, sit, run, hop, map, bed, cup, sun, hot, big, red, top, bus, cut, wet
- Include some less common words alongside common ones
- Return ONLY a JSON array of exactly 10 unique strings, no other text`
        },
        2: {
            id: 2,
            title: 'CVCE 关卡',
            desc: '辅音+元音+辅音+e (如: like, name)',
            prompt: `Generate 10 English words following CVCE (Magic E / Silent E) patterns suitable for phonics learning.
Requirements:
- Word length: 3-10 letters total, with a balanced mix:
  * 4-5 short words (4-6 letters): simple CVCE like "make", "time", "hope"
  * 5-6 longer words (7-10 letters): extended patterns like "complete", "sunshine", "handsome", "landscape"
- Core pattern: Contains the Magic E pattern where final E makes the preceding vowel long
- CRITICAL: All 10 words must be completely unique - no duplicates allowed, no repeated words, each word appears exactly once
- DO NOT include these example words: like, name, cake, make, take, bike, time, home, hope, rope, made, came, late, note, cute, ride, hide, wave, save, bone
- Include some less common CVCE words alongside common ones
- Return ONLY a JSON array of exactly 10 unique strings, no other text`
        },
        3: {
            id: 3,
            title: '变音 C/G 关卡',
            desc: '软音 C/G (如: girl, age, cake, nice)',
            prompt: `Generate 10 English words containing soft/hard C or G sounds suitable for phonics learning.
Requirements:
- Word length: 3-10 letters total, with a balanced mix:
  * 4-5 short words (3-5 letters): like "ice", "gem", "cage", "race"
  * 5-6 longer words (6-10 letters): like "bicycle", "general", "magical", "celebrate"
- Pattern coverage (must include words from multiple categories):
  * Soft C (sounds like /s/): before e, i, y (e.g., city, cent, cycle, ceiling, circus)
  * Hard C (sounds like /k/): before a, o, u (e.g., camp, cold, cube)
  * Soft G (sounds like /j/): before e, i, y (e.g., gem, giant, gym, giraffe, gentle)
  * Hard G (sounds like /g/): before a, o, u (e.g., game, gold, gum)
- Must include at least 2 soft C words, 2 hard C words, 2 soft G words, and 2 hard G words
- CRITICAL: All 10 words must be completely unique - no duplicates allowed, no repeated words, each word appears exactly once
- DO NOT include these example words: girl, age, cake, nice, city, gem, gap, got, cat, cut, game, gym, ice, race, page, cage
- Return ONLY a JSON array of exactly 10 unique strings, no other text`
        },
        4: {
            id: 4,
            title: '元音字母组合',
            desc: 'ai, ea, ee, ie, oa, etc.',
            prompt: `Generate 10 English words with vowel digraphs (vowel letter combinations) suitable for phonics learning.
Requirements:
- Word length: 3-10 letters total, with a balanced mix:
  * 4-5 short words (3-5 letters): like "rain", "boat", "moon", "coin"
  * 5-6 longer words (6-10 letters): like "explain", "freedom", "mountain", "beautiful"
- Must cover at least 6 different vowel combinations from this list:
  * ai / ay (/eɪ/):rain, wait, day, play, train, spray
  * ea (/iː/ or /e/): eat, tea, read, head, bread, dream, spread
  * ee (/iː/): see, tree, need, green, sleep, between
  * ie (/iː/ or /aɪ/): field, believe, die, lie, pie, thief
  * oa (/əʊ/): boat, coat, road, toast, approach
  * oe (/əʊ/): toe, foe, goes
  * ue / ui (/uː/): blue, true, fruit, juice, argue, pursuit
  * oo (/uː/ or /ʊ/): food, moon, book, look, bamboo, understood
  * ou (/aʊ/ or /əʊ/): out, house, mouth, soul, though, mountain
  * ow (/aʊ/ or /əʊ/): how, cow, now, slow, grow, know,allow
  * oy / oi (/ɔɪ/): boy, toy, coin, oil, enjoy, appoint
  * aw / au (/ɔː/): saw, law, cause, autumn, withdraw, applause
  * ew (/juː/ or /uː/): few, new, blew, grew, jewel, review
- CRITICAL: All 10 words must be completely unique - no duplicates allowed, no repeated words, each word appears exactly once
- DO NOT include these example words: rain, wait, day, play, eat, tea, see, tree, boat, coat, blue, true, food, moon, out, house, how, cow, boy, toy, saw, law, few, new, read, need, book, look
- Return ONLY a JSON array of exactly 10 unique strings, no other text`
        },
        5: {
            id: 5,
            title: '辅音字母组合',
            desc: 'ch, sh, th, ph, gh, wh, etc.',
            prompt: `Generate 10 English words with consonant digraphs (consonant letter combinations) suitable for phonics learning.
Requirements:
- Word length: 3-10 letters total, with a balanced mix:
  * 4-5 short words (3-5 letters): like "ship", "thin", "much", "back"
  * 5-6 longer words (6-10 letters): like "champion", "elephant", "question", "adventure"
- Must cover at least 5 different consonant combinations from this list:
  * ch (/tʃ/ or /k/): chair, child, much, school, chemistry, stomach, champion
  * sh (/ʃ/): she, fish, wish, ship, shadow, establish
  * th (voiceless /θ/ or voiced /ð/): think, thank, bath, this, that, mother, weather
  * ph (/f/): phone, photo, elephant, dolphin, alphabet
  * gh (silent or /f/): high, though, through, laugh, enough, rough, daughter
  * wh (/w/ or /h/): what, when, why, who, whose, whole, whisper
  * ck (/k/): back, clock, duck, pocket, chicken
  * ng (/ŋ/): sing, long, thing, morning, belonging
  * nk (/ŋk/): think, sink, bank, blanket, thankful
  * qu (/kw/): queen, quick, question, require, conquest
  * tion (/ʃ(ə)n/): nation, action, station, education, celebration
  * sion (/ʒ(ə)n/ or /ʃ(ə)n/): vision, decision, session, mission, television
  * ture (/tʃə(r)/): picture, nature, future, adventure, furniture
  * cious / tious (/ʃəs/): delicious, cautious, precious, ambitious
- CRITICAL: All 10 words must be completely unique - no duplicates allowed, no repeated words, each word appears exactly once
- DO NOT include these example words: chair, child, she, fish, think, thank, phone, photo, what, when, back, clock, sing, long, queen, quick, nation, action, picture, nature, delicious, much, this, that, high, who
- Return ONLY a JSON array of exactly 10 unique strings, no other text`
        }
    }
};
