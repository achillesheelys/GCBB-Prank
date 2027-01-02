// Light and dark mode for jockles.com. The site follows the device setting until the header
// button is used. The choice is remembered in this browser only, and is
// cleared when it matches the device again or the device setting changes.
//(function () {
 // var root = document.documentElement;
//   var media = window.matchMedia("(prefers-color-scheme: dark)");
//   var saved = null;
//   try { saved = localStorage.getItem("theme"); } catch (e) {}
//   if (saved === "light" || saved === "dark") root.setAttribute("data-theme", saved);

//   function device() { return media.matches ? "dark" : "light"; }
//   function current() { return root.getAttribute("data-theme") || device(); }
//   function follow() {
//     root.removeAttribute("data-theme");
//     try { localStorage.removeItem("theme"); } catch (e) {}
//   }

//   // document.addEventListener("DOMContentLoaded", function () {
//     var button = document.createElement("button");
//     button.type = "button";
//     button.className = "theme-toggle";
//     function label() {
//       button.textContent = current() === "dark" ? "\u2600 Light mode" : "\u263E Dark mode";
//     }
//     button.addEventListener("click", function () {
//       var next = current() === "dark" ? "light" : "dark";
//       if (next === device()) {
//         follow();
//       } else {
//         root.setAttribute("data-theme", next);
//         try { localStorage.setItem("theme", next); } catch (e) {}
//       }
//       label();
//     });
//     media.addEventListener("change", function () { follow(); label(); });
//     label();
//     document.querySelector("header").appendChild(button);
//   });
// })();
