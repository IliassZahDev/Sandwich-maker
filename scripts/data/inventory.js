const ingredients = {
  data: [{
    name: "tomate",
    priceCent: 90,
    componentHTML: `<div class="ingr-article tomate" data-name="tomate" draggable="true">tomate</div>`
  },{
    name: "cheddar",
    priceCent: 75,
    componentHTML: `<div class="ingr-article cheddar" data-name="cheddar" draggable="true">cheddar</div>`
  },{
    name: "oignon-rouge",
    priceCent: 195,
    componentHTML: `<div class="ingr-article " data-name="oignon-rouge" draggable="true">oignon rouge</div>`
  },{
    name: "charcuterie",
    priceCent: 235,
    componentHTML: `<div class="ingr-article charcuterie" data-name="charcuterie" draggable="true">charcuterie</div>`
  },{
    name: "laitue",
    priceCent: 50,
    componentHTML: `<div class="ingr-article laitue" data-name="laitue" draggable="true">laitue</div>`
  },{
    name: "poulet",
    priceCent: 450,
    componentHTML: `<div class="ingr-article poulet" data-name="poulet" draggable="true">poulet</div>`
  } ],

  getIngredientByName(name) {
    let correspondingIngredient = null
    this.data.forEach(ingredient => {
      if (ingredient.name == name) correspondingIngredient = ingredient
    })
    return correspondingIngredient
  }
}