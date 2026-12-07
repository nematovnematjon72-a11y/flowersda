const cartCount = document.getElementById("cart-count");
const toast = document.getElementById("toast");
let count = 0;
let toastTimer;

document.querySelectorAll(".add-button").forEach((button) => {
  button.addEventListener("click", () => {
    count += 1;
    cartCount.textContent = count;
    toast.text.textContent = `${button.dataset.name} added to cart`;

    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
  });
});
