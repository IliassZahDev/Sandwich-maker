// const sandwich = {
//   ingredients: ["charcuterie", "cheddar", "laitue", "tomate"],

//   getPriceCent() {
//     let totalePriceCent = 600;
//     this.ingredients.forEach(ingredientName => {
//       totalePriceCent += ingredients.getIngredientByName(ingredientName).priceCent
//     })
//     return totalePriceCent
//   },
//   render() {
//     const container = document.querySelector(".result .ingrediants-container")
    
//     this.ingredients.forEach(ingredientName => {
//         container.innerHTML += ingredients.getIngredientByName(ingredientName).componentHTML 
//     })

//     const totalPriceContainer = document.querySelector(".total-price .price")
//     totalPriceContainer.innerHTML = `${formatPrice(this.getPriceCent())}<span class="unit">dh</span>`

//     // Make result ingredients undraggable
//     const resultIngredients = container.querySelectorAll(".ingr-article")
//     resultIngredients.forEach(ingredient => ingredient.draggable = false)

//   }
// }