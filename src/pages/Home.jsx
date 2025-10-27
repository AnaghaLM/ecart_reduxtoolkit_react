import React from "react";
import Header from "../components/Header";
import { Link } from "react-router-dom";
import { fetchProducts } from "../redux/slice/productSlice";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { Spinner } from "react-bootstrap";
import { useState } from "react";
import Pagination from "../components/Pagination";
function Home() {
  const dispatch = useDispatch();
  //send the state to store
  useEffect(() => {
    dispatch(fetchProducts());
  }, []);


  

  //to get the data from state in store
  const { loading, allProducts, error } = useSelector((state) => state.product);
  console.log(loading, allProducts, error);


  // create a state for page
  const [currentPage, setCurrentPage] = useState(1)
  const productPage = 6
  let endingIndex = currentPage * productPage
  let startingIndex = endingIndex - productPage

  if(startingIndex>allProducts.length){
    setCurrentPage(1)
  }
  // the current product include all the product after searching from the allProducts.
  let currentProducts = allProducts.slice(startingIndex,endingIndex)

  return (
    <>
      <Header insideHome={true} />

      {loading ? (
        <div className="container">
          <div className="text-center my-5">
            <Spinner animation="border" variant="success"></Spinner>
          </div>
        </div>
      ) : (
        <div className="container">
          <div className="row my-5">

            {
              currentProducts.length >0 ?

            currentProducts.map((product) => 
              (
              <div className="col-md-3 my-1">
                <div className="d-flex flex-column align-items-center justify-content-center border rounded shadow py-3">
                  <img
                    src={product.thumbnail}
                    alt=""
                    width={"60%"}
                  />
                  <h5 className="text-center">{product.title.slice(0,13)}</h5>
                  <Link to={`/view/${product.id}`} style={{ textDecoration: "none" }}>
                    <h5 className="text-center fs-6 fw-bold">View More</h5>
                  </Link>
                </div>

              </div>
            )):
            <div>No Products</div>
          }
          </div>
        </div>

      
      )}
      {
        currentProducts?.length >0 && 
        <div className="text-center"><Pagination totalProducts={allProducts?.length} productPage={productPage} setCurrentPage={setCurrentPage} currentPage={currentPage}/></div>

      }
    </>
  );
}

export default Home;