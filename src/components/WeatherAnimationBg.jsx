// WeatherAnimationBg component: animated SVG backgrounds for weather conditions
import React from 'react';

const WeatherAnimationBg = ({ condition }) => {
  // Simple SVG/CSS animations for demo; can be replaced with Lottie or more advanced assets
  switch (condition) {
    case 'rain':
      return (
        <div className="absolute inset-0 pointer-events-none z-0">
          <svg width="100%" height="100%" className="w-full h-full">
            <g>
              {[...Array(20)].map((_, i) => (
                <rect key={i} x={Math.random()*100+"%"} y={Math.random()*100+"%"} width="2" height="20" fill="#60a5fa" opacity="0.5">
                  <animate attributeName="y" values="0;100%" dur="1.5s" repeatCount="indefinite" />
                </rect>
              ))}
            </g>
          </svg>
        </div>
      );
    case 'cloud':
      return (
        <div className="absolute inset-0 pointer-events-none z-0 flex justify-center items-center">
          <svg width="200" height="100">
            <ellipse cx="100" cy="60" rx="80" ry="30" fill="#e0e7ef" opacity="0.7">
              <animate attributeName="cx" values="100;120;100" dur="6s" repeatCount="indefinite" />
            </ellipse>
          </svg>
        </div>
      );
    case 'clear':
      return (
        <div className="absolute inset-0 pointer-events-none z-0 flex justify-center items-center">
          <svg width="120" height="120">
            <circle cx="60" cy="60" r="30" fill="#ffe066" >
              <animate attributeName="r" values="30;35;30" dur="2s" repeatCount="indefinite" />
            </circle>
          </svg>
        </div>
      );
    case 'snow':
      return (
        <div className="absolute inset-0 pointer-events-none z-0">
          <svg width="100%" height="100%" className="w-full h-full">
            <g>
              {[...Array(15)].map((_, i) => (
                <circle key={i} cx={Math.random()*100+"%"} cy={Math.random()*100+"%"} r="2" fill="#fff" opacity="0.7">
                  <animate attributeName="cy" values="0;100%" dur="3s" repeatCount="indefinite" />
                </circle>
              ))}
            </g>
          </svg>
        </div>
      );
    case 'thunder':
      return (
        <div className="absolute inset-0 pointer-events-none z-0 flex justify-center items-center">
          <svg width="60" height="100">
            <polygon points="30,10 40,50 25,50 35,90" fill="#facc15" stroke="#f59e42" strokeWidth="2">
              <animate attributeName="points" values="30,10 40,50 25,50 35,90;30,20 45,55 20,55 35,95;30,10 40,50 25,50 35,90" dur="1.5s" repeatCount="indefinite" />
            </polygon>
          </svg>
        </div>
      );
    default:
      return null;
  }
};

export default WeatherAnimationBg;
