const vaultMoney = document.getElementById("vaultMoney");

const offlineBtn = document.getElementById("offlineBtn");
const onlineBtn = document.getElementById("onlineBtn");
const ruleBtn = document.getElementById("ruleBtn");
const settingBtn = document.getElementById("settingBtn");

let vault = 5;
let players = [];
let currentRound = 1;

function createPlayers() {

    let count = Number(
        prompt("何人で遊びますか？（1～12人）")
    );

    if (isNaN(count) || count < 1 || count > 12) {
        alert("1～12人で入力してください！");
        return false;
    }

    players = [];

    for (let i = 0; i < count; i++) {

        players.push({

            name: i === 0 ? "あなた" : "CPU" + i,

            money: 500,

            lastAction: ""

        });

    }

    return true;

}

function startOfflineGame() {

    vault = 5;

    currentRound = 1;

    vaultMoney.innerText = vault + "$";

    if (!createPlayers()) return;

    alert(
        players.length +
        "人でゲーム開始！"
    );

    gameLoop();

}
function gameLoop() {

    while (currentRound <= 21) {

        let playerAction = prompt(
`【${currentRound}ラウンド目】

行動を選んでください

1 = 労働
2 = 強盗
3 = 支配
4 = 逮捕`
        );

        const actionList = [];

        switch (playerAction) {

            case "1":
                actionList.push("労働");
                break;

            case "2":
                actionList.push("強盗");
                break;

            case "3":
                actionList.push("支配");
                break;

            case "4":
                actionList.push("逮捕");
                break;

            default:
                alert("入力し直してください！");
                continue;
        }

        const cpuActions = [
            "労働",
            "強盗",
            "支配",
            "逮捕"
        ];

        for (let i = 1; i < players.length; i++) {

            let cpu =
                cpuActions[
                    Math.floor(Math.random() * 4)
                ];

            actionList.push(cpu);

            players[i].lastAction = cpu;

        }

        players[0].lastAction = actionList[0];

        calculateRound(actionList);

        currentRound++;

    }

    finishGame();

}
function calculateRound(actions) {

    let workers = actions.filter(a => a === "労働").length;
    let robbers = actions.filter(a => a === "強盗").length;
    let rulers = actions.filter(a => a === "支配").length;
    let police = actions.filter(a => a === "逮捕").length;

    vault += workers;

    vaultMoney.innerText = vault + "$";

    let result =
`【${currentRound}ラウンド】

労働：${workers}人
強盗：${robbers}人
支配：${rulers}人
逮捕：${police}人

金庫：${vault}$

`;

    result += "▼行動一覧\n";

    for (let i = 0; i < players.length; i++) {
        result +=
`${players[i].name} → ${players[i].lastAction}\n`;
    }

    alert(result);

}

function finishGame() {

    let text =
`ゲーム終了！

最終所持金

`;

    for (let i = 0; i < players.length; i++) {

        text +=
`${players[i].name}
${players[i].money}$

`;

    }

    alert(text);

}

offlineBtn.onclick = startOfflineGame;

onlineBtn.onclick = function(){

    alert("オンライン対戦は開発中です！");

};

ruleBtn.onclick = function(){

    alert(`

略奪経済ゲーム

Version0.2

21ラウンド制

労働
強盗
支配
逮捕

現在開発中です。

`);

};

settingBtn.onclick = function(){

    alert("設定画面は開発中です！");

};
