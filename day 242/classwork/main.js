// 6kyu
// 1) https://www.codewars.com/kata/554ca54ffa7d91b236000023/train/javascript
function deleteNth(arr, n) {
    let res = []
    for (let i of arr) {
        let r = res.filter((x) => x === i)
        if (r.length < n) {
            res.push(i)
        }
    }
    return res
}
// 7kyu
// 2) https://www.codewars.com/kata/57ee99a16c8df7b02d00045f/train/javascript
function flattenAndSort(array) {
    let res = []
    for (let i of array) {
        if (i.length >= 1) {
            for (let x of i) {
                res.push(x)
            }
        }
    }
    return res.sort((a, b) => a - b)
}