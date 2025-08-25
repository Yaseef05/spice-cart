import React, { useContext } from 'react';
import ItemCard from './ItemCard';
import { StoreContext } from '../context/StoreContext';


const ItemList = ({category,setCategory}) => {
   const {item_list} = useContext(StoreContext)

 
  
  return (
    
              <div className='bg-red-50 py-12 w-full mx-auto px-4 sm:px-6 lg:px-8'>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-8">
                {    
                    item_list.map((store,index)=>{
                    if(category ==="All" || category === store.category){
                       return <ItemCard key={store.id} image={store.image} name={store.name} description={store.description} price ={store.price} />
                    }
                    
                  })
                }
              

    </div>
    </div>
  )
}

export default ItemList