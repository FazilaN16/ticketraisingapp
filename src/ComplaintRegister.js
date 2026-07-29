import React, { Component } from 'react';

export class ComplaintRegister extends Component {
  constructor(props) {
    super(props);
    this.state = {
      ename: '',
      complaint: '',
      NumberHolder: 0
    };
  }

  handleChange = (event) => {
    this.setState({ [event.target.name]: event.target.value });
  };

  handleSubmit = (event) => {
    event.preventDefault();
    // Generate a random Transaction ID
    const randomId = Math.floor(Math.random() * 100) + 1;
    this.setState({ NumberHolder: randomId }, () => {
      var msg =
        'Thanks ' +
        this.state.ename +
        '\nYour Complaint was Submitted.\nTransaction ID is: ' +
        this.state.NumberHolder;
      alert(msg);
    });
  };

  render() {
    return (
      <div style={{ textAlign: 'center', marginTop: '40px', fontFamily: 'sans-serif' }}>
        <h1 style={{ color: 'red' }}>Register your complaints here!!!</h1>
        <form onSubmit={this.handleSubmit} style={{ display: 'inline-block', textAlign: 'left' }}>
          <div style={{ marginBottom: '15px' }}>
            <label style={{ width: '100px', display: 'inline-block' }}>Name:</label>
            <input
              type="text"
              name="ename"
              value={this.state.ename}
              onChange={this.handleChange}
            />
          </div>

          <div style={{ marginBottom: '15px' }}>
            <label style={{ width: '100px', display: 'inline-block', verticalAlign: 'top' }}>Complaint:</label>
            <textarea
              name="complaint"
              value={this.state.complaint}
              onChange={this.handleChange}
              rows="3"
            />
          </div>

          <div style={{ textAlign: 'center' }}>
            <input type="submit" value="Submit" />
          </div>
        </form>
      </div>
    );
  }
}