// to start json serve
npx json-server db.json

Day 1 — let, const, var + Scope

let-let ka use tab karte hain jab variable ki value future mein change ho sakti hai.

example-
let age = 20;
age = 21;
age = 22;

console.log(age); //22

const
-const ka use tab karte hain jab variable ki value future mein change nahi ho sakti hai. variable ko dobara assign ni kr skte.

Ab maan lo college ka naam hai:
const collegeName = "ABC College";
collegeName = "XYZ College";

//output error x

const object

String = text/data jo characters ka collection hota hai.

**\*\***\***\*\***String methods**\*\*\*\***\*\***\*\*\*\***

| Method          | Use                 |
| --------------- | ------------------- |
| `length`        | length find         |
| `toUpperCase()` | uppercase           |
| `toLowerCase()` | lowercase           |
| `trim()`        | extra spaces remove |
| `includes()`    | text exists?        |
| `startsWith()`  | starting check      |
| `endsWith()`    | ending check        |
| `indexOf()`     | index find          |
| `slice()`       | portion extract     |
| `substring()`   | portion extract     |
| `replace()`     | text replace        |
| `split()`       | String → Array      |

**\*\***\***\*\***ARRAY**\*\*\*\***\*\***\*\*\*\***
Array = multiple values ko ek single variable mein store karne ka way.

`````js
let students = ["Rahul", "Amit", "Neha", "Priya"];

**\*\***Array methods**\*\*\*\***

**Sort**

sort() -> Array ko sort krna

Isse JavaScript syntax highlighting mil sakti hai.

### Table

````js
let names = ["Neha", "Amit", "Rahul"];
names.sort();
console.log(names);

Result: ["Amit", "Neha", "Rahul"]

**for numbers**

let numbers = [10, 5, 20, 2];
numbers.sort();
console.log(numbers);

numbers.sort((a, b) => a - b); // Ascending
2, 5, 10, 20 //Result

numbers.sort((a, b) => b - a); //Descending
20, 10, 5, 2 //Result

| Method / Property | Kya karta hai?                     | Example                            | Result             |
| ----------------- | ---------------------------------- | ---------------------------------- | ------------------ |
| `length`          | Array ki length batata hai         | `arr.length`                       | `4`                |
| `push()`          | End mein item add                  | `arr.push("Neha")`                 | item added         |
| `pop()`           | End se item remove                 | `arr.pop()`                        | last item removed  |
| `unshift()`       | Start mein item add                | `arr.unshift("Rahul")`             | item added         |
| `shift()`         | Start se item remove               | `arr.shift()`                      | first item removed |
| `includes()`      | Item present hai ya nahi           | `arr.includes("Amit")`             | `true/false`       |
| `indexOf()`       | Item ka index find                 | `arr.indexOf("Amit")`              | `1`                |
| `find()` ⭐       | Pehla matching item/object         | `arr.find(x => x.id === 2)`        | one item           |
| `filter()` ⭐     | Matching multiple items            | `arr.filter(x => x.age > 18)`      | new array          |
| `map()` ⭐        | Har item ko transform karta hai    | `arr.map(x => x.name)`             | new array          |
| `reduce()` ⭐     | Array ko single value mein convert | `arr.reduce((sum,x)=>sum+x,0)`     | one value          |
| `forEach()`       | Har item par operation             | `arr.forEach(x => console.log(x))` | no new array       |
| `sort()`          | Array sort karta hai               | `arr.sort()`                       | sorted array       |
| `splice()`        | Add/remove items anywhere          | `arr.splice(1,1)`                  | modified array     |
| `slice()`         | Array ka portion copy karta hai    | `arr.slice(1,3)`                   | new array          |

/_Summary_/

STRING → Text ke saath kaam

ARRAY → Multiple values ke saath kaam

map() → Har item ko transform karo

filter() → Condition ke according items nikalo

find() → Ek matching item nikalo

reduce() → Sabko combine karke ek result banao

forEach() → Har item par action karo
`````

**Object = related data ko key: value pairs mein store karne ka way.**

