const CartModule = (function () {
  let items = [];

  return {
    addItem: function (item) {
      let existingItem = items.find((cartItem) => cartItem.id === item.id);
      if (existingItem) {
        existingItem.quantity += item.quantity;
      } else {
        items.push(item);
      }
    },

    removeItem: function (id) {
      items = items.filter((cartItem) => cartItem.id !== id);
    },

    updateQty: function (id, qty) {
      let existingItem = items.find((cartItem) => cartItem.id === id);
      if (existingItem) {
        existingItem.quantity = qty;
      }
    },

    getItems: function () {
      return [...items];
    },

    getTotal: function () {
      let total = 0;
      items.forEach(function (cartItem) {
        total += cartItem.price * cartItem.quantity;
      });
      return total;
    },

    clear: function () {
      items = [];
    },
  };
})();

// testing:
CartModule.addItem({ id: 101, name: "Kitkat", price: 50, quantity: 2 });
console.log(CartModule.getItems());
console.log("Current total amount:", CartModule.getTotal());

CartModule.addItem({ id: 101, name: "Kitkat", price: 50, quantity: 1 });
console.log("\n", CartModule.getItems());
console.log("Current total amount:", CartModule.getTotal());

CartModule.addItem({ id: 102, name: "Toblerone", price: 150, quantity: 1 });
console.log("\n", CartModule.getItems());
console.log("Current total amount:", CartModule.getTotal());

CartModule.updateQty(102, 2);
console.log("\n", CartModule.getItems());
console.log("Current total amount:", CartModule.getTotal());

CartModule.removeItem(101);
console.log("\n", CartModule.getItems());
console.log("Current total amount:", CartModule.getTotal());

CartModule.clear();
console.log("\n", CartModule.getItems());
console.log("Current total amount:", CartModule.getTotal());

// items cannot be accessed or mutated from outside:
console.log(CartModule.items); // undefined - because it doesn't exist on public object

CartModule.items = { id: 101, name: "DiaryMilk", price: 120, quantity: 1 };
console.log(CartModule.getItems()); // above item not added. Internal private array remains safe and untouched.
