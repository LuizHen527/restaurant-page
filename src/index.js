import { landingPage } from "./pages/landingPage/landingPage.js";
import img from "./assets/images/images.png";
import "./styles.css";
import menuPage from "./pages/menuPage/menuPage.js";
import { aboutPage } from "./pages/aboutPage/aboutPage.js";

(function () {
  landingPage(img);

  const btnHome = document.getElementsByClassName("button--home");
  const btnMenu = document.getElementsByClassName("button--menu");
  const btnAbout = document.getElementsByClassName("button--about");

  addEventToButtons(btnHome, () => {
    let content = document.querySelector("#content");

    content.innerHTML = "";

    landingPage(img);

    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  addEventToButtons(btnMenu, () => {
    let content = document.querySelector("#content");

    content.innerHTML = "";

    menuPage();

    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  addEventToButtons(btnAbout, () => {
    let content = document.querySelector("#content");

    content.innerHTML = "";

    aboutPage(img);

    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();

function addEventToButtons(elementCollection, eventFunction) {
  for (const element of elementCollection) {
    element.addEventListener("click", eventFunction);
  }
}
