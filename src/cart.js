// cart.js

// Adicionar item ao carrinho
async function addItem(userCart, item) {
    userCart.push(item);
}

// Deletar item do carrinho
async function deleteItem(userCart, name) {
    const index = userCart.findIndex(item => item.name === name);
    if (index !== -1) {
        userCart.splice(index, 1);
    }
}

// Remover item do carrinho (diminuir quantidade ou remover se for 1? 
// O código original usava pop/splice simples, vou manter simples remover por índice ou nome)
async function removeItem(userCart, item) {
    // Encontra o índice do item no carrinho
    const index = userCart.findIndex(i => i.name === item.name);
    if (index !== -1) {
        userCart.splice(index, 1);
    }
}

// Calcular o total (soma dos preços)
async function calculateTotal(userCart) {
    return userCart.reduce((total, item) => total + item.price, 0);
}

// Calcular o total de descontos
async function calculateDiscount(userCart) {
    return userCart.reduce((total, item) => total + item.discount, 0);
}

// Calcular o total de frete
async function calculateShipping(userCart) {
    return userCart.reduce((total, item) => total + item.shipping, 0);
}

// Calcular o total de seguro
async function calculateInsurance(userCart) {
    return userCart.reduce((total, item) => total + item.insurance, 0);
}

// Calcular o valor final (Total - Desconto + Frete + Seguro)
async function calculateFinalPrice(userCart) {
    const total = await calculateTotal(userCart);
    const discount = await calculateDiscount(userCart);
    const shipping = await calculateShipping(userCart);
    const insurance = await calculateInsurance(userCart);

    return total - discount + shipping + insurance;
}

async function displayCart(userCart) {
    console.log("\nShopee Cart List:");
    userCart.forEach((item, index) => {
        console.log(`${index + 1}. ${item.name} - R$ ${item.price} | Desc: R$ ${item.discount} | Frete: R$ ${item.shipping} | Seguro: R$ ${item.insurance}`);
    });
}

export {
    addItem,
    deleteItem,
    removeItem,
    calculateTotal,
    calculateDiscount,
    calculateShipping,
    calculateInsurance,
    calculateFinalPrice,
    displayCart
};
