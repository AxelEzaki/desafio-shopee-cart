//Adicionar a Lista de Desejo
async function addItemToWishlist(userWish, itemToAdd){
    userWish.push(itemToAdd);
}

//Remover da Lista de Desejo
async function deleteItemFromWishlist(userWish, name){
    const index = userWish.findIndex((item) => item.name === name);

    if(index !== -1){
        userWish.splice(index, 1);
    }
}

//Adicionar item da Lista ao Carrinho
async function addItemFromWishlistToCart(userCart, userWish, name, quantity){
    const indexWishlist = userWish.findIndex((item) => item.name === name);

    if(indexWishlist === -1){
        console.log("❌ Item Not Found From Your Wishlist");
        return;
    }

    const itemToAdd = userWish[indexWishlist];

    itemToAdd.quantity = quantity;

    userCart.push(itemToAdd);

    console.log(`🎉 Item ${itemToAdd.name} Added Successfully to Your Cart`);
}

//Mostrar os Itens da Lista de Desejos
async function displayWishList(userWish){
    console.log("\n⭐ Your Shopee WishList:");

    userWish.forEach((element, index) => {
        console.log(`${index + 1}. ${element.name} - R$${element.price}`);
    });
}

export { addItemFromWishlistToCart, addItemToWishlist, deleteItemFromWishlist, displayWishList };