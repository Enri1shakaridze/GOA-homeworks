// შეასრულეთ Js-ით:
// 1) https://www.codewars.com/kata/57d2807295497e652b000139
function averages(numbers) {
    if (numbers === null) {
        return []
    }
    let res = []
    for (let i = 1; i < numbers.length; i++) {
        res.push((numbers[i - 1] + numbers[i]) / 2)
    }
    return res
}
// 2) https://www.codewars.com/kata/5680781b6b7c2be860000036
function vowelIndices(word) {
    let alpha = 'aeiouy'
    let res = []
    for (let i = 0; i < word.length; i++) {
        if (alpha.includes(word[i].toLowerCase())) {
            res.push(i + 1)
        }
    }
    return res
}