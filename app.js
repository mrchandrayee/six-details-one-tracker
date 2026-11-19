const $=id=>document.getElementById(id);
let toastTimer;
function toast(message){const el=$("toast");el.textContent=message;el.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove("show"),2200)}

// Journey timeline: move the active state forward one milestone at a time.
let currentStep=2;
const stepNames=["Confirmed","Preparing","On the way","Delivered"];
function renderSteps(){
 document.querySelectorAll(".step").forEach((el,i)=>{
  el.classList.toggle("done",i<currentStep);el.classList.toggle("active",i===currentStep);
  el.querySelector("i").textContent=i<currentStep?"✓":String(i+1);
 });
 $("stepMeta").textContent=`${currentStep+1} of 4`;
 $("stepMeta").nextElementSibling.textContent=currentStep===3?"Delivery complete":"steps shown · current one pulses";
 $("advanceStep").textContent=currentStep===3?"Reset journey ↺":"Simulate next update →";
 $("order-status").textContent=stepNames[currentStep];
}
$("advanceStep").addEventListener("click",()=>{
 currentStep=currentStep===3?0:currentStep+1;renderSteps();
 if(currentStep===3){$("distance").textContent="Delivered";toast("Order #4821 has been delivered.");}
 else toast(`Status updated: ${stepNames[currentStep]}`);
});
document.querySelectorAll(".step").forEach((el,i)=>el.addEventListener("click",()=>{currentStep=i;renderSteps();toast(`Showing: ${stepNames[i]}`)}));

// Live map marker moves along the route. This is a local demo, not GPS.
let mapProgress=0;
function moveMap(){
 mapProgress=Math.min(4,mapProgress+1);
 const positions=[["57%","48%","1.2 km"],["68%","37%","850 m"],["78%","27%","420 m"],["87%","17%","120 m"],["87%","17%","Delivered"]];
 const [left,top,distance]=positions[mapProgress];
 $("courierMarker").style.left=left;$("courierMarker").style.top=top;$("distance").textContent=distance;
 $("routeLive").style.strokeDashoffset=String(450-mapProgress*110);
 $("mapUpdated").textContent="Just now";
 if(mapProgress===4)toast("Courier reached your location.");
}
$("moveCourier").addEventListener("click",moveMap);
$("resetCourier").addEventListener("click",()=>{mapProgress=0;$("courierMarker").style.left="57%";$("courierMarker").style.top="48%";$("distance").textContent="1.2 km";$("routeLive").style.strokeDashoffset="0";toast("Courier marker reset.");});

// Courier contact actions are UI demos only; no call or message is sent.
$("callBtn").addEventListener("click",()=>{$("contactFeedback").textContent="Call action selected · demo only";toast("Call action is a demo — no call was placed.");});
$("messageBtn").addEventListener("click",()=>{$("contactFeedback").textContent="Message action selected · demo only";toast("Message action is a demo — no message was sent.");});

// Receipt folds into a compact row until the customer chooses to open it.
$("receiptToggle").addEventListener("click",()=>{
 const open=$("receiptToggle").getAttribute("aria-expanded")!=="true";
 $("receiptToggle").setAttribute("aria-expanded",String(open));$("receiptDetails").hidden=!open;
 $("receiptCount").textContent=open?"3 items":"1 row";
});

// Edit and save delivery instructions.
$("editNote").addEventListener("click",()=>{
 $("noteInput").value=$("noteText").textContent.replace(/[“”]/g,"");
 $("noteEdit").hidden=false;$("noteFeedback").textContent="Edit your instruction and save it below.";$("noteInput").focus();
});
$("cancelNote").addEventListener("click",()=>{$("noteEdit").hidden=true;$("noteFeedback").textContent="No changes made."});
$("saveNote").addEventListener("click",()=>{
 const value=$("noteInput").value.trim();if(!value){toast("Please enter a delivery note.");return;}
 $("noteText").textContent=`“${value}”`;$("noteEdit").hidden=true;$("noteFeedback").textContent="Instruction updated · shown back to you.";toast("Delivery note saved.");
});
$("helpBtn").addEventListener("click",()=>toast("Order support · demo interface"));
renderSteps();
