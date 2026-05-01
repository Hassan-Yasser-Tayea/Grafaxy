import React from 'react'
import { Outlet } from 'react-router-dom'

const ShoopLayout = () => {
  return (
    <div>
      Shoop Layout Page
      <Outlet />
    </div>
  )
}

export default ShoopLayout
