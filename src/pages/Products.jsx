import React from 'react'
import ExploreMenu from '../components/ExploreMenu'
import ItemList from '../components/ItemList'

const Products = ({ category, setCategory }) => {
  return (
    <div className="bg-gray-50 py-8">
      <div className="flex gap-8 px-6 lg:px-10">
        
      
        <aside className="w-64 flex-shrink-0">
          <ExploreMenu category={category} setCategory={setCategory} />
        </aside>

        <main className="flex-1">
          <ItemList category={category} setCategory={setCategory} />
        </main>

      </div>
    </div>
  )
}

export default Products
