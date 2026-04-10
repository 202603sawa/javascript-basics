//条件分岐

//条件を制御するためのパラメーター

/*

if(条件式){
//ifがtrueになる場合実はこちらが実行されます。
}else{
//true以外の場合はこちらの命令が発動されます。
}

*/


let age = 18;
const coupon = true;
const ticket = true;


if(age >= 18 && !ticket && coupon){
    console.log("入場OK");
}else{
    console.log("入場NG");
};


let score = 59;

if(score >= 80){
    console.log("素晴らしいスコア")
}else if(score >= 60) {
    console.log("合格最低限のラインです")
}else{
    console.log("不合格です。")
}

//繰り返す処理

//条件が当てはまる間にプログラムが動く

/*
　　　　変数　　　　　条件　　　インクリメント演算子（増分）
for(let num = 1; num <= 5; num++){
//繰り返す処理の内容
}

*/

for(let a = 0; a <= 5; a++){
    console.log("こんにちは");
};

for(let i = 0; i <= 10; i++){
    console.log(i + "番目");
};