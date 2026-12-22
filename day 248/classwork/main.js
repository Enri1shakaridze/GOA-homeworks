// 1) https://www.codewars.com/kata/56a75b91688b49ad94000015/train/javascript

function abundantNumber(num) {
    let res = 0
    for (let i = 0; i < num; i++) {
        if (num % i === 0) {
            res += i
        }
    }
    return res > num
}