/**
 * 声明，本项目仅帮助大家学习技术及娱乐，切勿将修改后的网站大规模传播及商用，以避免侵权！
 */

// 额外分数：修改数字
let extraScore = 1;

// 无敌模式默认关闭，当次打开游戏期间可以随时切换。
let wuDi = false;
const invincibleButton = document.getElementById('invincible-btn');
function updateInvincibleButton() {
  invincibleButton.setAttribute('aria-pressed', String(wuDi));
  invincibleButton.title = wuDi ? '关闭无敌模式，恢复触顶判定' : '开启无敌模式，触顶也能继续玩';
}
invincibleButton.addEventListener('click', () => {
  wuDi = !wuDi;
  updateInvincibleButton();
});
updateInvincibleButton();

// 开局合照序号为 0 到 10。
let firstFruit = 0;

// 水果合成反转：false 改为 true
let reverseLevelUp = false;

// 指定生成的水果：默认值: 不开启反转 0-5 开启反转 6-11，修改对应数字即可控制随机生成的水果范围
const minRandomFruitNum = reverseLevelUp ? 6 : 0; // 生成随机水果最小值（0-10）
const maxRandomFruitNum = reverseLevelUp ? 11 : 5; // 生成随机水果最大值（1-11）
let setFruits = {
  // 从第 0 级开始排列前几次生成的合照。
  startFruits: reverseLevelUp ? [10, 10, 9, 8, 8, 7] : [0, 0, 1, 2, 2, 3],
  randomFunction: () => {
    return minRandomFruitNum + Math.floor(Math.random() * (maxRandomFruitNum - minRandomFruitNum));
  }
}

// 同时调整碰撞恢复系数（预制体默认为 0.1）和放大动画超出原尺寸的幅度。
const fruitBounce = 0.8;

// 落地、连击和合成音效的音量倍率，1 为原音量。
const impactVolume = 0.2;

function photoPop(t) {
  const scale = cc.easing.backOut(t);
  return scale > 1 ? 1 + (scale - 1) * fruitBounce : scale;
}

// 让水果下落缓慢：false 改为大于 0 的任意数，值越大阻力越大，下落越慢（推荐 5）
let fruitSlowDown = false;

// 开启选分弹窗：将 false 改为 true
let selectModal = false;

