// Eye buttons show / hide the password
document.querySelectorAll(".toggle").forEach(function (btn) {
  btn.addEventListener("click", function () {
    var input = document.getElementById(btn.dataset.target);
    var show = input.type === "password";
    input.type = show ? "text" : "password";
    btn.setAttribute("aria-label", show ? "Hide password" : "Show password");
  });
});
document.querySelector("form").addEventListener("submit", function (e) { e.preventDefault(); });