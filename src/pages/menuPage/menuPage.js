import placeholderImg from "../../assets/images/images.png";
import "./menuPage.css";

export default function menuPage() {
    const divContent = document.getElementById('content');

    const container = document.createElement("div");
    const pageTitle = document.createElement("h1");
    const divCards = document.createElement("div");

    pageTitle.textContent = "Lorem Ipsum"

    container.classList = "flex";
    container.classList.add("column", "menu-content");
    divCards.classList = "cards";
    divCards.classList.add("flex", "column");
    divContent.classList.add("column", "container");


    divContent.appendChild(container);
    container.appendChild(pageTitle);
    container.appendChild(divCards);

    divCards.appendChild(makeFoodCard());
    divCards.appendChild(makeFoodCard());
    divCards.appendChild(makeFoodCard());
    divCards.appendChild(makeFoodCard());
}

function makeFoodCard() {
    const card = document.createElement("div");

    const contentCard = document.createElement("div");
    const imgFood = document.createElement("img");
    const titleFood = document.createElement("h3");
    const description = document.createElement("p");

    const buttonPriceDiv = document.createElement("div");
    const btnOrder = document.createElement("button");
    const price = document.createElement("span");

    imgFood.src = placeholderImg;
    titleFood.textContent = "Lorem ipsum";
    description.textContent = `Lorem ipsum dolor sit amet, consectetur 
    adipiscing elit, sed do eiusmod tempor incididunt ut labore.`;
    btnOrder.textContent = "Order";
    price.textContent = "$30,00";


    card.classList = "card-food";
    card.classList.add("flex");

    contentCard.classList = "flex"
    contentCard.classList.add("column");

    btnOrder.classList = "button-order";

    price.classList = "price-tag";



    card.appendChild(imgFood);
    card.appendChild(contentCard);

    contentCard.appendChild(titleFood);
    contentCard.appendChild(description);
    contentCard.appendChild(buttonPriceDiv);

    buttonPriceDiv.appendChild(price);
    buttonPriceDiv.appendChild(btnOrder);

    return card

}