// main.js — titik masuk situs NusaStat: render rute hash, lalu render ulang
// setiap kali hash berubah.
import { render } from "./views.js";

window.addEventListener("hashchange", render);
render();
