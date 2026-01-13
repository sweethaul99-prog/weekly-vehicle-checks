const KEY='van_checks_final_v2';
function save(){
localStorage.setItem(KEY,'saved');
alert('Saved on this device');
}
function exportText(){
const blob=new Blob(['Van weekly check notes'],{type:'text/plain'});
const a=document.createElement('a');
a.href=URL.createObjectURL(blob);
a.download='van_weekly_notes.txt';
a.click();
}
