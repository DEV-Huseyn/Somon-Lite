const listProduct = document.querySelector(".grid");
const searchInput = document.querySelector('.search-input');
const categories = document.querySelectorAll('.categories-list > li');
const select = document.querySelector('select');

console.log(categories);





// console.log(layout);
let products = [];
let selectedCategory = "Все";
let selectedCity = "Все города";


async function getProducts() {
    try {
        const response = await fetch("./tovar.json")
        products = await response.json()
        renderProducts()
    } catch (error) {
        console.error("error");
        
    }
}



function renderProducts() {
    const query = searchInput.value.trim().toLowerCase(); 
        listProduct.innerHTML = "";
        
        products
        .filter((e)=> selectedCity === "Все города" || e.city === selectedCity)
        .filter((e)=> selectedCategory === "Все" || e.Category === selectedCategory)
        .filter((e)=> e.nameItem.toLocaleLowerCase().includes(query))
        .forEach((e)=>{
            const article = document.createElement('article');
            const img = document.createElement('div');
            const bodyDiv = document.createElement('div');
            const title = document.createElement('div');
            const meta = document.createElement('div');
            const price = document.createElement('span');
            const city = document.createElement('span');

            article.classList.add('card')
            img.classList.add('media')
            bodyDiv.classList.add('body')
            title.classList.add('title')
            meta.classList.add('meta')
            price.classList.add('price')

            // "background-image:url('https://via.placeholder.com/400x300?text=Item+1')"

            if (e.img) {
                img.style.backgroundImage = `url('${e.img}')`;
            } else {
                img.style.backgroundImage = "url('https://via.placeholder.com/400x300?text=Item+1')";
            }

            title.innerHTML = e.nameItem
            price.innerHTML = `${e.price} сомони`
            city.innerHTML = e.city

            listProduct.append(article);
            article.append(img, bodyDiv);
            bodyDiv.append(title, meta);
            meta.append(price, city);
        })

        // console.log(renderProducts);        
}

categories.forEach((li) => {
    li.addEventListener('click', (e) => {
        e.preventDefault();
        
        selectedCategory = li.textContent.trim(); 
        
        renderProducts();
    });
});


select.onchange = () => {
    selectedCity = select.value;
    renderProducts();
};

searchInput.addEventListener('input', () => {
    renderProducts();
});

getProducts();