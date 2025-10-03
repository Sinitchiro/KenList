const btnAdd = document.getElementById("btn-add");
const itemName = document.getElementById("item-name");
const itemQty = document.getElementById("item-qty");
const shoppingList = document.getElementById("shopping-list");

document.getElementById("list-empty").appendChild(document.createTextNode("No items yet. Add something!"));

window.addEventListener("load", checkEmpty);
btnAdd.addEventListener("click", addItem);

// Add item on Enter key press
itemName.addEventListener("keypress", function(e) {
  if (e.key === "Enter") {
    addItem();
  }
});

itemQty.addEventListener("keypress", function(e) {
  if (e.key === "Enter") {
    addItem();
  }
});

function addItem() {
  if(itemName.value.trim() !== "") {
    const li = document.createElement("li");
    li.classList.add("shopping-item");
    
    // Description
    const spanDesc = document.createElement("span");
    const descText = document.createTextNode(`${itemName.value} (x${itemQty.value})`);
    spanDesc.appendChild(descText);
    
    // Buttons
    const spanActions = document.createElement("span");
    const btnDone = document.createElement("button");
    btnDone.className = "btn btn-done";
    btnDone.appendChild(document.createTextNode("✓ Purchased"));
    btnDone.addEventListener("click", function() {
      spanDesc.classList.toggle("purchased");
      if (spanDesc.classList.contains("purchased")) {
        btnDone.innerHTML = "↺ Undo";
        btnDone.className = "btn btn-undo";
      } else {
        btnDone.innerHTML = "✓ Purchased";
        btnDone.className = "btn btn-done";
      }
    });
    
    const btnRemove = document.createElement("button");
    btnRemove.className = "btn btn-remove";
    btnRemove.appendChild(document.createTextNode("🗑 Remove"));
    btnRemove.addEventListener("click", function() {
      li.remove();
      checkEmpty();
    });
    
    spanActions.appendChild(btnDone);
    spanActions.appendChild(btnRemove);
    li.appendChild(spanDesc);
    li.appendChild(spanActions);
    
    // Clear placeholder "empty" item
    const emptyItem = document.getElementById("list-empty");
    if(emptyItem) {
      shoppingList.innerHTML = "";
    }
    
    shoppingList.appendChild(li);
    
    // Reset inputs
    itemName.value = "";
    itemQty.value = 1;
    itemName.focus();
  }
}

function checkEmpty() {
  const items = document.getElementsByClassName("shopping-item");
  if(items.length === 0) {
    shoppingList.innerHTML = "";
    const li = document.createElement("li");
    li.setAttribute("id", "list-empty");
    li.appendChild(document.createTextNode("No items yet Boi. Add something!"));
    shoppingList.appendChild(li);
  }
}