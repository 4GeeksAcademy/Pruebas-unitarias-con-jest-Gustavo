const sum = (a,b) =>a+b;

console.log(sum(7,3));



// One euro is:
let oneEuroIs = {
    "JPY": 156.5, // japan yen
    "USD": 1.07, // us dollar
    "GBP": 0.87, // british pound
}

const fromDollarToYen = (dollar) => {

    //regla de tres
    //1,07 dollar --> 1 euro
    //1 euro --> 156.5 yen
    dollar = dollar/oneEuroIs.USD;
    return dollar*oneEuroIs.JPY;
}

const fromEuroToDollar= function (euro){
    console.log(euro);
    return euro*oneEuroIs.USD;
}

console.log(fromEuroToDollar("3.5"));

const fromYenToPound = (dollar) => {
    dollar = dollar/oneEuroIs.JPY;
    return dollar*oneEuroIs.GBP;
}





module.exports = {sum, fromEuroToDollar, fromDollarToYen, fromYenToPound}; 