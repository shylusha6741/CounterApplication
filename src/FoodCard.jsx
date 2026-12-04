// import React from 'react';
// import './FoodCard.css';

// function FoodCard({ item }) {
//   return (
//     <article className="food-card">
//       <div className="food-card-image">
//         <img src={item.image} alt={item.name} />
//       </div>

//       <div className="food-card-body">
//         <div className="food-card-top">
//           <h3 className="food-card-title">{item.name}</h3>
//           <span className="food-card-price">₹{item.price}</span>
//         </div>

//         <p className="food-card-desc">{item.description}</p>

//         <div className="food-card-meta">
//           <span className="food-card-rating">★ {item.rating}</span>
//           <span className="food-card-time">{item.time}</span>
//         </div>
//       </div>
//     </article>
//   );
// }

// export default FoodCard;


// import React from 'react';
// import './FoodCard.css';

// function FoodCard({ item }) {
//   return (
//     <article className="food-card">
//       <div className="food-card-image">
//         <img src={item.image} alt={item.name} />
//       </div>

//       <div className="food-card-body">
//         <div className="food-card-top">
//           <h3 className="food-card-title">{item.name}</h3>
//           <span className="food-card-price">₹{item.price}</span>
//         </div>

//         <p className="food-card-desc">{item.description}</p>

//         <div className="food-card-meta">
//           <span className="food-card-rating">★ {item.rating}</span>
//           <span className="food-card-time">{item.time}</span>
//         </div>

//         <button type="button" className="food-order-btn">
//           Order Now
//         </button>
//       </div>
//     </article>
//   );
// }

// export default FoodCard;

import React from 'react';
import './FoodCard.css';

function FoodCard({ item }) {
  return (
    <article className="food-card">
      <div className="food-card-image">
        <img src={item.image} alt={item.name} />
      </div>

      <div className="food-card-body">
        <h3 className="food-card-title">{item.name}</h3>

        <div className="food-card-rating">
          ⭐ {item.rating} <span>({item.reviews} reviews)</span>
        </div>

        <div className="food-card-price">₹{item.price}</div>

        <div className="food-card-time">{item.time}</div>

        <button type="button" className="food-order-btn">
          Add to Cart
        </button>
      </div>
    </article>
  );
}

export default FoodCard;