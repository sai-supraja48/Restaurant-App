import Cookies from 'js-cookie'
import {withRouter} from 'react-router-dom'
import './index.css'

const Header = props => {
  const {cartCount, history, restaurantName} = props

  const onClickCart = () => {
    history.push('/cart')
  }

  const onClickHome = () => {
    history.push('/')
  }

  const onClickLogout = () => {
    Cookies.remove('jwt_token')
    history.replace('/login')
  }

  return (
    <nav className="header">
      <h1 className="logo" onClick={onClickHome} style={{cursor: 'pointer'}}>
        {restaurantName || 'UNI Resto Cafe'}
      </h1>

      <div className="cart-section">
        <p className="orders">My Orders</p>

        <button
          type="button"
          data-testid="cart"
          className="cart-btn"
          onClick={onClickCart}
        >
          🛒
          <span className="cart-count">{cartCount}</span>
        </button>

        <button type="button" className="logout-btn" onClick={onClickLogout}>
          Logout
        </button>
      </div>
    </nav>
  )
}

export default withRouter(Header)
