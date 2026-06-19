import {useContext} from 'react'
import CartContext from '../../context/CartContext'
import Header from '../Header'
import CartItem from '../CartItem'
import './index.css'

const Cart = () => {
  const {cartList, removeAllCartItems} = useContext(CartContext)

  const onClickRemoveAll = () => {
    removeAllCartItems()
  }

  const cartCount = cartList.length

  if (cartList.length === 0) {
    return (
      <div className="cart-container">
        <Header cartCount={0} />

        <div className="empty-cart-view">
          <img
            src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-empty-cart-img.png"
            alt="empty cart"
            className="empty-cart-image"
          />

          <h1 className="empty-cart-heading">Your Cart Is Empty</h1>
        </div>
      </div>
    )
  }

  return (
    <div className="cart-container">
      <Header cartCount={cartCount} />

      <div className="cart-content">
        <button
          type="button"
          className="remove-all-btn"
          onClick={onClickRemoveAll}
        >
          Remove All
        </button>

        <ul className="cart-list">
          {cartList.map(eachItem => (
            <CartItem key={eachItem.dish_id} itemDetails={eachItem} />
          ))}
        </ul>
      </div>
    </div>
  )
}

export default Cart
