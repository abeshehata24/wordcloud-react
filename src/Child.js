import React, { Component } from 'react';

class Child extends Component {
  render() {
    return (
      <div>Hello There, {this.props.name}, {this.props.age}</div>
    );
  }
}

export default Child;