const products = [
    {
        id:1,
        img:"https://img.freepik.com/premium-psd/orange-fruit-isolated-on-white-background-high-resolution_885258-1453.jpg",
        title:"Апельсинка",
        description:"Яблочко с яблочным вкусом не такое вкусное как эти апельсинки",
        prise:"500 рублей",
    },
    {
        id:2,
        img:"https://img.freepik.com/free-psd/close-up-delicious-apple_23-2151868318.jpg?semt=ais_hybrid&w=740&q=80",
        title:"Яблочки",
        description:"Яблочко с яблочным вкусом не такое вкусное как эти апельсинки",
        prise:"500 рублей",
    },
    {
        id:3,
        img:"https://upload.wikimedia.org/wikipedia/commons/thumb/f/f2/Citrus_reticulata.jpg/1200px-Citrus_reticulata.jpg",
        title:"Мандарики",
        description:"Яблочко с яблочным вкусом не такое вкусное как эти апельсинки",
        prise:"500 рублей",
    },
    {
        id:4,
        img:"https://avatars.mds.yandex.net/i?id=4bbffcca29f809c2e04e3203e7222077_l-8340522-images-thumbs&n=13",
        title:"Клубнички",
        description:"Яблочко с яблочным вкусом не такое вкусное как эти апельсинки",
        prise:"500 рублей",
    },
    {
        id:5,
        img:"https://avatars.mds.yandex.net/i?id=ba9c762e282c0a3c20a74c861f76106d_sr-11404303-images-thumbs&n=13",
        title:"Вишенки",
        description:"Яблочко с яблочным вкусом не такое вкусное как эти апельсинки",
        prise:"500 рублей",
    },
    {
        id:6,
        img:"https://img.freepik.com/free-photo/view-delicious-green-grapes_23-2151566014.jpg?semt=ais_hybrid&w=740",
        title:"Виноградинки",
        description:"Яблочко с яблочным вкусом не такое вкусное как эти апельсинки",
        prise:"500 рублей",
    }
]


//добовление контейнера в body
let body = document.querySelector("body")
let coteiner = document.createElement("div")
coteiner.classList.add("Conteiner")
body.appendChild(coteiner)


//добавление карточек товара в
products.forEach(el => {
    let di = document.createElement("div")
    di.classList.add("carts")
    di.innerHTML = `
        <img src="${el.img}" alt="">
        <h2 class = "title">${el.title}</h2>
        <span class ="description">${el.description}</span>
        <span class = "prise">${el.prise}</span>s
        <button onclick="bying(${el.id})"class = "button">Купить</button>
    `
    coteiner.appendChild(di)
});

// добавление карзины

let car = document.createElement("div")
car.classList.add("car")
body.appendChild(car)
let h = document.createElement("h1")
h.textContent =  "Общая стоимость карзины:"
h.classList.add("tsis")

body.appendChild(h)
let summPrise = 0;
function bying(nomberId){
    let di = document.createElement("div")
    di.classList.add("carts")
    di.innerHTML = `
        <img src="${products[nomberId-1].img}" alt="">
        <h2 class = "title2">${products[nomberId-1].title}</h2>
        <span class = "prise2">${products[nomberId-1].prise}</span>s
        <button onclick="removecar(${el.id})"class = "button2">Удалить</button>
    `
    let numberstr = (products[nomberId-1].prise).split(" ")
    summPrise +=  +numberstr[0]
    h.textContent =  `Общая стоимость карзины:${summPrise}`

    di.style.maxWidth = "150px"
    car.appendChild(di)
}

//Удалить из карзины
function removecar() {
    
}



