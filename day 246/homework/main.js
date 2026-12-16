// ამოხსენით JS-ით

// 1) https://www.codewars.com/kata/581c6b075cfa83852700021f/train/javascript

// 2) https://www.codewars.com/kata/568ff914fc7a40a18500005c/train/javascript
function distancesFromAverage(arr) {
    let res = arr.reduce((a, b) => a + b, 0) / arr.length
    let res2 = []
    for (let i of arr) {
        res2.push(Number((res - i).toFixed(2)))
    }
    return res2
}