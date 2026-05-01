import React from 'react'
import { Outlet } from 'react-router-dom'
import ShopCategories from '../Category/ShopCategories'
const CategoryLayout = () => {
  return (
    <div>
      <ShopCategories/>
      <Outlet/>
    </div>
  )
}

export default CategoryLayout
