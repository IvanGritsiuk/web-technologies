function longestCommonPrefix(strs) {
  const first = strs[0]

  for (let length = first.length; length >= 2; length--) {
    const ending = first.slice(first.length - length)
    let count = 0 

    for (let i = 1; i < strs.length; i++) {
      if (strs[i].endsWith(ending)) {
        count = count + 1
      }
    }

    if (count === strs.length - 1) {
      return ending
    }
  }

  return ''
}

console.log(longestCommonPrefix(['цветок', 'поток', 'хлопок'])) // вывод: "ок"
console.log(longestCommonPrefix(['собака', 'гоночная машина', 'машина'])) // вывод: ""