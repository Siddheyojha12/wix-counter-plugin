import React from 'react';
import Counter from './Counter';
import './Demo.css';

const Demo = () => {
  return (
    <div className="demo-container">
      <h1>🎯 Wix Counter Plugin Examples</h1>
      
      <div className="demo-grid">
        <div className="demo-card">
          <h3>Basic Counter</h3>
          <Counter 
            targetNumber={1000}
            duration={2000}
            textColor="#333333"
          />
        </div>

        <div className="demo-card">
          <h3>Sales Counter</h3>
          <Counter 
            targetNumber={15000}
            duration={2500}
            prefix="$"
            suffix=" in sales"
            textColor="#27ae60"
            fontSize="32px"
          />
        </div>

        <div className="demo-card">
          <h3>Customer Counter</h3>
          <Counter 
            targetNumber={5000}
            duration={3000}
            suffix=" happy customers"
            textColor="#3498db"
            animationType="easeOutCubic"
          />
        </div>

        <div className="demo-card">
          <h3>Percentage Counter</h3>
          <Counter 
            targetNumber={95}
            duration={2000}
            suffix="%"
            decimalPlaces={1}
            textColor="#e74c3c"
            fontSize="48px"
          />
        </div>

        <div className="demo-card">
          <h3>Manual Start Counter</h3>
          <Counter 
            targetNumber={2500}
            duration={2500}
            prefix="Count: "
            suffix=" items"
            autoStart={false}
            textColor="#9b59b6"
          />
        </div>

        <div className="demo-card">
          <h3>Large Number Counter</h3>
          <Counter 
            targetNumber={1000000}
            duration={4000}
            prefix=""
            suffix=" visitors"
            textColor="#f39c12"
            fontSize="28px"
            animationType="linear"
          />
        </div>
      </div>

      <div className="demo-info">
        <h2>Features Demonstrated:</h2>
        <ul>
          <li>✅ Different animation types (easeOut, easeOutCubic, linear)</li>
          <li>✅ Prefix and suffix text</li>
          <li>✅ Custom colors and font sizes</li>
          <li>✅ Decimal places for percentages</li>
          <li>✅ Manual start option</li>
          <li>✅ Large number formatting</li>
          <li>✅ Responsive design</li>
        </ul>
      </div>
    </div>
  );
};

export default Demo;
