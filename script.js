const toggle = document.querySelector("#billing-toggle");
const amounts = document.querySelectorAll(".amount");

toggle.addEventListener("click", function () {
  // aria-checked "true" = aylıq, "false" = illik
  const isMonthly = toggle.getAttribute("aria-checked") === "true";
  const showMonthly = !isMonthly;

  toggle.setAttribute("aria-checked", showMonthly);

  // hər kartın qiymətini data atributundan götürüb dəyişirik
  amounts.forEach(function (amount) {
    if (showMonthly) {
      amount.textContent = amount.dataset.monthly;
    } else {
      amount.textContent = amount.dataset.annually;
    }
  });
});
