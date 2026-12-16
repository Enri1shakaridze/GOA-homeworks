// 1) https://www.codewars.com/kata/568ff914fc7a40a18500005c/train/javascript


function distancesFromAverage(arr) {
    let res = arr.reduce((a, b) => a + b, 0) / arr.length
    let res2 = []
    for (let i of arr) {
        res2.push(Number((res - i).toFixed(2)))
    }
    return res2
}
// 2) https://www.codewars.com/kata/59ca8e8e1a68b7de740001f4/train/javascript

function solve(a, b) {
    let res = []
    for (let i of b) {
        let r = a.filter(x => x === i)
        res.push(r.length)
    }
    return res
}