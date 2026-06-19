import './index.css'

const TabItem = props => {
  const {details, isActive, changeTab} = props

  const {menu_category: menuCategory} = details

  return (
    <li className="tab-item">
      <button
        type="button"
        className={isActive ? 'active-tab tab-btn' : 'tab-btn'}
        onClick={changeTab}
      >
        {menuCategory}
      </button>
    </li>
  )
}

export default TabItem
