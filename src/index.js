import * as cartService from "./services/cart.js";
import * as wishlistService from "./services/wishlist.js";
import createItem from "./services/item.js";

const cart = [];
const wishlist = [];

console.log("Welcome to your Shopee Cart")

const item1 = await createItem("hotwheels ferrari", 20.99, 1);
const item2 = await createItem("hotwheels lambourghini", 39.99, 3);

const item3 = await createItem("hotwheels mercedes benz", 37.99, 0);
const item4 = await createItem("hotwheels mazda", 51.99, 0);

//adicionando itens para a lista de desejos
await wishlistService.addItemToWishlist(wishlist, item3);
await wishlistService.addItemToWishlist(wishlist, item4);

//adicionando os itens criados anteriormente ao carrinho
await cartService.addItem(cart, item1);
await cartService.addItem(cart, item2);

//removendo um da quantidade do segundo item criado do carrinho
await cartService.removeItem(cart, item2);
await cartService.removeItem(cart, item2);

//deletando o item1 com o nome do item do carrinho
await cartService.deleteItem(cart, item1.name);

//mostrando os itens no carrinho
await cartService.displayCart(cart);

await cartService.calculateTotal(cart);

//mostrando o que tem na lista de desejos
await wishlistService.displayWishList(wishlist);
//deletando o item3 da lista de desejos
await wishlistService.deleteItemFromWishlist(wishlist, item3.name);

await wishlistService.displayWishList(wishlist);
//adicionando um item da lista de desejos para o carrinho
await wishlistService.addItemFromWishlistToCart(cart, wishlist, item4.name, 2);

//mostrando o carrinho novamente e seu subtotal
await cartService.displayCart(cart);
await cartService.calculateTotal(cart);