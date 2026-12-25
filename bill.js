// bill.js - split the bill between friends
const billText = "87";
const friends = 4;
const wallet = 25;
const bill = Number(billText);
const leftover = bill % friends;
const share = (bill - leftover) / friends;
const isEvenFriends = friends % 2 === 0;
const canCoverBill = wallet >= share && bill > 0;
console.log(`Bill: ${bill}, leftover: ${leftover}, share: ${share}`);
console.log(`Even friends: ${isEvenFriends}`);
console.log(`Can cover share & bill > 0: ${canCoverBill}`);
console.log(Number("ten")); // NaN - "ten" is not a valid numeric string, so conversion fails