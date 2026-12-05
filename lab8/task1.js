function pickPropArray(array, prop) {
  const values = []

  for (let i = 0; i < array.length; i++) {
    if (prop in array[i]) {
      values.push(array[i][prop])
    }
  }

  return values
}

const students = [
  { name: 'Павел', age: 20 },
  { name: 'Иван', age: 20 },
  { name: 'Эдем', age: 20 },
  { name: 'Денис', age: 20 },
  { name: 'Виктория', age: 20 },
  { age: 40 },
]

const result = pickPropArray(students, 'name')

console.log(result) // вывод: [ 'Павел', 'Иван', 'Эдем', 'Денис', 'Виктория' ]