```js
let student = {
  name: "Rahul",
  age: 22,
};

| Method / Concept     | Kya karta hai?                  | Example                          | Result                   |
| -------------------- | ------------------------------- | -------------------------------- | ------------------------ |
| `obj.key`            | Property access                 | `student.name`                   | `"Rahul"`                |
| `obj["key"]`         | Property access                 | `student["name"]`                | `"Rahul"`                |
| `Object.keys()` ⭐    | Saari keys deta hai             | `Object.keys(student)`           | `["name","age"]`         |
| `Object.values()` ⭐  | Saari values deta hai           | `Object.values(student)`         | `["Rahul",22]`           |
| `Object.entries()` ⭐ | Key + value pairs               | `Object.entries(student)`        | `[["name","Rahul"],...]` |
| `hasOwnProperty()`   | Property exist karti hai?       | `student.hasOwnProperty("name")` | `true`                   |
| `...spread` ⭐        | Copy / merge objects            | `{...student}`                   | New object               |
| `Object.assign()`    | Copy / merge                    | `Object.assign({}, obj1,obj2)`   | New object               |
| `delete`             | Property remove                 | `delete student.age`             | Property deleted         |
| `JSON.stringify()`   | Object → String                 | `JSON.stringify(student)`        | JSON string              |
| `JSON.parse()`       | String → Object                 | `JSON.parse(data)`               | Object                   |
| **Destructuring** ⭐  | Object se values easily extract | `const {name} = student`         | `name` variable          |

```

**Function = code ka ek reusable block jo ek specific kaam karta hai.**

| Concept         | Meaning                                | Example               |
| --------------- | -------------------------------------- | --------------------- |
| Function        | Reusable code block                    | `function add() {}`   |
| Call            | Function execute karna                 | `add()`               |
| Parameter       | Function ko receive hone wala variable | `function add(a,b)`   |
| Argument        | Call ke time actual value              | `add(10,20)`          |
| `return`        | Value bahar bhejna                     | `return a + b`        |
| `console.log()` | Console mein output dikhana            | `console.log(result)` |

_Callback Function_
Jab ek function ko doosre function ke argument ke roop mein pass karte hain, us function ko Callback Function kehte hain.

\*\*

| #   | Topic                                                      | Priority   |
| --- | ---------------------------------------------------------- | ---------- |
| 1   | **Functions**                                              | ⭐⭐⭐⭐⭐ |
| 2   | Arrow Functions                                            | ⭐⭐⭐⭐⭐ |
| 3   | Scope & Closures                                           | ⭐⭐⭐⭐   |
| 4   | `this` keyword                                             | ⭐⭐⭐⭐   |
| 5   | Spread & Rest Operators                                    | ⭐⭐⭐⭐⭐ |
| 6   | `map()` / `filter()` / `find()` / `reduce()` deep practice | ⭐⭐⭐⭐⭐ |
| 7   | Callbacks                                                  | ⭐⭐⭐⭐   |
| 8   | Promises                                                   | ⭐⭐⭐⭐⭐ |
| 9   | `async/await`                                              | ⭐⭐⭐⭐⭐ |
| 10  | Event Loop                                                 | ⭐⭐⭐⭐   |
| 11  | Shallow vs Deep Copy                                       | ⭐⭐⭐⭐   |
| 12  | Prototypes                                                 | ⭐⭐⭐     |

_Scope = kisi variable ko code ke kis area mein access kar sakte ho._

_Global Scope_ - Agar variable function/block ke bahar declare hua hai, to woh generally global scope mein hai.
| Keyword | Scope | Reassign? | Redeclare? |
| --------- | -------- | --------: | ---------: |
| `let` ⭐ | Block | ✅ Yes | ❌ No |
| `const` ⭐ | Block | ❌ No | ❌ No |
| `var` | Function | ✅ Yes | ✅ Yes |

_Lexical Scope-_ - Inner scope apne outer scope ke variables ko access kar sakta hai.

| Concept        | Meaning                                          |
| -------------- | ------------------------------------------------ |
| Global Scope   | Bahar declared variable                          |
| Function Scope | Function ke andar available                      |
| Block Scope    | `{}` ke andar available                          |
| `let`          | Block scoped + reassign allowed                  |
| `const`        | Block scoped + reassign not allowed              |
| `var`          | Function scoped                                  |
| Lexical Scope  | Inner scope outer variables access kar sakta hai |
| Scope Chain    | Inner → Outer → Global                           |

_Hoisting_--JavaScript execution se pehle declarations ko process karta hai. Is behavior ko commonly Hoisting kaha jata hai.

_Temporal Dead Zone (TDZ)_ -- let aur const variable declaration se lekar initialization tak ek aise phase mein hote hain jahan unhe access nahi kar sakte. Is phase ko Temporal Dead Zone kehte hain.
e.g.
console.log(name);
let name = "Sudhir";

|                           | `var`       | `let`  | `const` |
| ------------------------- | ----------- | ------ | ------- |
| Hoisted                   | ✅          | ✅\*   | ✅\*    |
| Before declaration access | `undefined` | ❌ TDZ | ❌ TDZ  |
| Block scoped              | ❌          | ✅     | ✅      |
| Reassign                  | ✅          | ✅     | ❌      |
| Redeclare same scope      | ✅          | ❌     | ❌      |
