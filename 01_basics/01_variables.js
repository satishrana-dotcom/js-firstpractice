const accountId = 12321;
let accountEmail = "satish@example.com";
var accountPassword = "12345";
accountCity = "Bhopal";

// accountId = 10; // not allowed for const
accountEmail = "hdfc@example.com"; 
accountPassword = "009988";
accountCity = "Balaghat";
let accountState ;
console.log(accountId);
/*
Prefer not to use var
because of issue in block scope and functional scope
*/
console.table([accountId,accountPassword,accountEmail,accountCity,accountState]);