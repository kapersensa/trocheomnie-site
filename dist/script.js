(function () {
  "use strict";

  var form = document.getElementById("newsletter-form");
  if (!form) return;

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    var name = form.querySelector("#imie");
    var email = form.querySelector("#email");
    var consent = form.querySelector("#zgoda");
    var ok = document.getElementById("form-ok");

    if (!name.value.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim()) || !consent.checked) {
      if (!name.value.trim()) name.focus();
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim())) email.focus();
      else consent.focus();
      return;
    }

    if (ok) ok.classList.add("show");
    form.reset();
  });
})();
