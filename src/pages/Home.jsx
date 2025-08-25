import React, { useState } from 'react'
import Header from '../components/Header'
import ExploreMenu from '../components/ExploreMenu'
import ItemList from '../components/ItemList'

const Home = ({category,setCategory}) => {

  return (
    <div>
        <Header />
        <ExploreMenu category={category} setCategory={setCategory} />
        <ItemList category={category} setCategory={setCategory} />
    </div>
  )
}

export default Home