
export function landingPage(imageSrc) {

    const divContent = document.getElementById('content');

    const image = document.createElement('img');
    image.src = imageSrc;
    image.alt = "Placeholder image";

    const title = document.createElement('h1');
    title.textContent = "Lorem, ipsum dolor."

    const para = document.createElement("p");
    para.textContent = `Lorem ipsum dolor sit amet consectetur, 
    adipisicing elit. Id ratione, molestiae obcaecati saepe natus nisi?`

    divContent.appendChild(image);
    divContent.appendChild(title);
    divContent.appendChild(para);

}