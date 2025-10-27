import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";



// const addtoCart =  createAsyncThunk('cart/addtoCart',async()=>{
//     try { 

//       } catch (error) {  

//        }
// })




const cartlist = createSlice({
    name:'cart',
    initialState:[],
    reducers:{
        addTocart:(state,action)=>{
          const existingproduct = state.find(item => item.id == action.payload.id)


          if(existingproduct){

            existingproduct.quantity++
            existingproduct.totalprice=existingproduct.quantity*existingproduct.price
            

          }else{
            state.push({...action.payload, quantity: 1, totalprice: action.payload.price})
          }
        },

       deleteCartItem:(state,action)=>{
         return   state.filter(item=>
                item.id!==action.payload.id
            )
        },
        increment:(state,action)=>{
          const exist=state.find(item=>item.id==action.payload.id)
          if(exist){
            exist.quantity++
            exist.totalprice=exist.quantity*exist.price
          }
        },
        decrement:(state,action)=>{
          const exist=state.find(item=>item.id == action.payload.id)
          if(exist){
            exist.quantity--
            exist.totalprice=exist.quantity*exist.price
          }
        },
        emptyCart:(state,action)=>{
          return []
        }
        
    }
})
export const {addTocart,deleteCartItem,decrement,increment,emptyCart} = cartlist.actions
export default cartlist.reducer