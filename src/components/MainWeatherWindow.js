import React from 'react';
import './MainWeatherWindow.css';

export default class MainWeatherWindow extends React.Component {
  render() {
    return (
      <div className='main'>
        <div className='inner-main'>

          {/* ✅ TITLE always visible */}
          <h1 className='title'>Weather Forecast</h1>

          {/* ✅ IMAGE (no hide logic) */}
          <img
            src={
              this.props.data
                ? `/images/${this.props.data.icon}.svg`
                : `/images/01d.svg`
            }
            alt='weather'
          />

          {/* ✅ WEATHER INFO */}
          <div className='today'>
            <span>Today</span>

            {/* city fallback */}
            <h1>{this.props.city || "Search City"}</h1>

            <p>
              Temperature:{' '}
              {this.props.data
                ? Math.round(this.props.data.temp - 273.15)
                : '--'}
              °C
            </p>

            <p>
              {this.props.data
                ? this.props.data.weather_desc.toLowerCase()
                : ''}
            </p>
          </div>

        </div>

        {/* ✅ search bar + weather boxes always visible */}
        {this.props.children}

      </div>
    );
  }
}