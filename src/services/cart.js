//Adicionar item no carrinho
async function addItem(userCart, item){
    userCart.push(item);
}
//Excluir item do carrinho
async function deleteItem(userCart, name){
    const index = userCart.findIndex((item) => item.name === name);

    if(index !== -1){
        userCart.splice(index, 1);
    }
}
//Remover uma quantidade do carrinho
async function removeItem(userCart, item){
    const index = userCart.findIndex(i => i.name === item.name);

    if(index === -1){
        console.log("❌ Item Not Found");
        return;
    }

    if(userCart[index].quantity > 1){
        userCart[index].quantity -= 1;
    } else {
        userCart.splice(index, 1);
    }
}
//Calcular o total
async function calculateTotal(userCart){
    console.log("\n💸 Your Shopee Cart TOTAL is:")
    console.log(userCart.reduce((total, item) => total + (item.price * item.quantity), 0));
}
//Mostrar o que há no carrinho
async function displayCart(userCart){
    console.log("\n🛒 Your Shopee Cart list:");

    userCart.forEach((element, index) => {
        console.log(`${index + 1}. ${element.name} - R$${element.price} | Quantidade: ${element.quantity} | Subtotal: R$${element.price * element.quantity}`);
    });
}

export { addItem, deleteItem, removeItem, calculateTotal, displayCart };