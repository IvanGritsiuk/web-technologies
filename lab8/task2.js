function createCounter() {
  let count = 0

  return function () {
    count = count + 1
    console.log(count)
  }
}

const counter1 = createCounter()
counter1() // вывод: 1
counter1() // вывод: 2

const counter2 = createCounter()
counter2() // вывод: 1
counter2() // вывод: 2