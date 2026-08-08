// =========================
// 略奪経済ゲーム Version0.3
// Part1
// =========================

const homeScreen = document.getElementById("homeScreen");
const setupScreen = document.getElementById("setupScreen");
const gameScreen = document.getElementById("gameScreen");

const offlineBtn = document.getElementById("offlineBtn");

const humanMinus = document.getElementById("humanMinus");
const humanPlus = document.getElementById("humanPlus");

const cpuMinus = document.getElementById("cpuMinus");
const cpuPlus = document.getElementById("cpuPlus");

const humanCount = document.getElementById("humanCount");
const cpuCount = document.getElementById("cpuCount");
const totalCount = document.getElementById("totalCount");

const startBtn = document.getElementById("startBtn");

const playerList = document.getElementById("playerList");
const resultBox = document.getElementById("resultBox");

let humans = 1;
let cpus = 7;

// =========================
// Part6 人間プレイヤー管理
// =========================

let currentPlayer = 1;
let humanActions = [];

function updateCount(){

    totalCount.innerText = humans + cpus;

    humanCount.innerText = humans;

    cpuCount.innerText = cpus;

}

offlineBtn.onclick = function(){

    homeScreen.style.display = "none";

    setupScreen.style.display = "block";

};

updateCount();
humanPlus.onclick = function(){

    if(humans + cpus < 12){

        humans++;

        updateCount();

    }

};

humanMinus.onclick = function(){

    if(humans > 1){

        humans--;

        updateCount();

    }

};

cpuPlus.onclick = function(){

    if(humans + cpus < 12){

        cpus++;

        updateCount();

    }

};

cpuMinus.onclick = function(){

    if(cpus > 0){

        cpus--;

        updateCount();

    }

};
startBtn.onclick = function(){

    setupScreen.style.display = "none";
    gameScreen.style.display = "block";

    playerList.innerHTML = "";

    // 人間プレイヤー作成
    for(let i = 1; i <= humans; i++){

        playerList.innerHTML += `
        <div class="player">
            👤 プレイヤー${i}
            <span>0$</span>
        </div>
        `;

    }

    // CPU作成
    for(let i = 1; i <= cpus; i++){

        playerList.innerHTML += `
        <div class="player">
            🤖 CPU${i}
            <span>0$</span>
        </div>
        `;

    }

    document.getElementById("vaultMoney").innerText = "5$";

    currentPlayer = 1;
humanActions = [];

resultBox.innerHTML =
`🎮 ゲーム開始！

👤 プレイヤー${currentPlayer} の番です。

行動を選んでください！`;

};
// =========================
// Part2 行動選択
// =========================

const workBtn = document.getElementById("workBtn");
const robBtn = document.getElementById("robBtn");
const ruleActionBtn = document.getElementById("ruleActionBtn");
const policeBtn = document.getElementById("policeBtn");

let playerAction = "";

// =========================
// Part6-3 人間プレイヤーの行動選択
// =========================

function selectHumanAction(action){

    humanActions[currentPlayer - 1] = action;

    resultBox.innerHTML =
    `👤 プレイヤー${currentPlayer} は「${action}」を選びました！`;

    if(currentPlayer < humans){

        currentPlayer++;

        setTimeout(function(){

            resultBox.innerHTML =
            `👤 プレイヤー${currentPlayer} の番です！

行動を選んでください！`;

        },500);

    }else{

        resultBox.innerHTML +=
        `<br><br>🤖 CPUが行動を選んでいます...`;

        setTimeout(cpuTurn,1000);

    }
}

workBtn.onclick = function(){
    selectHumanAction("労働");
};

robBtn.onclick = function(){
    selectHumanAction("強盗");
};

ruleActionBtn.onclick = function(){
    selectHumanAction("支配");
};

policeBtn.onclick = function(){
    selectHumanAction("逮捕");
};

CPUが行動を選んでいます...`;

};
// =========================
// Part3 CPU行動
// =========================

const actions = ["労働","強盗","支配","逮捕"];

function cpuTurn(){

    let text = "";

    for(let i=1;i<=cpus;i++){

        let action = actions[Math.floor(Math.random()*4)];

        text += "🤖CPU" + i + " は 「" + action + "」 を選びました！\n";

    }

    resultBox.innerHTML += "\n\n" + text;

}

workBtn.onclick = function(){

    playerAction = "労働";

    resultBox.innerHTML =
`あなたは ⚒️ 労働 を選びました！

CPUが行動を選んでいます...`;

    setTimeout(cpuTurn,1000);

};

robBtn.onclick = function(){

    playerAction = "強盗";

    resultBox.innerHTML =
`あなたは 🥷 強盗 を選びました！

CPUが行動を選んでいます...`;

    setTimeout(cpuTurn,1000);

};

ruleActionBtn.onclick = function(){

    playerAction = "支配";

    resultBox.innerHTML =
`あなたは 👑 支配 を選びました！

CPUが行動を選んでいます...`;

    setTimeout(cpuTurn,1000);

};

policeBtn.onclick = function(){

    playerAction = "逮捕";

    resultBox.innerHTML =
`あなたは 👮 逮捕 を選びました！

CPUが行動を選んでいます...`;

    setTimeout(cpuTurn,1000);

};
// =========================
// Part4 労働判定
// =========================

function cpuTurn(){
let cpuActions = [];
let workers = 0;
let robbers = 0;
let police = 0;
let rulers = 0;

if(playerAction === "労働") workers++;
if(playerAction === "強盗") robbers++;
if(playerAction === "逮捕") police++;
if(playerAction === "支配") rulers++;

let text = "";

for(let i = 1; i <= cpus; i++){

    const action = actions[Math.floor(Math.random() * actions.length)];

    cpuActions.push(action);

    if(action === "労働") workers++;
    if(action === "強盗") robbers++;
    if(action === "逮捕") police++;
    if(action === "支配") rulers++;

    text += `<br>🤖 CPU${i} は「${action}」を選びました！`;
}
    ｝
resultBox.innerHTML += "<br><br>" + text;

let vault = parseInt(document.getElementById("vaultMoney").innerText);

vault += workers;

if(workers === humans + cpus){
    vault += 10;
    resultBox.innerHTML += "<br><br>🎉 全員が労働したので金庫に+10$ボーナス！";
}

document.getElementById("vaultMoney").innerText = vault + "$";
// 強盗と逮捕

if(robbers > 0){

    if(police > 0){

        resultBox.innerHTML += "<br><br>👮 逮捕成功！";

        resultBox.innerHTML += "<br>🥷 強盗は全員 -3$";

        resultBox.innerHTML += "<br>👮 逮捕した人は +" + (robbers * 2) + "$";

    }else{

        let share = Math.floor(vault / robbers);

        let remain = vault % robbers;

        resultBox.innerHTML += "<br><br>🥷 強盗成功！";

        resultBox.innerHTML += "<br>1人あたり " + share + "$ を獲得！";

        vault = remain;

        document.getElementById("vaultMoney").innerText = vault + "$";

    }

}else{

    if(police > 0){

        resultBox.innerHTML += "<br><br>👮 強盗がいなかったため逮捕失敗！（-2$）";

    }

}
// 支配

if(rulers === 1){

    resultBox.innerHTML += "<br><br>👑 支配者が現れました！";
    resultBox.innerHTML += "<br>誰に何$配るかを決められます。（次で実装）";

}

if(rulers >= 2){

    vault -= 3;

    if(vault < 0){
        vault = 0;
    }

    document.getElementById("vaultMoney").innerText = vault + "$";

    resultBox.innerHTML += "<br><br>⚠️ 支配が2人以上いたため金庫から3$失われた！";

}