const sum = (a,b) =>a+b;

console.log(sum(7,3));

module.exports = {sum};

// One euro is:
let oneEuroIs = {
    "JPY": 156.5, // japan yen
    "USD": 1.07, // us dollar
    "GBP": 0.87, // british pound
}

function fromDollarToYen(money){
    let dollar = parseInt(money);

    //regla de tres
    //1,07 dollar --> 1 euro
    //1 euro --> 156.5 yen
    dollar = dollar/oneEuroIs.USD;
    return dollar*oneEuroIs.JPY;
}

console.log(fromDollarToYen(10.8));

const fromEuroToDollar = (money)=>{
    let euro = parseInt(money);
    return euro*oneEuroIs.USD;
}

function fromYenToPound(money){
    let dollar = parseInt(money);
    dollar = dollar/oneEuroIs.JPY;
    return dollar*oneEuroIs.GBP;
}