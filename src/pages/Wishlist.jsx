import React from 'react';
import Header from '../components/Header';
import { useSelector } from 'react-redux';

function Wishlist() {
  const wishlist = useSelector(state => state.wishlist);

  return (
    <>
      <Header />

      <div className="container">
        <div className="row">
          {wishlist.length > 0 ? (
            wishlist.map((pro) => (
             <div className="col-md-3 my-5">
  <div className="border rounded shadow p-3 d-flex flex-column" style={{ height: '500px' }}>
    <div className="d-flex flex-column align-items-center justify-content-center">
      <img src={pro.thumbnail} alt="" width="60%" />
    </div>

    <h5 className="text-center mt-3">{pro.title}</h5>
    <h4 className="text-success text-center">{pro.price}</h4>
    <p className="text-center">{pro.description}</p>

   
    <div className="d-flex justify-content-between mt-auto p-2">
      <button className="btn">
        <i className="fa-solid fa-heart-circle-plus fs-3 text-danger"></i>
      </button>
      <button className="btn">
        <i className="fa-solid fa-cart-shopping fs-3 text-success"></i>
      </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
<div className="text-center w-100 my-5 py-5">
  <img
    src="https://cdn-icons-png.flaticon.com/512/4076/4076549.png"
    alt="No products"
    width="150px"
    className="mb-3"
  />
  <h4>No products in your wishlist</h4>
</div>
          )}
        </div>
      </div>
    </>
  );
}

export default Wishlist;
