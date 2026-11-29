class Programming_language{
    constructor(developer,userCount){
        this._developer = developer;
        this.userCount=userCount;
    }
    IncreaseUserCount(){
        this.userCount+=1
    }
}
class Javascript extends Programming_language{
    constructor(developer,yearOfRelease,userCount){
        super(developer,userCount);
        this.yearOfRelease=yearOfRelease
    }
    get developer(){
        return this._developer
    }
}
class Python extends Programming_language{
    constructor(developer, userCount, library){
        super(developer,userCount);
        this._library=library
    }
    get library(){
        return this._library
    }
}

let pr1 = new Javascript('random1', 2010, 1)
let pr2 = new Python('random1', 1, 'random2')

console.log(pr1.developer)
console.log(pr1.userCount)
pr1.IncreaseUserCount()
console.log(pr1.userCount)


console.log(pr2.library)
console.log(pr2.userCount)
pr1.IncreaseUserCount()
console.log(pr2.userCount)