// 2)შექმენი საბაზისო კლასი Account და მემკვიდრე კლასი SavingsAccount.
// Account კლასი:
// კონსტრუქტორი იღებს owner (სახელი) და _balance (საწყისი ბალანსი, 0).
// უნდა ჰქონდეს მეთოდები deposit(amount) და withdraw(amount) (თუ თანხა ბალანსზე მეტია ან უარყოფითია, დააბრუნოს შეტყობინება).
// ჰქონდეს გეტერი get balance(), რომელიც აბრუნებს მიმდინარე ბალანსს.

class Account{
    constructor(owner){
        this.owner=owner;
        this._balance=0
    }
    deposit(amount){
        amount >= 1? this._balance+=amount : 0
    }
    wirtdraw(amount){
        amount < this._balance ? this._balance -= amount : 0
    }
    get balance(){
        return this._balance
    }
}
// SavingsAccount კლასი (Account-ის child)
// კონსტრუქტორში დამატებით იღებს interestRate (მაგ. 0.05 — 5%). გამოიყერე super-ი მშობლიდან დანარჩენი კუთვნილებების გადმოსატანად. 
// მას ასევე ჰქონდეს გეტერი get projectedAnnualInterest(), რომელიც გამოითვლის და დააბრუნებს მოსალოდნელ წლიურ სარგებელს მიმდინარე ბალანსის მიხედვით.
class SavingsAccount extends Account{
    constructor(owner, interestRate){
        super(owner);
        this.interestRate=interestRate;
    }
    get projectedAnnualInterest(){
        return this._balance + (this._balance * this.interestRate)
    }
}
const owner1 = new SavingsAccount("Enrike", 0.15)
owner1.deposit(2000)
console.log(owner1.balance)
owner1.wirtdraw(1000)
console.log(owner1.balance)
console.log(owner1.projectedAnnualInterest)
// 3) შექმენი კლასი Product, რომელიც წარმოადგენს მაღაზიის ნივთს.
// მისი კონსტრუქტორი იღებს name, price (საბაზისო ფასი) და discountPercent (ფასდაკლების პროცენტი, defaultად 0).
// დაამატე გეტერი get finalPrice(), რომელიც გამოითვლის ფასს ფასდაკლების გათვალისწინებით.
// ასევე, დაამატე გეტერი get formattedPrice(), რომელიც აბრუნებს ფასს სტრინგის სახით, მაგალითად "85.00 ₾".
// დაამატე სტატიკური მეთოდი applyDiscount(products, extraPercent), რომელიც იღებს პროდუქტების მასივს და დამატებით ფასდაკლებას, და აბრუნებს ახალ მასივს ისე, რომ ფასდაკლება 100%-ს არ აღემატებოდეს.
// ასევე, დაამატე სტატიკური მეთოდი mostExpensive(products), რომელიც პოულობს და აბრუნებს ყველაზე ძვირ პროდუქტს (finalPrice-ის მიხედვით).

class Product{
    constructor(name,price){
        this.name = name;
        this.price = price;
        this._discountPercent=0
    }
    get finalprice(){
        return this.price + (this.price*this._discountPercent)
    }
    get formattedPrice(){
        return String(Number(this.price).toFixed(2))+' ₾'
    }
    static
    applyDiscount(products, extraPercent){
        let res = []
        for(let i of products){
            res.push({
                prName: i.prName,
                price: i.price -= (i.price * (extraPercent / 100))
            })
        }
        return res
    }
    static
    mostExpensive(products){
        let res = products.sort((a,b) => b.price - a.price)
        return res[0]
    }
}
let arr = [
    {
        prName: 'bread',
        price: 10
    },
    {
        prName: 'banana',
        price: 20
    },
    {
        prName: 'orange',
        price: 15
    },
    {
        prName: 'bluebery',
        price: 5
    }
]
console.log(Product.applyDiscount(arr, 10))
console.log(Product.mostExpensive(arr))