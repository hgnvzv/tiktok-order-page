// ضع القيم الخاصة بك هنا
const BOT_TOKEN = "7992412238:AAEPCRz_4JnexCUYKeW2jLvdXsqCsOPtbd0";
const CHAT_ID = "120677728";

const orderBtn = document.getElementById("orderBtn");
const orderForm = document.getElementById("orderForm");
const msg = document.getElementById("msg");

orderBtn.addEventListener("click", () => {
  orderForm.classList.toggle("hidden");
});

orderForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const phone = document.getElementById("phone").value;
  const address = document.getElementById("address").value;

  const text = `🛒 طلب جديد:\n👤 الاسم: ${name}\n📞 الهاتف: ${phone}\n📍 العنوان: ${address}`;

  fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: CHAT_ID,
      text: text,
    }),
  })
    .then(() => {
      msg.style.color = "green";
      msg.textContent = "✅ تم إرسال الطلب بنجاح!";
      orderForm.reset();
      orderForm.classList.add("hidden");
    })
    .catch(() => {
      msg.style.color = "red";
      msg.textContent = "❌ حدث خطأ أثناء الإرسال";
    });
});
