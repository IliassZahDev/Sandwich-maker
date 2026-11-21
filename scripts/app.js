const inventory = document.querySelector(".ingredients-list")

ingredients.data.forEach(ingredient => {
  inventory.innerHTML += `
    <p class="ingr-name">${ingredient.name}</p>
    <div class="price">${formatPrice(ingredient.priceCent)}<span class="unit">dh</span></div>
    ${ingredient.componentHTML}
  `
});