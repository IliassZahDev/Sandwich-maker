// Generate the inventory

const inventoryContainer = document.querySelector(".ingredients-list")

ingredients.data.forEach(ingredient => {
  inventoryContainer.innerHTML += `
    <p class="ingr-name">${ingredient.name}</p>
    <div class="price">${formatPrice(ingredient.priceCent)}<span class="unit">dh</span></div>
    <div class="ingr-container">${ingredient.componentHTML}</div>
  `
});

// Getting sandwich container
const tableSandwichIngridientsContainer = document.querySelector(".table .ingrediants-container")

// Can be unused !!
const resultSandwichIngridientContainer = document.querySelector(".result .ingrediants-container")

// Defining function to hundle result sandwich

function getTotalPriceCent() {
  const tableIngredientContainers = [...tableSandwichIngridientsContainer.children];
  let totalePriceCent = 600;
  tableIngredientContainers.forEach(ingredientContainer => {
    totalePriceCent += ingredients.getIngredientByName(ingredientContainer.dataset.name).priceCent
  })
  return totalePriceCent
}
function renderResultSection() {
  resultSandwichIngridientContainer.innerHTML = tableSandwichIngridientsContainer.innerHTML

  const totalPriceContainer = document.querySelector(".total-price .price")
  totalPriceContainer.innerHTML = `${formatPrice(getTotalPriceCent())}<span class="unit">dh</span>`

  // Make result ingredients undraggable
  const resultIngredientContainers = resultSandwichIngridientContainer.querySelectorAll(".ingr-article")
  resultIngredientContainers.forEach(ingredient => ingredient.draggable = false)
}

// Render Sandwitch result section
renderResultSection()

// Main logic
const inventoryIngredientcontainers = document.querySelectorAll("aside .ingr-article");
let draggedIngredient = null

function handleEndOfDragging() {
    draggedIngredient.classList.remove("dragged")
    renderResultSection()
}

inventoryIngredientcontainers.forEach(ingredientcontainer => {
  ingredientcontainer.addEventListener("dragstart", () => {
    const newIngredientParent = document.createElement("div")
    newIngredientParent.innerHTML = ingredients.getIngredientByName(ingredientcontainer.dataset.name).componentHTML
    
    const newIngredient = newIngredientParent.children[0]
    newIngredient.classList.add("dragged")
    newIngredient.addEventListener("dragstart", () => {
      newIngredient.classList.add("dragged")
      draggedIngredient = newIngredient
    })
    newIngredient.addEventListener("dragend", () => {
      handleEndOfDragging()
    })
    draggedIngredient = newIngredient

    // TODO: to update
    tableSandwichIngridientsContainer.append(newIngredient)
  })
})

inventoryIngredientcontainers.forEach(ingredientcontainer => {
  ingredientcontainer.addEventListener("dragend", () => {
    handleEndOfDragging()
  })
})