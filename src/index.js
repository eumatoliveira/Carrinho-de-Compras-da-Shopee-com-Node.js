import * as cartService from "./cart.js";
import { items } from "./items.js";

const cart = [];

// Elementos do DOM
const cartItemsList = document.getElementById("cart-items");
const cartTotalSpan = document.getElementById("cart-total");
const cartDiscountSpan = document.getElementById("cart-discount");
const cartShippingSpan = document.getElementById("cart-shipping");
const cartInsuranceSpan = document.getElementById("cart-insurance");
const cartFinalPriceSpan = document.getElementById("cart-final-price");

const btnAdd = document.getElementById("cart-add-button");
const btnDelete = document.getElementById("cart-delete-button");
const btnDisplay = document.getElementById("cart-display-button");

// Função para atualizar a tela
async function updateView() {
    // Limpar lista
    cartItemsList.innerHTML = "";

    // Renderizar itens
    cart.forEach((item, index) => {
        const li = document.createElement("li");
        li.textContent = `${item.name} - R$ ${item.price}`;
        cartItemsList.appendChild(li);
    });

    // Calcular totais
    const total = await cartService.calculateTotal(cart);
    const discount = await cartService.calculateDiscount(cart);
    const shipping = await cartService.calculateShipping(cart);
    const insurance = await cartService.calculateInsurance(cart);
    const finalPrice = await cartService.calculateFinalPrice(cart);

    // Atualizar valores na tela
    cartTotalSpan.textContent = total.toFixed(2);
    cartDiscountSpan.textContent = discount.toFixed(2);
    cartShippingSpan.textContent = shipping.toFixed(2);
    cartInsuranceSpan.textContent = insurance.toFixed(2);
    cartFinalPriceSpan.textContent = finalPrice.toFixed(2);
}

// Event Listeners
btnAdd.addEventListener("click", async () => {
    // Adiciona um item aleatório da lista de produtos disponíveis
    const randomItem = items[Math.floor(Math.random() * items.length)];

    // Clona o item para evitar referência compartilhada se mudarmos algo
    const itemToAdd = { ...randomItem };

    await cartService.addItem(cart, itemToAdd);
    await updateView();
});

btnDelete.addEventListener("click", async () => {
    if (cart.length > 0) {
        // Remove o último item adicionado (simples)
        // Poderíamos implementar remoção por nome também
        const itemToRemove = cart[cart.length - 1];
        await cartService.removeItem(cart, itemToRemove);
        await updateView();
    }
});

btnDisplay.addEventListener("click", () => {
    cartService.displayCart(cart);
});

// Inicializa a view
updateView();
