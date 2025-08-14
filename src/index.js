import React from 'react';
import ReactDOM from 'react-dom';
import Counter from './components/Counter';

// Wix Plugin Registration
if (typeof window !== 'undefined' && window.Wix) {
  // Register the widget with Wix
  window.Wix.registerWidget('counter-widget', {
    // Widget configuration
    name: 'Counter Widget',
    description: 'Animated number counter with customizable settings',
    category: 'Content',
    icon: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTEyIDJDNi40OCAyIDIgNi40OCAyIDEyQzIgMTcuNTIgNi40OCAyMiAxMiAyMkMxNy41MiAyMiAyMiAxNy41MiAyMiAxMkMyMiA2LjQ4IDE3LjUyIDIgMTIgMloiIHN0cm9rZT0iY3VycmVudENvbG9yIiBzdHJva2Utd2lkdGg9IjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPgo8cGF0aCBkPSJNMTIgNlYxMk0xMiAxMkgxOCIgc3Ryb2tlPSJjdXJyZW50Q29sb3IiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+Cjwvc3ZnPgo=',
    
    // Default properties
    defaultProperties: {
      targetNumber: 1000,
      duration: 2000,
      prefix: '',
      suffix: '',
      startNumber: 0,
      autoStart: true,
      formatNumber: true,
      animationType: 'easeOut',
      textColor: '#333333',
      fontSize: '48px',
      fontWeight: 'bold',
      backgroundColor: 'transparent',
      borderRadius: '8px',
      padding: '20px',
      showSeparator: true,
      separator: ',',
      decimalPlaces: 0
    },

    // Property panel configuration
    propertyPanel: {
      groups: [
        {
          name: 'Counter Settings',
          properties: [
            {
              name: 'targetNumber',
              type: 'number',
              label: 'Target Number',
              defaultValue: 1000,
              min: 0,
              max: 999999999
            },
            {
              name: 'startNumber',
              type: 'number',
              label: 'Start Number',
              defaultValue: 0,
              min: 0,
              max: 999999999
            },
            {
              name: 'duration',
              type: 'number',
              label: 'Animation Duration (ms)',
              defaultValue: 2000,
              min: 100,
              max: 10000
            },
            {
              name: 'autoStart',
              type: 'boolean',
              label: 'Auto Start Animation',
              defaultValue: true
            }
          ]
        },
        {
          name: 'Display Settings',
          properties: [
            {
              name: 'prefix',
              type: 'string',
              label: 'Prefix',
              defaultValue: ''
            },
            {
              name: 'suffix',
              type: 'string',
              label: 'Suffix',
              defaultValue: ''
            },
            {
              name: 'formatNumber',
              type: 'boolean',
              label: 'Format Number',
              defaultValue: true
            },
            {
              name: 'showSeparator',
              type: 'boolean',
              label: 'Show Separator',
              defaultValue: true
            },
            {
              name: 'separator',
              type: 'string',
              label: 'Separator',
              defaultValue: ',',
              maxLength: 1
            },
            {
              name: 'decimalPlaces',
              type: 'number',
              label: 'Decimal Places',
              defaultValue: 0,
              min: 0,
              max: 10
            }
          ]
        },
        {
          name: 'Animation Settings',
          properties: [
            {
              name: 'animationType',
              type: 'select',
              label: 'Animation Type',
              defaultValue: 'easeOut',
              options: [
                { label: 'Ease Out', value: 'easeOut' },
                { label: 'Ease Out Cubic', value: 'easeOutCubic' },
                { label: 'Ease Out Quad', value: 'easeOutQuad' },
                { label: 'Linear', value: 'linear' }
              ]
            }
          ]
        },
        {
          name: 'Styling',
          properties: [
            {
              name: 'textColor',
              type: 'color',
              label: 'Text Color',
              defaultValue: '#333333'
            },
            {
              name: 'fontSize',
              type: 'string',
              label: 'Font Size',
              defaultValue: '48px'
            },
            {
              name: 'fontWeight',
              type: 'select',
              label: 'Font Weight',
              defaultValue: 'bold',
              options: [
                { label: 'Normal', value: 'normal' },
                { label: 'Bold', value: 'bold' },
                { label: 'Light', value: '300' },
                { label: 'Medium', value: '500' }
              ]
            },
            {
              name: 'backgroundColor',
              type: 'color',
              label: 'Background Color',
              defaultValue: 'transparent'
            },
            {
              name: 'borderRadius',
              type: 'string',
              label: 'Border Radius',
              defaultValue: '8px'
            },
            {
              name: 'padding',
              type: 'string',
              label: 'Padding',
              defaultValue: '20px'
            }
          ]
        }
      ]
    },

    // Widget render function
    render: function(container, properties) {
      ReactDOM.render(
        React.createElement(Counter, properties),
        container
      );
    },

    // Widget update function
    update: function(container, properties) {
      ReactDOM.render(
        React.createElement(Counter, properties),
        container
      );
    },

    // Widget destroy function
    destroy: function(container) {
      ReactDOM.unmountComponentAtNode(container);
    }
  });
}

// Export for direct use
export default Counter;

// Export for CommonJS
if (typeof module !== 'undefined' && module.exports) {
  module.exports = Counter;
}
