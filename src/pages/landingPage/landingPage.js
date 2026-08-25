import "./landingPage.css";
import placeholderImg from "../../assets/images/images.png"

export function landingPage(imageSrc) {
    const contentDiv = document.getElementById('content');

    contentDiv.classList = "";

    contentDiv.appendChild(makeBanner(imageSrc));
    contentDiv.appendChild(makeInfoSection());

}

function makeBanner(imgBanner) {

    const section = document.createElement("section");
    const div = document.createElement("div");
    const title = document.createElement("h1");
    const para = document.createElement("p");
    const img = document.createElement("img");

    title.textContent = "Lorem Ipsum";
    para.textContent = `Lorem ipsum dolor sit amet, consectetur adipiscing 
    elit, sed do eiusmod tempor incididunt ut l.`
    img.src = imgBanner;

    section.classList = "banner";
    img.classList = "banner__img";
    div.classList = "banner__div";
    div.classList.add('container');
    
    div.appendChild(title);
    div.appendChild(para);

    section.appendChild(div);
    section.appendChild(img);


    return section;
}

function makeInfoSection() {
    const section = document.createElement("section");
    const title = document.createElement("h2");
    const divCards = document.createElement("div");

    const divCardOne = document.createElement("div");
    const titleCardOne = document.createElement("h3");
    const paraCardOne1 = document.createElement("p");
    const paraCardOne2 = document.createElement("p");
    const paraCardOne3 = document.createElement("p");
    const paraCardOne4 = document.createElement("p");

    const divCardTwo = document.createElement("div");
    const titleCardTwo = document.createElement("h3");
    const paraCardTwo = document.createElement("p");
    const imgCardTwo = document.createElement("img");

    title.textContent = "Lorem ipsum";

    titleCardOne.textContent = "Lorem ipsum";
    paraCardOne1.textContent = "Lorem ipsum - 20:00 a 20:00";
    paraCardOne2.textContent = "Lorem ipsum - 20:00 a 20:00";
    paraCardOne3.textContent = "Lorem ipsum - 20:00 a 20:00";
    paraCardOne4.textContent = "Lorem ipsum - 20:00 a 20:00";

    titleCardTwo.textContent = "Lorem ipsum";
    paraCardTwo.textContent = `Lorem ipsum dolor sit amet, consectetur 
    Lorem ipsumdolor sit amet, consectetu`;

    imgCardTwo.src = placeholderImg;

    section.classList = "info-section";
    section.classList.add("flex", "column");
    title.classList = "info__title";
    divCards.classList = "flex";
    divCards.classList.add("container", "info__cards");
    divCardOne.classList = "card";
    divCardOne.classList.add("info__card-one");
    divCardTwo.classList = "card";
    divCardTwo.classList.add("info__card-two")


    section.appendChild(title);
    section.appendChild(divCards);

    divCards.appendChild(divCardOne);
    divCards.appendChild(divCardTwo);

    divCardOne.appendChild(titleCardOne);
    divCardOne.appendChild(paraCardOne1);
    divCardOne.appendChild(paraCardOne2);
    divCardOne.appendChild(paraCardOne3);
    divCardOne.appendChild(paraCardOne4);

    divCardTwo.appendChild(titleCardTwo);
    divCardTwo.appendChild(paraCardTwo);
    divCardTwo.appendChild(imgCardTwo);

    return section;

}