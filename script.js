// =========================
// 略奪経済ゲーム Version 1.0
// =========================

const vaultMoney = document.getElementById("vaultMoney");

const offlineBtn = document.getElementById("offlineBtn");
const onlineBtn = document.getElementById("onlineBtn");
const ruleBtn = document.getElementById("ruleBtn");
const settingBtn = document.getElementById("settingBtn");

let bank = 5;

vaultMoney.textContent = bank + "$";

// ------------------------

offlineBtn.addEventListener("click", () => {

    alert(
`オフラインモード

Version1では

・人数選択
・プレイヤー名入力
・ゲーム開始

を追加します！`
    );

});

// ------------------------

onlineBtn.addEventListener("click", () => {

    alert(
`オンライン機能は現在開発中です！

Version2で追加予定です。`
    );

});

// ------------------------

ruleBtn.addEventListener("click", () => {

alert(`

【略奪経済ゲーム】

初期金庫：5$

行動

・労働
・強盗
・支配
・逮捕

全21ラウンド

8人まで遊べます。

Version1ではルール画面のみ実装しています。

`);

});

// ------------------------

settingBtn.addEventListener("click", () => {

alert(`

設定画面は現在開発中です。

`);

});
