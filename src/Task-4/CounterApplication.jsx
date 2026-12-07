// import React, { Component } from 'react';
// import './CounterApplication.css';

// export default class CounterApplication extends Component {
//   constructor(props) {
//     super(props);
//     this.state = {
//       count: 0,
//     };
//   }

//   handleIncrement = () => {
//     this.setState({ count: this.state.count + 1 });
//   };

//   handleDecrement = () => {
//     if (this.state.count > 0) {
//       this.setState({ count: this.state.count - 1 });
//     }
//   };

//   handleReset = () => {
//     this.setState({ count: 0 });
//   };

//   render() {
//     return (
//       <div className="app-container">
//         <div className="counter-card">
//           <div className="badge-header">
//             STATE TASK USING CLASS COMPONENT
//           </div>

//           <h1 className="title">Counter Application</h1>
//           <p className="subtitle">Current Count</p>

//           <div className="count-display">{this.state.count}</div>

//           <div className="button-group">
//             <button
//               className="btn btn-increment"
//               onClick={this.handleIncrement}
//             >
//               + Increment
//             </button>

//             <button
//               className="btn btn-decrement"
//               onClick={this.handleDecrement}
//             >
//               - Decrement
//             </button>

//             <button
//               className="btn btn-reset"
//               onClick={this.handleReset}
//             >
//               Reset
//             </button>
//           </div>
//         </div>
//       </div>
//     );
//   }
// }



import React, { Component } from 'react';
import './CounterApplication.css';

export default class StateEx extends Component {
  constructor(props) {
    super(props);
    this.state = {
      count: 0,
    };
  }

  handleIncrement = () => {
    this.setState({ count: this.state.count + 1 });
  };

  handleDecrement = () => {
    if (this.state.count > 0) {
      this.setState({ count: this.state.count - 1 });
    }
  };

  handleReset = () => {
    this.setState({ count: 0 });
  };

  render() {
    return (
      <div className="app-container">
        <div className="counter-card">
          <div className="badge-header">
            STATE TASK USING CLASS COMPONENT
          </div>

          <h1 className="title">Counter Application</h1>
          <p className="subtitle">Current Count</p>

          <div key={this.state.count} className="count-display">
            {this.state.count}
          </div>

          <div className="button-group">
            <button
              className="btn btn-increment"
              onClick={this.handleIncrement}
            >
              + Increment
            </button>

            <button
              className="btn btn-decrement"
              onClick={this.handleDecrement}
            >
              - Decrement
            </button>

            <button
              className="btn btn-reset"
              onClick={this.handleReset}
            >
              Reset
            </button>
          </div>
        </div>
      </div>
    );
  }
}