import React from 'react';
import './CityInput.css';

export default class CityInput extends React.Component {
  state = {
    value: ''
  };

  handleChange = (e) => {
    this.setState({ value: e.target.value });
  };

  handleKeyPress = async (e) => {
    if (e.key === 'Enter') {
      if (this.state.value.trim() === '') return;

      await this.props.makeApiCall(this.state.value);

      // ✅ clear input after search
      this.setState({ value: '' });
    }
  };

  render() {
    return (
      <div style={{ marginBottom: '20px' }}>
        {/* ✅ ALWAYS VISIBLE INPUT */}
        <input
          type="text"
          placeholder="Search city..."
          value={this.state.value}
          onChange={this.handleChange}
          onKeyPress={this.handleKeyPress}
        />

        {/* ✅ OPTIONAL: Search Again Button */}
        {this.props.city && (
          <button
            onClick={() => this.setState({ value: '' })}
            style={{
              marginLeft: '10px',
              padding: '10px',
              borderRadius: '8px',
              border: 'none',
              cursor: 'pointer'
            }}
          >
            Change City
          </button>
        )}
      </div>
    );
  }
}