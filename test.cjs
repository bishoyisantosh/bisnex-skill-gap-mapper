const {skills,gap}=require("./logic.js");
const assert=require("node:assert/strict");
let count=0;const check=(x)=>{assert.ok(x);count++;};
let a=gap("Excel\nSQL","excel\nPower BI","SQL\nExcel");check(a.coverage===50&&a.items.length===3);check(gap("","","SQL").coverage===null);
console.log("Passed "+count+" assertions.");
