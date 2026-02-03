document.getElementById("orderBtn").addEventListener("click", function () {

  let food = document.getElementById("foodName").value.trim().toLowerCase();
  let qty  = parseInt(document.getElementById("qty").value);
  let msg  = document.getElementById("msg");
  let history = document.getElementById("history");

  // Menu + Prices
  let menu = {
    "bariis": 15,
    "baasto": 15,
    "hilib": 15,
    "maraq": 15,
    "pizza": 15,

    "steak with potato": 25,
    "t-bone steak": 25,
    "rib eye steak": 25,
    "salmon steak": 25,

    "chicken caesar salad": 20,
    "teriyaki chicken": 20,
    "creamy chicken": 20,
    "chicken with potato": 20
  };

  // Haddii wax la gelin ama khalad jiro
  if (!food || qty <= 0) {
    msg.textContent = "Fadlan geli cunto iyo quantity sax ah!";
    msg.style.color = "red";
    return;
  }

  // Haddii cuntadu menu-ga ku jirin
  if (!menu.hasOwnProperty(food)) {
    msg.textContent = "Cuntadan menu-ga kuma jirto!";
    msg.style.color = "red";
    return;
  }

  // Xisaabi total price
  let price = menu[food];
  let total = price * qty;

  msg.textContent = `Waad dalbatay ${qty} x ${food}. Total Price = $${total}`;
  msg.style.color = "green";

  // 👉 **Kaydi dalabka liiska**
  let item = document.createElement("li");
  item.textContent = `${qty} x ${food} — $${total}`;
  history.appendChild(item);

  // Nadiifi input-ka
  document.getElementById("foodName").value = "";
  document.getElementById("qty").value = "";

  // Ka saar fariinta 3 ilb kadib
  setTimeout(() => {
    msg.textContent = "";
  }, 3000);
});