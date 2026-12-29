const STORE_KEY="poundNagadDemo_v1";
const DEFAULT={users:[
 {phone:"01700000001",name:"Test User 1",pin:"1234",balance:1000},
 {phone:"01700000002",name:"Test User 2",pin:"1234",balance:1000},
 {phone:"01700000003",name:"Test User 3",pin:"1234",balance:1000}
],tx:[]};
function getDB(){try{const d=JSON.parse(localStorage.getItem(STORE_KEY));if(d&&Array.isArray(d.users)&&Array.isArray(d.tx))return d}catch(e){}return structuredClone(DEFAULT)}
function saveDB(d){localStorage.setItem(STORE_KEY,JSON.stringify(d))}
function money(n){return "৳"+Number(n).toLocaleString("en-BD",{minimumFractionDigits:2,maximumFractionDigits:2})}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
if(!localStorage.getItem(STORE_KEY))saveDB(DEFAULT);