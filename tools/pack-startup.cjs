// 在项目根目录执行 node tools/pack-startup.cjs，需有支持 libwebp 的 FFmpeg。
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const res = path.resolve(__dirname, '..', 'res');
const files = {};
// 11 级合照和重来头像使用高质量 WebP，其余贴图保持无损。
const portraits = new Set([
    'ad16ccdc', '0cbb3dbb', 'd0c676e4', '74237057', '132ded82', '03c33f55',
    '665a0ec9', '84bc9d40', '5fa0264d', '564ba620', '5035266c', 'a7de1099'
]);

for (const dir of ['import', 'raw-assets']) {
    for (const sub of fs.readdirSync(path.join(res, dir)).sort()) {
        const folder = path.join(res, dir, sub);
        for (const name of fs.readdirSync(folder).sort()) {
            const url = ['res', dir, sub, name].join('/');
            const file = path.join(folder, name);
            if (name.endsWith('.json')) {
                files[url] = JSON.stringify(JSON.parse(fs.readFileSync(file, 'utf8')));
            } else if (name.endsWith('.png')) {
                const png = fs.readFileSync(file);
                const webp = execFileSync(process.env.FFMPEG || 'ffmpeg', [
                    '-v', 'error', '-i', file, '-frames:v', '1', '-c:v', 'libwebp',
                    '-lossless', portraits.has(name.slice(0, 8)) ? '0' : '1',
                    '-quality', '94', '-f', 'webp', 'pipe:1'
                ], { windowsHide: true });
                // 通过管道输出时部分 FFmpeg 版本无法回填 RIFF 长度。
                webp.writeUInt32LE(webp.length - 8, 4);
                files[url] = webp.length < png.length
                    ? 'data:image/webp;base64,' + webp.toString('base64')
                    : 'data:image/png;base64,' + png.toString('base64');
            }
        }
    }
}

fs.writeFileSync(path.join(res, 'startup.json'), JSON.stringify(files));
console.log('res/startup.json', Object.keys(files).length, 'assets');
