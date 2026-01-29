let monthNum = +prompt("please enter the Number of months 6 or 12 months");
let monthsCoast = 0;
let finalPrice = 0;
let vat = 0;
let value = 0;
let discount = 0;
let personalTraing = false;
let price = 0;

if (monthNum == 6) {
  monthsCoast = 350 * monthNum;
  console.log("The price of 6 months membership is " + monthsCoast);
  discount = (10 / 100) * monthsCoast;
  console.log("The discount value is " + discount);
  value = monthsCoast - discount;
  console.log("The price after discount " + value);

  personalTraing = confirm("Do you want a personal training");

  if (personalTraing == true) {
    price = 200 + value;
    let personalTraing = console.log(
      "the price after personalTraing is " + price,
    );
    vat = (14 / 100) * price;
    finalPrice = vat + price;
    console.log("Your Total membership price is " + finalPrice);
  } else {
    vat = (14 / 100) * value;
    finalPrice = vat + value;
    console.log("Your Total membership price is " + finalPrice);
  }
} else {
  if (monthNum == 12) {
    monthsCoast = 350 * monthNum;
    console.log("The price of 12 months membership is " + monthsCoast);
    discount = (15 / 100) * monthsCoast;
    console.log("The discount value is " + discount);
    value = monthsCoast - discount;
    console.log("The price after discount " + value);

    personalTraing = confirm("Do you want a personal training");

    if (personalTraing == true) {
      price = 200 + value;
      let personalTraing = console.log(
        "the price after personalTraing is " + price,
      );
      vat = (14 / 100) * price;
      finalPrice = vat + price;
      console.log("Your Total membership price is " + finalPrice);
    } else {
      vat = (14 / 100) * value;
      finalPrice = vat + value;
      console.log("Your Total membership price is " + finalPrice);
    }
  } else {
    document.writeln("sorry,there's no offer for you");
  }
}
