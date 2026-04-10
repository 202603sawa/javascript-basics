const result = document.getElementById("result");
const run = document.getElementById("run");

run.addEventListener("click",
    function (){
       let name = document.getElementById("name").value;
       let age = document.getElementById("age").value;
       let food = document.getElementById("food").value;
       let program = document.getElementById("program").checked;
    
    result.textContent = 
    "名前:" + name + "\n" +
    "年齢:" + age + "\n" +
    "好きな食べ物:" + food + "\n" +
    "プログラミング好き" + program;
    }
)

//　\n：無理やり改行　一列ずつ結果を出すために改行する。エスケープシーケンスの一つ。

