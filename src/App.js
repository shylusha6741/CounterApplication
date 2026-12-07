// import React from 'react';
// import Navbar from './Navbar';
// import Banner from './Banner';
// import Categories from './Categories';
// import FoodCard from './FoodCard';
// import Offers from './Offers';
// import Footer from './Footer';
// import './App.css';

// // const popularDishes = [
// //   {
// //     id: 1,
// //     name: 'Margherita Pizza',
// //     description: 'Classic cheese & tomato',
// //     price: 249,
// //     rating: 4.5,
// //     time: '25–30 min',
// //     image:
// //       'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=600&q=80',
// //   },
// //   {
// //     id: 2,
// //     name: 'Cheese Burger',
// //     description: 'Juicy and full of flavour',
// //     price: 149,
// //     rating: 4.3,
// //     time: '20–25 min',
// //     image:
// //       'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80',
// //   },
// //   {
// //     id: 3,
// //     name: 'Chicken Biryani',
// //     description: 'Aromatic dum biryani',
// //     price: 299,
// //     rating: 4.8,
// //     time: '30–35 min',
// //     image:
// //       'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80',
// //   },
// //   {
// //     id: 4,
// //     name: 'Chocolate Brownie',
// //     description: 'Rich and fudgy delight',
// //     price: 99,
// //     rating: 4.6,
// //     time: '15–20 min',
// //     image:
// //       'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80',
// //   },
// // ];


// const popularDishes = [
//   {
//     id: 1,
//     name: 'Margherita Pizza',
//     price: 249,
//     rating: 4.5,
//     reviews: 120,
//     time: '25–30 min',
//     image:
//       'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=600&q=80',
//   },
//   {
//     id: 2,
//     name: 'Cheese Burger',
//     price: 149,
//     rating: 4.3,
//     reviews: 95,
//     time: '20–25 min',
//     image:
//       'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80',
//   },
//   {
//     id: 3,
//     name: 'Chicken Biryani',
//     price: 299,
//     rating: 4.8,
//     reviews: 210,
//     time: '30–35 min',
//     image:
//       'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80',
//   },
//   {
//     id: 4,
//     name: 'Chocolate Brownie',
//     price: 99,
//     rating: 4.6,
//     reviews: 84,
//     time: '15–20 min',
//     image:
//       'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80',
//   },
// ];
// function App() {
//   return (
//     <div className="app">
//       <Navbar />
//       <main>
//         <Banner />
//         <Categories />
//         <section className="popular-section" id="menu">
//           <div className="container">
//             <div className="section-header">
//               <div>
//                 <span className="section-tag">WHAT EVERYONE IS CRAVING</span>
//                 <h2 className="section-title">Trending on FoodieHub</h2>
//               </div>
//               <p className="section-subtitle">Fresh picks, loved by everyone</p>
//             </div>
//             <div className="food-grid">
//               {popularDishes.map((dish) => (
//                 <FoodCard key={dish.id} item={dish} />
//               ))}
//             </div>
//           </div>
//         </section>
//         <Offers />
//       </main>
//       <Footer />
//     </div>
//   );
// }

// export default App;


import React, { Component } from 'react';
import CounterApplication from './Task-4/CounterApplication';

export default class App extends Component {
  render() {
    return <CounterApplication />;
  }
}