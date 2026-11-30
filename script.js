const roleElement = document.querySelector("#typed-role");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

if (
  roleElement &&
  !prefersReducedMotion.matches &&
  typeof Typed !== "undefined"
) {
  new Typed("#typed-role", {
    strings: [
      "Cybersecurity Engineer",
      "Web Development Student",
      "Aspiring Technology Leader"
    ],
    typeSpeed: 55,
    backSpeed: 30,
    backDelay: 1500,
    loop: true,
    smartBackspace: true
  });
}
