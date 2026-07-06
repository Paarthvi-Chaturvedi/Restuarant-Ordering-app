const menuArray = [
    {
        name: "Pizza",
        ingredients: ["pepperoni", "mushrom", "mozarella"],
        id: 0,
        price: 14,
        emoji: "🍕"
    },
    {
        name: "Hamburger",
        ingredients: ["beef", "cheese", "lettuce"],
        price: 12,
        emoji: "🍔",
        id: 1
    },
        {
        name: "Beer",
        ingredients: ["grain, hops, yeast, water"],
        price: 12,
        emoji: "🍺",
        id: 2
    }
]

let orderArray = []
const menuItems = document.getElementById("menu-items")
const orderPlacement = document.getElementById("order-placement")
const payBtn = document.getElementById("pay-btn")
const modal = document.getElementById("modal")
const detailsForm = document.getElementById("details-form")

detailsForm.addEventListener("submit", function(e){
    e.preventDefault();
    const formData = new FormData(detailsForm)
    const fullName = formData.get('fullName') 
    modal.style.display = 'none'
    console.log(fullName)
    orderPlacement.innerHTML = `<p id="order-complete-para">Thanks, ${fullName}. Your Order is one the way</p>`
})

function render(){
    menuItem = ''
    menuArray.forEach(function(item){
        menuItem += `
        <section>
        <span>${item.emoji}</span>
        <div>
            <h3>${item.name}</h3>
            <p>${item.ingredients}</p>
            <h3>$${item.price}<h3>
        </div>
        <button id="button-${item.id}">+</button>
        </section>
        <div class="line"></div>
        `
    })
    return menuItem
    
}
function renderMenu(){
    menuItems.innerHTML = render()
    addButtonListeners()
}

function addButtonListeners(){
    menuArray.forEach(function(item){
        const btn = document.getElementById(`button-${item.id}`)
        btn.addEventListener("click", function(){
           orderArray.push(item)
           renderOrder()
        })
    })
}

function renderOrder(){
    let orderHtml = `<h3>Your Order</h3>`
    orderArray.forEach(function(item, index){
        orderHtml += `
        <div id="order">
            <h3>${item.name}</h3>
            <h3>$${item.price}</h3>
        </div>
        
        `
    })
    const total = orderArray.reduce(function(sum, item){
        return sum + item.price
    }, 0)

    orderHtml += `<div class="line"></div><h3>Total: $${total}</h3>`
    orderHtml += `<button id="complete-order">Complete Order</button>`

    orderPlacement.innerHTML = orderHtml
    const completeOrderBtn = document.getElementById("complete-order")
    completeOrderBtn.addEventListener("click", function(){
        modal.style.display = 'flex'
    })
}



renderMenu()