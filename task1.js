let ul = document.querySelector("ul")
let input = document.querySelector("input");
let add = document.querySelector("add");

let arr = JSON.parse(localStorage.getItem("arr"));

display();

function display() {
    ul.innerHTML = "";
    arr.forEach((e) => {
        let li = document.createElement("li")
        let span1 = document.createElement("span");
        let span2 = document.createElement("span");
        let span3 = document.createElement("span");
        let span4 = document.createElement("span");
        span1.innerHTML = e;
        span2.innerHTML = `<i class="fa-solid fa-check"></i>`;
        span3.innerHTML = `<i class="fa-regular fa-pen-to-square"></i>`;
        span4.innerHTML = `<i class="fa-regular fa-trash-can"></i>`;

        li.append(span1, span2, span3, span4);
        ul.append(li);
    });
}

add.addEventListener("click", () => {
    if (input.value.trim() === "") return;

    arr.push(input.value);
    localStorage.setItem("arr", JSON.stringify(arr));
    display();
    input.value = "";
});

