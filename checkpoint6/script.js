// Total Price Update
function updateTotal() {
    let total = 0;
    let cardBodies = document.querySelectorAll(".card-body");

    cardBodies.forEach(card => {
        let price = Number(card.querySelector(".unit-price").innerText.replace("$", ""));
        let qty = Number(card.querySelector(".quantity").innerText);
        total += price * qty;
    });

    document.querySelector(".total").innerText = total + " $";
}


// Plus Button
let plusBtns = document.querySelectorAll(".fa-plus-circle");

plusBtns.forEach(btn => {
    btn.addEventListener("click", function () {
        let qty = this.parentElement.querySelector(".quantity");
        qty.innerText = Number(qty.innerText) + 1;
        updateTotal();
    });
});


// Minus Button
let minusBtns = document.querySelectorAll(".fa-minus-circle");

minusBtns.forEach(btn => {
    btn.addEventListener("click", function () {
        let qty = this.parentElement.querySelector(".quantity");
        if (Number(qty.innerText) > 0) {
            qty.innerText = Number(qty.innerText) - 1;
            updateTotal();
        }
    });
});


// Delete Button
let deleteBtns = document.querySelectorAll(".fa-trash-alt");

deleteBtns.forEach(btn => {
    btn.addEventListener("click", function () {
        this.closest(".card-body").remove();
        updateTotal();
    });
});


// Like Button
let hearts = document.querySelectorAll(".fa-heart");

hearts.forEach(heart => {
    heart.addEventListener("click", function () {
        this.classList.toggle("liked"); 
    });
});