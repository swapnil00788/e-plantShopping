import React from "react";

import { useSelector, useDispatch } from "react-redux";

import {
  removeItem,
  updateQuantity,
} from "./CartSlice";

function CartItem({ onContinueShopping }) {

  const cartItems = useSelector(
    (state) => state.cart.items
  );

  const dispatch = useDispatch();

  // Total amount

  const calculateTotalAmount = () => {

    let totalAmount = 0;

    cartItems.forEach((item) => {

      const itemCost = parseFloat(
        item.cost.substring(1)
      );

      totalAmount += item.quantity * itemCost;

    });

    return totalAmount.toFixed(2);
  };

  // Item subtotal

  const calculateTotalCost = (item) => {

    const itemCost = parseFloat(
      item.cost.substring(1)
    );

    return (item.quantity * itemCost).toFixed(2);
  };

  // Continue shopping

  const handleContinueShopping = (e) => {
    onContinueShopping(e);
  };

  // Checkout

  const handleCheckoutShopping = () => {
    alert(
      "Functionality to be added for future reference"
    );
  };

  // Increment quantity

  const handleIncrement = (item) => {

    dispatch(
      updateQuantity({
        name: item.name,
        quantity: item.quantity + 1,
      })
    );
  };

  // Decrement quantity

  const handleDecrement = (item) => {

    if (item.quantity > 1) {

      dispatch(
        updateQuantity({
          name: item.name,
          quantity: item.quantity - 1,
        })
      );

    } else {

      dispatch(removeItem(item.name));

    }
  };

  // Remove item

  const handleRemove = (item) => {
    dispatch(removeItem(item.name));
  };

  return (

    <div className="cart-container">

      <h2>Your Cart</h2>

      {cartItems.length === 0 ? (

        <h3>Cart is Empty</h3>

      ) : (

        <div>

          {cartItems.map((item, index) => (

            <div
              className="cart-item"
              key={index}
            >

              <img
                className="cart-item-image"
                src={item.image}
                alt={item.name}
              />

              <div className="cart-item-details">

                <h3>{item.name}</h3>

                <p>Price: {item.cost}</p>

                <p>
                  Quantity: {item.quantity}
                </p>

                <p>
                  Subtotal: $
                  {calculateTotalCost(item)}
                </p>

                <div className="cart-buttons">

                  <button
                    onClick={() =>
                      handleIncrement(item)
                    }
                  >
                    +
                  </button>

                  <button
                    onClick={() =>
                      handleDecrement(item)
                    }
                  >
                    -
                  </button>

                  <button
                    onClick={() =>
                      handleRemove(item)
                    }
                  >
                    Remove
                  </button>

                </div>

              </div>

            </div>

          ))}

          <h2>
            Total Amount: $
            {calculateTotalAmount()}
          </h2>

          <button
            onClick={handleContinueShopping}
          >
            Continue Shopping
          </button>

          <button
            onClick={handleCheckoutShopping}
          >
            Checkout
          </button>

        </div>

      )}

    </div>
  );
}

export default CartItem;

