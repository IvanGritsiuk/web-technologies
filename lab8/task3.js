function spinWords(text) {
  const words = text.split(' ')

  for (let i = 0; i < words.length; i++) {
    if (words[i].length >= 5) {
      words[i] = words[i].split('').reverse().join('')
    }
  }

  return words.join(' ')
}

const result1 = spinWords( "Привет от Legacy" )
console.log(result1) // вывод: тевирП от ycageL
const result2 = spinWords( "This is a test" )
console.log(result2) // вывод: This is a test