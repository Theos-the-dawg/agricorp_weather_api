//import user from ('.//user.js') 

//var balance = 1000;
// option of using a function to pass as a param to the others
function get_balance() {
  return balance=1000;
    
}
//function 1.) buy 
let buy = (purchase_amount)=>{
    if (balance>=purchase_amount){
        console.log(`purchase is successful`);
    }else{
        console.log(`error:amount is greater${purchase_amount} is greater than balance:${balance}`)
    }
}
//function 1.) pay
let pay=(account_number,amount)=>{
if(!account_number&& !amount){
    console.log(`account number  and amount cannot be empty`)
}
else if(amount>balance) {
    console.log(`${amount} is greater than ${balance} cannot pay person`);
}
else{
    console.log(`successful payment to account number:${account_number} amount:${amount}`);
    console.log(`remaining amount in balance:${balance-amount}`)
}
}
//function3.) deposit
let deposit=(account_number,amount)=>{
if(!account_number && !amount){
    console.log('error, no amount nor bank account was given');
}
else if(amount===0 || !amount){
    console.log(`you cannot deposit less than 0`)
}else{
   balance= balance + amount;
   console.log(balance)

}
}

//buy(2000);
//pay(123,2000);
//deposit(123,0)

const mybank = {
    user_1:{
        "Fname":"motheo",
        "Lname":"marutla",
     banking_details:  {
        "account_num":"123",
        "accounts":{"cheque":[2000,4000],"savings":4000},
        "intrest_on_account":function(){
        let today = Date.now();
        today.toString()
        return today
        }},
        contact_details:{
            "number":"076954061",
            "email":"motheo13@outlook.com"
        }},

        "user_2":{
        "Fname":"motheo",
        "Lname":"marutla",
     banking_details:  {
        "account_num":"123",
        "accounts":{"cheque":[10000,2000],"savings":5000},
        "intrest_on_account":function(){
        let today = Date.now();
        today.toString()
        return today
        }} }
}

const database = {
  users_1: {
    Fname: "motheo",
    Lname: "marutla",
    account_types: {
      cheque: { account1: 2000, account2: 3000 },
      savings: 1000
    }
  },
  users_2: {
    Fname: "gerald",
    Lname: "kapurura",
    account_types: {
      cheque: { account1: 2000, account2: 3000 },
      savings: 1000
    }
  },
  users_3: {
    Fname: "master",
    Lname: "masso",
    account_types: {
      cheque: { account1: 4000, account2: 11000 },
      savings: 1000
    }
  }
}


//Function/Question 1 
let getuserbalance=(balance)=>{
console.log(balance)
}
//getuserbalance(mybank.user_1.banking_details.accounts.cheque);




let highest_lowest = () => {
  let user1_cheque = mybank.user_1.banking_details.accounts.cheque;
  let user2_cheque = mybank.user_2.banking_details.accounts.cheque;

 let user1largest_num = Math.max(...user1_cheque);
 let user1smallest_num = Math.min(...user1_cheque);


 let user2largest_num = Math.max(...user2_cheque);
 let user2smallest_num = Math.min(...user2_cheque);

  console.log(`user1 largest_value ${user1largest_num} the smallest ${user1smallest_num}` );

  console.log(`user2 largest_value ${user2largest_num} the smallest ${user1smallest_num}`);

  if(user2largest_num>user1largest_num){
    console.log(`the highest value of theses is ${user2largest_num}`)
  }
  else if (user2smallest_num>user1smallest_num){
    console.log(`the highest value of theses is ${user2smallest_num}`) 
  }




  
//   const data = Object.values(database);

//   const numericValues = data.flatMap(item => {
//     const cheque = item.account_types?.cheque;
//     if (typeof cheque === 'object') {
//       return Object.values(cheque).filter(value => typeof value === 'number');
//     }
//     return typeof cheque === 'number' ? [cheque] : [];
//   });

//   if (numericValues.length === 0) {
//     console.log('No cheque values found in database');
//     return;
//   }

//   const max = Math.max(...numericValues);
//   const min = Math.min(...numericValues);
//  console.log(max, min);
}
//highest_lowest();
//get_balance()

let apply_interest =(data)=>{
 //data =get_balance(); 
//console.log(data)
//option1 


//option2
let interest = data * (10/100);
console.log(interest+=data)
}
apply_interest(get_balance());