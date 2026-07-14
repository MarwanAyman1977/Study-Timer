let min=document.getElementById("min");
let starterTimer=document.getElementById("starterTimer");
let timeDown=document.getElementById("timeDown");
let sessionSpan=document.getElementById("sessions");
let resetbtn=document.getElementById("resetbtn");
let msg=document.getElementById("msg")

starterTimer.addEventListener("click",function(){
let time=min.value;


let sessions=parseInt(localStorage.getItem("sessions"))|| 0;

sessionSpan.textContent=sessions

if (isNaN(time) || time <=0){
    alert("pleas enter availd numbers of min❌");
    return;
}

let  totalseconds=time*60   


msg.textContent="Focus on studyng...🧠";

let interval=setInterval(function(){
  let mins=Math.floor(totalseconds/60);

  let secs= totalseconds % 60;
  


  timeDown.textContent=`${mins.toString().padStart(2,"0")} : ${secs.toString().padStart(2,"0")} `;
  totalseconds--;


if(totalseconds<0){

   clearInterval(interval);
   alert("Times up!Take a short break");
   timeDown.textContent="00:00";
   msg.textContent="session completed🎉✅";
   
   sessions++;
   localStorage.setItem("sessions", sessions)
   sessionSpan.textContent=sessions

}
},1000);
});



function Reset(){
  if (confirm("Are you sure you wanna reset your brogress"))
    localStorage.removeItem("sessions");
    sessionSpan.textContent="0";
    sessions=0;
    alert("Progress reset sucessfully✅✅✅")
}


























