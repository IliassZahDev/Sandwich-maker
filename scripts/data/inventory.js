const ingredients = {
  data: [{
    name: "tomate",
    priceCent: 90,
    componentHTML: 
      `<div class="ingr-container">
        <div class="ingr-article oignon-rouge" draggable="true">tomate</div>
      </div>`
  },{
    name: "cheddar",
    priceCent: 75,
    componentHTML: 
      `<div class="ingr-container">
        <div class="ingr-article oignon-rouge" draggable="true">cheddar</div>
      </div>`
  },{
    name: "oignon rouge",
    priceCent: 195,
    componentHTML: 
      `<div class="ingr-container">
        <div class="ingr-article oignon-rouge" draggable="true">oignon rouge</div>
      </div>`
  },{
    name: "charcuterie",
    priceCent: 235,
    componentHTML: 
      `<div class="ingr-container">
        <div class="ingr-article oignon-rouge" draggable="true">charcuterie</div>
      </div>`
  },{
    name: "laitue",
    priceCent: 50,
    componentHTML: `<div class="ingr-container">
      <div class="ingr-article laitue" draggable="true">laitue</div>
    </div>`
  },{
    name: "poulet",
    priceCent: 450,
    componentHTML: `<div class="ingr-container">
      <div class="ingr-article poulet" draggable="true">poulet</div>
    </div>`
  } ],

  getIngredientByName(name) {
    let correspondingIngredient = null
    this.data.forEach(ingredient => {
      if (ingredient.name == name) correspondingIngredient = ingredient
    })
    return correspondingIngredient
  }
}