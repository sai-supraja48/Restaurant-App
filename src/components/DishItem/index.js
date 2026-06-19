import {useState, useContext} from 'react'
import CartContext from '../../context/CartContext'
import './index.css'

const DishItem = props => {
  const {details} = props

  const {
    dish_id: dishId,
    dish_name: dishName,
    dish_price: dishPrice,
    dish_currency: dishCurrency,
    dish_description: dishDescription,
    dish_calories: dishCalories,
    dish_image: dishImage,
    dish_Availability: dishAvailability,
    addonCat,
  } = details

  const {addCartItem} = useContext(CartContext)

  const [count, setCount] = useState(0)

  const onAdd = () => {
    setCount(prev => prev + 1)
  }

  const onRemove = () => {
    if (count > 0) {
      setCount(prev => prev - 1)
    }
  }

  const onClickAddToCart = () => {
    addCartItem({
      dish_id: dishId,
      dish_name: dishName,
      dish_price: dishPrice,
      dish_image: dishImage,
    })
  }

  return (
    <li className="dish-card">
      <div className="left-section">
        <h1 className="dish-name">{dishName}</h1>

        <p className="price">
          {dishCurrency} {dishPrice}
        </p>

        <p className="description">{dishDescription}</p>

        <p className="calories">{dishCalories} calories</p>

        {!dishAvailability && <p className="not">Not available</p>}

        <div className="counter">
          <button type="button" onClick={onRemove}>
            -
          </button>

          <p>{count}</p>

          <button type="button" onClick={onAdd}>
            +
          </button>
        </div>

        {dishAvailability && count > 0 && (
          <button
            type="button"
            className="add-cart-btn"
            onClick={onClickAddToCart}
          >
            ADD TO CART
          </button>
        )}

        {addonCat.length > 0 && (
          <p className="custom">Customizations available</p>
        )}
      </div>

      <div className="right-section">
        <img src={dishImage} alt={dishName} className="dish-image" />
      </div>
    </li>
  )
}

export default DishItem
