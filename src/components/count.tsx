import React from "react";

// Interface for counter component state
interface CounterState {
  count: number;
}


// Class component for Counter with TypeScript state typing
class Counter extends React.Component<{}, CounterState> {

  // Initialize state with count set to 0
  state: CounterState = {
    count: 0,
  };
  increment = () => {
    this.setState({ count: this.state.count + 1 });
  };
  render() {
    return (
      <div>
        <p>Count: {this.state.count}</p><button onClick={this.increment}>Increment</button>
      </div>
    )
  }
}
export default Counter;
