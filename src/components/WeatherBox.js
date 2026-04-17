import React from 'react';
import './WeatherBox.css';

export default class WeatherBox extends React.Component {
  // returns weekday to a given Date value
  getDay = (date) => {
    const weekday = [
      'Sunday',
      'Monday',
      'Tuesday',
      'Wednesday',
      'Thursday',
      'Friday',
      'Saturday'
    ];

    return weekday[new Date(date).getDay()];
  };

  render() {
    return (
      <div className='weather-box'>
        <h1>{this.props.date ? this.getDay(this.props.date) : ''}</h1>

        {/* ✅ FIXED SVG ERROR */}
        <img
          src={
            this.props.icon
              ? `/images/${this.props.icon}.svg`
              : `/images/01d.svg`
          }
          alt='weather'
        />

        <span className='temp'>
          {this.props.temp
            ? Math.round(this.props.temp - 273.15)
            : 0}
          °C
        </span>
      </div>
    );
  }
}