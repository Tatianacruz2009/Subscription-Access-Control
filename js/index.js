function accessControl() {
  let isPaid = document.getElementById("paid").value === "true";
  let plan = document.getElementById("plan").value;

  let result = !isPaid ? "blocked" :
               plan === "premium" ? "full" : "limited";

  document.getElementById("result").innerText = result;
}