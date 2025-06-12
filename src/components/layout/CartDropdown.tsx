import React from "react";
import { Link } from "react-router-dom";

const CartDropdown = () => {
  return (
    <div className="header-mini-cart">
      <ul className="woocommerce-mini-cart cart_list product_list_widget list-wrap">
        <li className="woocommerce-mini-cart-item d-flex align-items-center">
          <Link to="#" className="remove remove_from_cart_button">
            ×
          </Link>
          <div className="mini-cart-img">
            <img src="img/products/cart_p01.jpg" alt="Product" />
          </div>
          <div className="mini-cart-content">
            <h4 className="product-title">
              <Link to="/shop-details">Antiaging and Longevity</Link>
            </h4>
            <div className="mini-cart-price">
              1 × <span className="woocommerce-Price-amount amount">$49</span>
            </div>
          </div>
        </li>
        <li className="woocommerce-mini-cart-item d-flex align-items-center">
          <Link to="#" className="remove remove_from_cart_button">
            ×
          </Link>
          <div className="mini-cart-img">
            <img src="img/products/cart_p02.jpg" alt="Product" />
          </div>
          <div className="mini-cart-content">
            <h4 className="product-title">
              <Link to="/shop-details">Branched Chain Amino Acids</Link>
            </h4>
            <div className="mini-cart-price">
              2 × <span className="woocommerce-Price-amount amount">$69</span>
            </div>
          </div>
        </li>
      </ul>
      <p className="woocommerce-mini-cart__total">
        <strong>Subtotal:</strong>
        <span className="woocommerce-Price-amount">$149</span>
      </p>
      <p className="checkout-link">
        <Link to="/cart" className="button wc-forward">
          View cart
        </Link>
        <Link to="/checkout" className="button checkout wc-forward">
          Checkout
        </Link>
      </p>
    </div>
  );
};

export default CartDropdown;
