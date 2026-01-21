"use strict";
//section 1
Object.defineProperty(exports, "__esModule", { value: true });
// let age:number=12;
// if (age<50)
//     age+=10;
// console.log(age)
// let sales=123_887_864
// let course="types"
// let is_public=true
//Array
// let numbers:number[]=[];
// numbers[0]=1;
// numbers[1]="2";
// section 2
//tuples
//1."mosh"
// let user:[number,string]=[1,"mosh"]
// user.push(1);
//enums
//Pascal 
//  const enum sizes {Small=1,Medium,Large};
// let MySize:sizes=sizes.Medium;
// console.log(MySize);
//function
// function calcullateTax(income:number,taxYear=2022):number{
//     if(taxYear<2022)
// return income*2;
//     return income*3;
// }
// calcullateTax(1000)
//objects
// let employee:{
//     id:number,
//     name:string
// }={id:1,name:"mosh"};
// employee.id=0;
//section 3
//advanced ts
//Type alias
// type Employee={
//     readonly id:number,
//     name:string,
//     retire:(date:Date)=>void
// }
// let employee:Employee={
//     id:1,
//     name:"mosh",
//     retire:(date:Date)=>{
//         console.log(data);
//     }
// }
//union
function kgTOLbs(weight) {
    if (typeof weight == 'number') {
        return weight * 2;
    }
    return parseInt(weight) * 3;
}
kgTOLbs(10);
kgTOLbs("10kg");
//# sourceMappingURL=index.js.map