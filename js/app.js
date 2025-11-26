//---------------------------------------------------------------//
//--=============================1-Masala:=====================--//
//---------------------------------------------------------------//
//
// const sentence34 = "The quick brown fox jumps over the lazy dog";
//
// function getAcronym(sentence) {
//   let sort =   sentence.split(" ")    
//   let delate = sort.map((el) => {
//    return el.charAt(0) 
//   })
//     console.log(delate);
// }
// getAcronym(sentence34)
//
//---------------------------------------------------------------//
//--=============================2-Masala:=====================--//
//---------------------------------------------------------------//
//
// const data35 = [
//   { name: "Ali", value: "123abc456" },
//   { name: "Gulsara", value: "789xyz012" },
// ];
// 
// function extractNumbers(data) {
//    return data.map((el) => {
//     let son = el.value.replace(["q,w,e,r,t,y,u,i,o,p,a,s,d,f,g,h,j,k,l,z,x,c,v,b,n,m"] , "")
//  
//     return   {
//        name: el.name ,  
//        numericValue: son
//       }
//   })
// }
// 
// console.log(extractNumbers(data35));
//
//---------------------------------------------------------------//
//--=============================3-Masala:=====================--//
//---------------------------------------------------------------//
// 
// const colors36 = ["red", "blue", "green", "red", "blue", "red"];
//
// function getUniqueColors(colors) {
//   let unique = Array.from(new Set(colors));
//   katta = unique.map((el) => {
//     return el.toUpperCase() 
//   })
//   result = katta.join(", ")
//   console.log(result);
// }
//
// getUniqueColors(colors36)
//
//---------------------------------------------------------------//
//--=============================4-Masala:=====================--//
//---------------------------------------------------------------//
//
// const transactions37 = [
//   { amount: "50.99$", date: "2024-11-15" },
//   { amount: "100.50$", date: "2024-11-16" },
//   { amount: "75.25$", date: "2024-11-17" },
// ];
// 
// function getTotalAmount(transactions) {
//   let barchaAmout = 0
//   let cut1 = transactions.forEach(el => {
// 
//     let cut1 = el.amount.replace("$", "");  
//   }); 
// barchaAmout + cut1
// console.log(cut1);
// }
// 
// getTotalAmount(transactions37);
//
//---------------------------------------------------------------//
//--=============================5-Masala:=====================--//
//---------------------------------------------------------------//
//
// const message38 = "   hello   world   javascript   ";
// 
// function cleanMessage(message) {
//   let boshjoy = message.trim()
//   bosh = boshjoy.split(/\s+/)
//   bosh.join(" ")
//   console.log(bosh);
// 
// }
// 
// cleanMessage(message38);
//
//---------------------------------------------------------------//
//--=============================6-Masala:=====================--//
//---------------------------------------------------------------//
//
// const products39 = [
//   { name: "Laptop", tags: "electronics,computers" },
//   { name: "Desk", tags: "furniture,office" },
//   { name: "Monitor", tags: "electronics,displays" },
// ];
// 
// function getElectronicsProducts(products) {
//     products.map((el) => {
//     let ajratilgan = el.tags.split(",")
//     console.log(ajratilgan);
//   })
//     products.filter((el) => {
//       if(el.tags.includes("electronics"))
//         console.log(true);
//     })
// }
// 
// getElectronicsProducts(products39)
//
//---------------------------------------------------------------//
//--=============================7-Masala:=====================--//
//---------------------------------------------------------------//
//
// const usernames40 = ["Ali1991", "Gulsara2000", "Mirjon1985"];

// function formatUserProfiles(usernames) {
//   usernames.map((el) => {
//   let withoutnumber =  el.replace(/[0-9]/g, "")
//   console.log(withoutnumber);
//   let user =  usernames.slice(usernames ,withoutnumber)
//   console.log(user);
  
//   })
// }
// formatUserProfiles(usernames40)