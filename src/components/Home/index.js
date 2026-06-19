import {useEffect, useState, useContext} from 'react'
import CartContext from '../../context/CartContext'
import DishItem from '../DishItem'
import Header from '../Header'
import TabItem from '../TabItem'
import '../../App.css'

const Home = () => {
  const [menuList, setMenuList] = useState([])
  const [restaurantName, setRestaurantName] = useState('')
  const [activeTab, setActiveTab] = useState('')

  const {cartList} = useContext(CartContext)

  const getData = async () => {
    const response = await fetch(
      'https://apis2.ccbp.in/restaurant-app/restaurant-menu-list-details',
    )

    const data = await response.json()

    setRestaurantName(data[0].restaurant_name)
    setMenuList(data[0].table_menu_list)
    setActiveTab(data[0].table_menu_list[0].menu_category)
  }

  useEffect(() => {
    getData()
  }, [])

  const activeCategory = menuList.find(each => each.menu_category === activeTab)

  return (
    <div className="home-container">
      <Header cartCount={cartList.length} restaurantName={restaurantName} />

      <ul className="tabs-container">
        {menuList.map(each => (
          <TabItem
            key={each.menu_category_id}
            details={each}
            isActive={activeTab === each.menu_category}
            changeTab={() => setActiveTab(each.menu_category)}
          />
        ))}
      </ul>

      <ul className="dishes-list">
        {activeCategory?.category_dishes.map(eachDish => (
          <DishItem key={eachDish.dish_id} details={eachDish} />
        ))}
      </ul>
    </div>
  )
}

export default Home
