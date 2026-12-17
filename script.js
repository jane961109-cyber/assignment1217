function drawFortune() {

  let fortunes = ["大吉", "中吉", "小吉", "普通", "小凶"];

  let messages = [
    "今天會有好事發生！",
    "努力會慢慢得到回報！",
    "可能會遇到小驚喜！",
    "平凡也是一種幸福！",
    "今天記得多一點耐心！"
  ];

  // 隨機抽出運勢
  let index = Math.floor(Math.random() * 5);

  document.getElementById("result").innerHTML =
    "你的今日運勢是：" + fortunes[index];

  document.getElementById("message").innerHTML =
    messages[index];

  // 隨機產生幸運數字
  let number = Math.floor(Math.random() * 9) + 1;

  document.getElementById("number").innerHTML =
    "你的幸運數字是：" + number;

  // 判斷運勢
  if (index == 0) {
    document.getElementById("special").innerHTML =
      "恭喜！今天是你的幸運日！";
  }
  else if (index == 4) {
    document.getElementById("special").innerHTML =
      "別擔心！保持好心情就好！";
  }
  else {
    document.getElementById("special").innerHTML =
      "祝你今天一切順利！";
  }

}
