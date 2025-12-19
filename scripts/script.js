// Fake backend

function createOrder() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve();
    }, 2000);
  });
}

///////////////////////////////////

const getIconByType = (type) => {
  switch (type) {
    case "success":
      return "done";
    case "info":
      return "info";
    case "error":
      return "error";
    default:
      return "done";
  }
};

const constructNotification = (title, text, type) => {
  return `
    <div class="notification notification--${type}">
      <div class="notification__icon">
        <span class="material-symbols-rounded">
          ${getIconByType(type)}
        </span>
      </div>

      <div class="notification__data">
        <div class="notification__title">${title}</div>
        <div class="notification__text">${text}</div>
      </div>

      <span class="material-symbols-rounded notification__close"
        onclick="closeNotification(this)">close</span>
    </div>
  `;
};

function closeNotification(el) {
  const notification = el.parentElement;
  notification.classList.add("notification--hidden");
  setTimeout(() => notification.remove(), 300);
}

/////////////////////////////////////

const form = document.getElementById("form");
const buttons = document.getElementById("buttons");
const notifications = document.getElementById("notificationsContainer");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  await createOrder();

  buttons.classList.remove("buttons--hidden");

  notifications.insertAdjacentHTML(
    "afterbegin",
    constructNotification(
      "Заказ создан",
      "Ожидайте дальнейшей информации",
      "success"
    )
  );
});

///////////////////////////////////////

document.getElementById("buttonPaid").addEventListener("click", () => {
  notifications.insertAdjacentHTML(
    "afterbegin",
    constructNotification("Заказ оплачен", "Ожидайте отправки", "info")
  );
});

document.getElementById("buttonSent").addEventListener("click", () => {
  notifications.insertAdjacentHTML(
    "afterbegin",
    constructNotification("Заказ отправлен", "Ожидайте курьера", "info")
  );
});

document.getElementById("buttonGet").addEventListener("click", () => {
  notifications.insertAdjacentHTML(
    "afterbegin",
    constructNotification("Заказ получен", "Ждём вас снова!", "success")
  );
});
