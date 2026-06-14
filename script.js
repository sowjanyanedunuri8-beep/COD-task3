let addBtn = document.getElementById("addBtn");
let productList = document.getElementById("productList");

// Load saved products when page opens
window.onload = function () {
    productList.innerHTML = localStorage.getItem("inventoryData") || "";
};

// Add Product
addBtn.addEventListener("click", function () {

    let productName = document.getElementById("productName").value;
    let quantity = document.getElementById("quantity").value;

    if(productName === "" || quantity === ""){
        alert("Please fill all fields");
        return;
    }

    productList.innerHTML += `
        <div>
            <h3>${productName}</h3>
            <p>Quantity: ${quantity}</p>

            <button onclick="deleteProduct(this)">
                Delete
            </button>

            <hr>
        </div>
    `;

    localStorage.setItem("inventoryData", productList.innerHTML);

    document.getElementById("productName").value = "";
    document.getElementById("quantity").value = "";
});

// Delete Product
function deleteProduct(button){
    button.parentElement.remove();

    localStorage.setItem("inventoryData", productList.innerHTML);
}