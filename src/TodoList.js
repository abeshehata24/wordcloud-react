import React, { Component } from 'react';

class TodoList extends Component {
 render() {
    return (
      <div>
        {this.props.todos.map(item=><p>{item}</p>)}
      </div>
    );
  }
}
export default TodoList;