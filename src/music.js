// 首项为开局曲目。音频保存在 bgm 目录，只有开始播放时才请求当前曲目。
(() => {
    const tracks = [
        "盛夏的果实.m4a",
        "die for you.mp3",
        "偏爱.mp3",
        "夏天的风.m4a",
        "恋爱的条件.m4a",
        "恶作剧.m4a"
    ];
    const player = document.getElementById('bgm');
    const button = document.getElementById('music-btn');
    const next = document.getElementById('next-track-btn');
    const status = document.getElementById('music-status');
    const canvas = document.getElementById('GameCanvas');
    let index = 0;
    let request = 0;
    let noticeTimer;
    player.volume = 0.42;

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
            player.src = './bgm/' + encodeURIComponent(tracks[index]);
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

    canvas.addEventListener('touchend', startOnGame, { capture: true, passive: true });
    canvas.addEventListener('mousedown', startOnGame, true);
    for (const event of ['play', 'playing', 'waiting', 'pause', 'canplay', 'error']) {
        player.addEventListener(event, updateButton);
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
    updateButton();
})();
