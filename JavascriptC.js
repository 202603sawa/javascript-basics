//データ型



//プリミティブ型

//①　ストリング型（文字列）

let string ="データ";

//②ナンバー型（番号）

let number = 123;

//③ブリアン型（真・偽） 判断するときに使われる

let boolean = true;

let boolean2 =false;



//参照型 　：データの塊

//1⃣　配列型
//一つの塊で整理されたデータを箱に入れている。それぞれのデータに整理番号を付与する。
　　　　　 //[]は配列型。,で区切る。
let arr =["1","2","3","4","5","6","7","8","9"]//←["a","b","c","d","e"]のようにアルファベットでもいい。
                                             //   0 , 1 , 2 , 3 , 4  Javascriptは０から数える。ゼロが一つ目のデータになる。

//2⃣　オブジェクト型

let object = {
    firstName:"alessio",
    age:36

}
//箱の集まり
//firstNameやage部分はキープロパティ　キープロパティは箱のようなもの　マトリョシカのようなイメージ
//.(カンマ演算子は)配列型、オブジェクト型でしか使えない。


//演算子

//算術演算子　計算を行うための演算子

/*

[+]　足し算 a + b

[-]　引き算　a - b

[*]  掛け算　a * b

[/]  除算　a / b

*/

let num =2 * 3;
console.log(num)//6

let str = "higashi" + "osaka"
console.log(str)//higashiosaka

let date = "10" + "10";
console.log(date)//1010  ""もしくは``に囲まれているデータはストリング型として処理される

//比較演算子

/*

[===] a === b 完全に同じ。イコールと読む。

[!==] a !== B 完全に違う　　!がノットイコールの意味。ノットイコール。

[<] a < b aがbより小さい。小なり。

[>] a > b aがbより大きい。大なり。

[<=] a <= b aを含めてb以下

[>=] a >= b　aを含めてb以上

*/

let age = 19;
console.log(age >= 18)//18以上はtrueになる。17以下はfalseとなる。

let numbr = 10;
console.log(numbr <= 20);


//論理演算子　条件分岐のプログラムによく使われる。比較演算子とセットで使われることが多い。

/*

[&&] and そして　a && b 　　両方がtrueだった場合、true。一つでも条件が満たないとfalseになる。

[||] or もしくは a || b　　一方の条件がtyueだった場合、true。

[!] not 否定演算子 !a　　　　
    ↑対象のデータの左側に書く

*/

//&& aかつb

let ages = 17;
const money = true;

 console.log(ages >= 20 && money)//false

 //|| aもしくはb

 let ages2 = 17;
 const money2 = true;

console.log(ages >= 18 || money2)//true  どちらか一方でもtrueであればtrueになる。

// ! not 否定
let money3 = true;
console.log(!money3);//false

let a = 17;
const b =true;
console.log(a <= 10 && !b)//false

