//DOM

//DOCUMENT OBJECT MANIPULATION

//JavascriptからHTMLを操作する仕組み

//IDを読み込む（操作する）メソッド

function changeTxt(){
document.getElementById("title").textContent = "Typescript"
}

//イベント

/*
Javascriptはイベントをきっかけに動く言語。

イベントとはユーザーの操作。

例：クリック、入力、マウス動き、スクロールなど。

*/

//addEventListener

document.getElementById("button").addEventListener("click", function(){
    alert("クリックされました")
})