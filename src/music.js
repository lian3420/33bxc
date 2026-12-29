// 开局优先加载首曲，慢网或格式不支持时允许其他曲目先就绪。
const bgmReady = (() => {
    const tracks = [
        "夏天的风.m4a",
        "盛夏的果实.m4a",
        "偏爱.mp3",
        "恋爱的条件.m4a"
    ];
    let player = document.getElementById('bgm');
    const button = document.getElementById('music-btn');
    const next = document.getElementById('next-track-btn');
    const status = document.getElementById('music-status');
    const canvas = document.getElementById('GameCanvas');
    let index = 0;
    let request = 0;
    let noticeTimer;

    function trackUrl(i) {
        return './bgm/' + encodeURIComponent(tracks[i]);
    }

    function preloadFirst() {
        return new Promise(resolve => {
            const candidates = [];
            let failed = 0;
            let nextTimer;
            // 部分手机在首次触摸前完全禁止预加载，允许先进入游戏。
            const timeout = setTimeout(() => finish(0), 4000);

            function finish(i) {
                clearTimeout(timeout);
                clearTimeout(nextTimer);
                candidates.forEach((audio, j) => {
                    audio.oncanplay = audio.onerror = null;
                    if (j !== i) {
                        audio.removeAttribute('src');
                        audio.load();
                    }
                });
                index = i;
                if (i !== 0) {
                    player.replaceWith(candidates[i]);
                    player = candidates[i];
                    player.id = 'bgm';
                }
                resolve();
            }

            function loadNext() {
                clearTimeout(nextTimer);
                const i = candidates.length;
                const audio = i === 0 ? player : new Audio();
                candidates.push(audio);
                audio.oncanplay = () => finish(i);
                audio.onerror = () => {
                    failed++;
                    if (failed === tracks.length) finish(0);
                    else if (failed === candidates.length) loadNext();
                };
                audio.src = trackUrl(i);
                if (i + 1 < tracks.length) nextTimer = setTimeout(loadNext, 900);
            }
            loadNext();
        });
    }

    function name(i) {
        return tracks[i].replace(/\.(mp3|m4a)$/i, '');
    }

    function announce(message) {
        clearTimeout(noticeTimer);
        status.textContent = message;
        noticeTimer = setTimeout(() => { status.textContent = ''; }, 1800);
    }

    function updateButton() {
        const playing = !player.paused && !player.error;
        const loading = playing && player.readyState < HTMLMediaElement.HAVE_FUTURE_DATA;
        button.setAttribute('aria-busy', String(loading));
        button.setAttribute('aria-pressed', String(playing));
        const action = player.error ? '重试播放' : playing ? '暂停' : '播放';
        button.title = action + ' · ' + name(index);
        button.setAttribute('aria-label', button.title);
        next.title = '下一首 · ' + name((index + 1) % tracks.length);
        next.setAttribute('aria-label', next.title);
    }

    async function start() {
        const id = ++request;
        if (!player.hasAttribute('src')) {
            player.src = trackUrl(index);
        } else if (player.error) {
            player.load();
        }
        try {
            await player.play();
        } catch (error) {
            if (id !== request || error.name === 'AbortError') return;
            announce('点音符重试，或切换下一首');
            updateButton();
        }
    }

    // 只在第一次操作游戏时尝试播放，手动暂停后落球不会再打开音乐。
    function stopAutoStart() {
        canvas.removeEventListener('touchend', startOnGame, true);
        canvas.removeEventListener('mousedown', startOnGame, true);
    }

    function startOnGame() {
        stopAutoStart();
        start();
    }

    button.addEventListener('click', () => {
        stopAutoStart();
        if (player.paused || player.error) {
            start();
        } else {
            ++request;
            player.pause();
        }
    });

    next.addEventListener('click', () => {
        const keepPlaying = !player.paused && !player.error;
        ++request;
        index = (index + 1) % tracks.length;
        player.removeAttribute('src');
        player.load();
        if (keepPlaying) start();
        updateButton();
        announce(name(index));
    });
    return preloadFirst().then(() => {
        player.loop = true;
        player.volume = 0.42;
        canvas.addEventListener('touchend', startOnGame, { capture: true, passive: true });
        canvas.addEventListener('mousedown', startOnGame, true);
        for (const event of ['play', 'playing', 'waiting', 'pause', 'canplay', 'error']) {
            player.addEventListener(event, updateButton);
        }
        updateButton();
    });
})();
