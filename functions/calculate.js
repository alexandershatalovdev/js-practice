function makeCoffee(callback) {
  console.log("Варю кофе...");
  callback();
}

function notifyClient() {
  console.log("Ваш кофе готов!");
}
makeCoffee(notifyClient);

function learnTopic(topic, callback) {
  console.log(`Я изучаю: ${topic}`);
  callback();
}
function done() {
  console.log("Готово!");
}
learnTopic("callbacks", done);

function calculate(a, b, operation) {
  return operation(a, b);
}
function add(x, y) {
  return x + y;
}
function multiply(x, y) {
  return x * y;
}
function subtract(x, y) {
  return x - y;
}
console.log(calculate(3, 4, add)); // 7
console.log(calculate(3, 4, multiply)); // 12
console.log(calculate(10, 4, subtract)); // 6
