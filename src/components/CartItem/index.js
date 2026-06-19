import {useContext} from 'react'
import CartContext from '../../context/CartContext'
import './index.css'

const CartItem = props => {
  const {itemDetails} = props

  const {
    dish_id: dishId,
    dish_name: dishName,
    dish_price: dishPrice,
    dish_image: dishImage,
    quantity = 1,
  } = itemDetails

  const {
    incrementCartItemQuantity,
    decrementCartItemQuantity,
    removeCartItem,
  } = useContext(CartContext)

  const onIncrement = () => {
    incrementCartItemQuantity(dishId)
  }

  const onDecrement = () => {
    decrementCartItemQuantity(dishId)
  }

  const onRemove = () => {
    removeCartItem(dishId)
  }

  return (
    <li className="cart-item">
      <img src={dishImage} alt={dishName} className="cart-item-image" />

      <div className="cart-item-details">
        <h1>{dishName}</h1>

        <div className="quantity-controller">
          <button type="button" onClick={onDecrement}>
            -
          </button>

          <p>{quantity}</p>

          <button type="button" onClick={onIncrement}>
            +
          </button>
        </div>

        <p>SAR {(dishPrice || 0) * quantity}</p>

        <button type="button" className="remove-btn" onClick={onRemove}>
          Remove
        </button>
      </div>
    </li>
  )
}

export default CartItem
