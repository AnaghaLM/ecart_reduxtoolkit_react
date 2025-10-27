import React from 'react'

function Pagination({productPage,totalProducts,setCurrentPage,currentPage}) {
  //values stored in array to multiple button using map
    let pages=[]
    for(let i=1; i<=totalProducts / productPage;i++)
    {
        pages.push(i)
    }
    console.log(pages)

  return (


    <>
    <button className='btn'     onClick={()=>setCurrentPage(currentPage-1)}   disabled={currentPage ===1} ><i class="fa-solid fa-backward" ></i>
    </button>

    {
pages?.map(page=>(

    <button className={`btn ms-2   ${currentPage==page?'bg-success text-light':""}` } onClick={()=>setCurrentPage(page)}>{page}</button>
))
    }
    <button className='btn'   onClick={()=>setCurrentPage(currentPage+1)}    disabled={currentPage ===5}><i class="fa-solid fa-forward"></i></button>
    </>  
  )
}

export default Pagination