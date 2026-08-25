import "./aboutPage.css"

export function aboutPage(img) {
    const divContent = document.getElementById("content");
    const container = document.createElement("div");

    container.classList.add("about-content");
    divContent.classList.add("column", "container");

    container.appendChild(makeAboutSection());
    container.appendChild(makeWorkWithUsSection(img));

    divContent.appendChild(container);

}

function makeAboutSection() {
    const divContent = document.createElement("div");
    const title = document.createElement("h1");
    const text = document.createElement("p");

    title.textContent = "Lorem Ipsum";
    text.textContent = `Sed ut perspiciatis unde omnis iste natus error sit 
    voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque 
    ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta 
    sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit 
    aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi 
    nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, 
    adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam 
    aliquam quaerat voluptatem. Ut enim ad minima veniam, quis nostrum exercitationem ullam 
    corporis suscipit laboriosam, nisi ut aliquid ex ea commodi consequatur? `;

    title.classList.add("text", "text--preset-1");
    text.classList.add("text");
    divContent.classList.add("gap-big", "flex", "column", "about-section");


    divContent.appendChild(title);
    divContent.appendChild(text);



    return divContent;
}

function makeWorkWithUsSection(img) {
    const section = document.createElement("div");
    const imgAA = document.createElement("img");
    const divInfo = document.createElement("div");
    const title = document.createElement("h3");
    const text = document.createElement("p");
    const button = document.createElement("button");

    imgAA.src = img;

    text.textContent = "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim  ";
    title.textContent = "Lorem Ipsum";
    button.textContent = "Work with us"


    title.classList.add("text", "text--preset-1");
    text.classList.add("text");
    section.classList.add("flex", "gap-big2");
    divInfo.classList.add("flex", "column", "work-with-us__info");
    button.classList.add("info__button", "text--white", "text", "text--preset-2");


    section.appendChild(imgAA);
    section.appendChild(divInfo);

    divInfo.appendChild(title);
    divInfo.appendChild(text);
    divInfo.appendChild(button);


    return section;
}