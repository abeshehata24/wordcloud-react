import React, { Component } from 'react';

class TodoInput extends Component {
 render() {
    return (
      <div>
        <input onChange={(data)=>this.props.handleChange(data.target.value)}/>
        <button onClick={this.props.addTodo}> Add Todo</button>
      </div>
    );
  }
}
export default TodoInput;