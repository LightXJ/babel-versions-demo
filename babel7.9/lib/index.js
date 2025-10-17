"use strict";

// 统一的测试代码，用于测试不同Babel版本的支持情况

console.log('=== Babel版本测试代码 ===\n');

// 1. ES2016 - 指数运算符 (**)
console.log('1. ES2016指数运算符:', 2 ** 3);

// 2. ES2017 - async/await
async function asyncTest() {
  return 'async/await works';
}
async function testAsync() {
  console.log('2. ES2017 async/await:', await asyncTest());
}
testAsync();

// 3. ES2018 - Rest/Spread属性
const obj = {
  a: 1,
  b: 2,
  c: 3
};
const {
  a,
  ...rest
} = obj;
console.log('3. ES2018 Rest属性:', rest);
const spreadObj = {
  ...obj,
  d: 4
};
console.log('4. ES2018 Spread属性:', spreadObj);

// 4. ES2019 - Array.flat()
const nestedArray = [1, 2, [3, 4, [5, 6]]];
console.log('5. ES2019 Array.flat():', nestedArray.flat());

// 5. ES2020 - 可选链操作符 (?.)
const user = {
  profile: {
    name: 'John'
  }
};
console.log('6. ES2020可选链:', user?.profile?.name);

// 6. ES2020 - 空值合并操作符 (??)
const value = null ?? 'default';
console.log('7. ES2020空值合并:', value);

// 7. ES2020 - BigInt
const bigNum = 123n;
console.log('8. ES2020 BigInt:', bigNum);

// 8. ES2021 - 逻辑赋值操作符
let x = 0;
x ||= 42;
console.log('9. ES2021逻辑赋值:', x);

// 9. ES2022 - 私有字段
class TestClass {
  #privateField = 'private';
  getPrivate() {
    return this.#privateField;
  }
}
const instance = new TestClass();
console.log('10. ES2022私有字段:', instance.getPrivate());
console.log('\n=== 测试完成 ===');