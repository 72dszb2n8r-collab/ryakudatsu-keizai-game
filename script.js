const vaultMoney = document.getElementById("vaultMoney");

const offlineBtn = document.getElementById("offlineBtn");
const onlineBtn = document.getElementById("onlineBtn");
const ruleBtn = document.getElementById("ruleBtn");
const settingBtn = document.getElementById("settingBtn");

let players = [];
let vault = 5;

function startOfflineGame() {

    players = [];

    for (let i = 1; i <= 8; i++) {
        players.push({
            name: i === 1 ? "あなた" : "CPU" + (i - 1),
            money: 500
        });
    }

    alert("オフラインゲーム開始！\nあなた VS CPU7人");

    nextRound();
}

function nextRound() {

    const action = prompt(
`行動を選んでください

1 = 労働
2 = 強盗
3 = 支配
4 = 逮捕`
    );

    const actions = [];

    switch(action){

        case "1":
            actions.push("労働");
            break;

        case "2":
            actions.push("強盗");
            break;

        case "3":
            actions.push("支配");
            break;

        case "4":
            actions.push("逮捕");
            break;

        default:
            alert("もう一度選んでください");
            nextRound();
            return;
    }

    const cpuActions = ["労働","強盗","支配","逮捕"];

    for(let i=1;i<8;i++){

        actions.push(
            cpuActions[Math.floor(Math.random()*4)]
        );

    }

    let workers = actions.filter(a=>a==="労働").length;
    let robbers = actions.filter(a=>a==="強盗").length;
    let rulers = actions.filter(a=>a==="支配").length;
    let police = actions.filter(a=>a==="逮捕").length;

    vault += workers;

    vaultMoney.innerText = vault + "$";

    alert(
`結果

労働:${workers}
強盗:${robbers}
支配:${rulers}
逮捕:${police}

現在の金庫:${vault}$`
    );
}

offlineBtn.onclick = startOfflineGame;

onlineBtn.onclick = () => {
    alert("オンラインモードは開発中！");
};

ruleBtn.onclick = () => {
    alert("ルール画面は開発中！");
};

settingBtn.onclick = () => {
    alert("設定画面は開発中！");
};
