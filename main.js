import { products } from "./products.js";

const searchInput = document.getElementById("search")
const categorySelect = document.getElementById("select");
const fromInput = document.getElementById("from");
const toInput = document.getElementById("to");
const resultContainer = document.querySelector(".result-container")
const searchBtn = document.getElementById("searchBtn")
displayResult(products)



searchInput.addEventListener("input", searchProduct);
categorySelect.addEventListener("change", selectCategory);
searchBtn.addEventListener("click", searchBtnClick)

function searchProduct() {
    const filteredProducts = products.filter((product) =>
        product.name.toLowerCase().startsWith(searchInput.value.toLowerCase())
    );
    displayResult(filteredProducts)

}
function selectCategory() {
    const filteredProducts = products.filter((product) => product.category === categorySelect.value)
    displayResult(filteredProducts)
    if (!categorySelect.value) {
        displayResult(products)
    }
}

function searchBtnClick() {
    let fromValue = fromInput.value || 0 ;
    let toValue = toInput.value || Infinity

    const filteredProducts = products.filter((product) => {
        return product.calories > fromValue && product.calories < toValue
    }) ; 
    displayResult(filteredProducts)

}


function displayResult(products) {
    resultContainer.innerHTML = products
        .map((product) => {
            return `
         <div class="item" style="--color: ${product.color}">
             <h3>${product.name} </h3>
             <p>Category:${product.category}</p>
             <p>Calories: ${product.calories} kcal</p>
             <p>Vitamins: ${product.vitamins.join(" ,")}</p>
              <p>color: ${product.color}</p>
        </div>
      ` ;
        })
        .join("");
}

