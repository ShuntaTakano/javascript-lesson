let Question = '問題1';
console.log(Question);

let nickname = '髙野舜太';
let age = 25;
console.log('私のニックネームは'+nickname+'です。'+ '年齢は'+age+'です。' );



Question = '問題2';
console.log(Question);

let  languages = ['JavaScript','PHP','Ruby','Python','Go'];
console.log('私の好きな言語は'+languages[0]+'です。'+'次は'+languages[4]+'を勉強してみたいです。');



Question = '問題3';
console.log(Question);

let user = {
  name: 'John',
  age: 26,
  bloodType: 'A',
  favorite: 'card',
};
console.log(user.age);



Question = '問題4';
console.log(Question);

let playerList = [
  {
    name: 'John',
    age: 26,
    favorites: ['Card Game', 'Basket Ball', 'Programming'],
  },
  {
    name: 'Bob',
    age: 33,
    favorites: ['Tinder', 'The Legend of Zelda'],
  },
  {
    name: 'Michael',
    age: 22,
    favorites: ['Football', 'Smash Bros.'],
  },
];

console.log(playerList[1].favorites[1]);



Question = '問題5';
console.log(Question);

let avg = playerList[0].age+playerList[1].age+playerList[2].age;
avg = avg/playerList.length;
console.log(avg); 



Question = '問題6';
console.log(Question);

function sayHello() {
    console.log("Hello");
}
// 実行
sayHello();
// World とコンソールに出力する無名関数を変数に代入
let sayWorld = function() {
    console.log("World");
};
// 実行
sayWorld();



Question = '問題7';
console.log(Question);

// プロパティを追加
user.birthday =  '2000-09-27';
// メソッドを追加
user.sayHello = function() {
  console.log("Hello！");
};
// 確認
console.log(user.birthday); // → 2000-09-27
user.sayHello();            // → Hello！



Question = '問題8';
console.log(Question);

let calc = {};

// 足し算メソッドを追加
calc.add = function(x, y) {  //2 つの引数 x, y の和をコンソールに出力する add メソッドを定義し、7 になるように実行して下さい。
  console.log(x + y);
};
// 実行
calc.add(3, 4); // → 7

// 引き算メソッドを追加
calc.subtract = function(x, y) { //2 つの引数 x, y の差をコンソールに出力する subtract メソッドを定義し、10 になるように実行して下さい。
  console.log(x - y);
};
// 実行
calc.subtract(20, 10); // → 10

// 掛け算メソッドを追加
calc.multiply = function(x, y) { //2 つの引数 x, y の積をコンソールに出力する multiply メソッドを定義し、49 になるように実行して下さい。
  console.log(x * y);
};
// 実行
calc.multiply(7, 7); // → 49

// 割り算メソッドを追加
calc.divide = function(x, y) { //2 つの引数 x, y の商をコンソールに出力する divide メソッドを定義し、5 になるように実行して下さい。
  console.log(x / y);
};
// 実行
calc.divide(25, 5); // → 5



Question = '問題9';
console.log(Question);

// 剰余を返す関数
function remainder(x, y) {
  return x % y;
}
// 関数を実行して返り値を取得
let result = remainder(5, 3);
// 文字列連結で出力
console.log("5 を 3 で割った余りは " + result + " です。");



Question = '問題10';
console.log(Question);

//残してるとエラーになるからここからコメントアウトする

//function foo() {
//  let x = 1;
//}
//console.log(x);
//残してるとエラーになるからここまでコメントアウトする

//xは関数fooのスコープ内で限定されていて関数の外では参照できないから
console.log('xは関数fooのスコープ内で限定されていて関数の外では参照できないから');　//コンソールに解答として表示させるためにコメントアウトして残す



let text ='ここからは応用問題';
console.log(text);

let EXQuestion = '問題1';
console.log(EXQuestion);

console.log(Math.floor(Math.random() * 10));  //ranomは0以上1以下のの少数になるため×10してる　floorは小数点以下を切り捨てるため使用



EXQuestion = '問題2';
console.log(EXQuestion);

// 3 秒後に Hello World! を出力
setTimeout(() => {
  console.log("Hello World!");                //3000ミリ秒経過後Hello Worldがコンソールに表示される
}, 3000);                                     //3000ミリ秒＝3秒



EXQuestion = '問題3';
console.log(EXQuestion);

function printName(firstName, formatter) {
  console.log(formatter(firstName));
}

const addIntro = (name) => '私の名前は' + name + 'です。';

// 実行（名前は例として「髙野」）
printName('髙野', addIntro);



EXQuestion = '問題4';
console.log(EXQuestion);

let num = 0; // 任意の数値を代入

if (num > 0) {
  console.log("num is greater than 0");  //もしnumが0以上なら
} else if (num < 0) {
  console.log("num is less than 0");  //もしnumが0以下なら
} else {
  console.log("num is 0");  //numが0なら
}



EXQuestion = '問題5';
console.log(EXQuestion);

let numbers = [];   //変数numbersに空の配列を代入

for (let i = 0; i < 100; i++) {     //条件として100回繰り返す　　※0からカウントしているから
  numbers.push(i);   //numbers配列の末尾に追加するためpush　※先頭から追加する場合はunshiftにすること
}

console.log(numbers);



EXQuestion = '問題6';
console.log(EXQuestion);

let mixed = [4, '2', 5, '8', '9', 0, 1];

for (let i = 0; i < mixed.length; i++) {   //変数mixedの配列の長さ分だけ繰り返す
  let value = mixed[i];                    //変数valueにmixedの値を代入

  if (typeof value === "number") {    //   valueが数字の時
    if (value % 2 === 0) {  // valueが2で割り切れる時は偶数と表示
      console.log("even");
    } else {                //それ以外は奇数と表示
      console.log("odd");
    }
  } else {                          //valueが数字でないとき
  }
    console.log("not number");    
}
