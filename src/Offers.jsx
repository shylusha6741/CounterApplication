// import React from 'react';
// import './Offers.css';

// function Offers() {
//   return (
//     <section className="offers-section" id="offers">
//       <div className="container">
//         <div className="offer-banner">
//           <div className="offer-content">
//             <span className="offer-tag">LIMITED TIME OFFER</span>
//             <h2 className="offer-heading">
//               Good food deserves
//               <br />a great deal!
//             </h2>
//             <p className="offer-subtext">Enjoy 20% OFF on your first order.</p>
//             <div className="offer-code-pill">
//               Use code: <strong>FIRST20</strong>
//             </div>
//           </div>

//           <div className="offer-badge-wrapper">
//             <div className="offer-badge">
//               <span className="offer-percent">20%</span>
//               <span className="offer-off">OFF</span>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

// export default Offers;


// import React from 'react';
// import './Offers.css';

// function Offers() {
//   return (
//     <section className="offers-section" id="offers">
//       <div className="container">
//         <div className="offer-ticket">
//           <div className="offer-ticket-left">
//             <span className="offer-tag">LIMITED TIME OFFER</span>
//             <h2 className="offer-heading">
//               Fresh flavours,
//               <br />
//               sweeter savings!
//             </h2>
//             <p className="offer-subtext">
//               Enjoy 20% OFF on your first farm-to-table order.
//             </p>
//             <div className="offer-actions">
//               <div className="offer-code-pill">
//                 Code: <strong>FIRST20</strong>
//               </div>
//               <button type="button" className="offer-claim-btn">
//                 Claim Offer
//               </button>
//             </div>
//           </div>

//           <div className="offer-ticket-divider" aria-hidden="true"></div>

//           <div className="offer-ticket-right">
//             <div className="offer-stamp">
//               <span className="offer-percent">20%</span>
//               <span className="offer-off">OFF</span>
//               <span className="offer-min">Min. order ₹199</span>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

// export default Offers;


import React from 'react';
import './Offers.css';

function Offers() {
  return (
    <section className="offers-section" id="offers">
      <div className="container">
        <div className="offer-ticket">
          <div className="offer-ticket-left">
            <span className="offer-tag">LIMITED TIME OFFER</span>
            <h2 className="offer-heading">
              Big Cravings,
              <br />
              Bigger savings!
            </h2>
            <p className="offer-subtext">
              Enjoy 20% OFF on your first farm-to-table order.
            </p>
            <div className="offer-actions">
              <div className="offer-code-pill">
                Code: <strong>FIRST20</strong>
              </div>
              <button type="button" className="offer-claim-btn">
                Claim Offer
              </button>
            </div>
          </div>

          <div className="offer-ticket-divider" aria-hidden="true"></div>

          <div className="offer-ticket-right">
            <div className="offer-voucher-card">
              <span className="voucher-badge">FIRST ORDER</span>
              <div className="voucher-discount">
                <span className="voucher-percent">20%</span>
                <span className="voucher-off">OFF</span>
              </div>
              <span className="voucher-min">Min. order ₹199</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Offers;