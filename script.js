
document.getElementById("orderForm")?.addEventListener("submit", function(e){
  e.preventDefault();
  const formData = new FormData(this);
  let message = "سفارش جدید:%0A";
  for (let [key, value] of formData.entries()) {
    message += key + ": " + value + "%0A";
  }
  fetch(`https://api.telegram.org/bot8294777354:AAGX5u44nct4Sy398xAnf7eOUAr75XnW7Og/sendMessage?chat_id=7256032646&text=${message}`)
  .then(r=>alert("سفارش ارسال شد"))
  .catch(err=>alert("خطا در ارسال سفارش"));
});
