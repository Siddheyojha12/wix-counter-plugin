# 🎯 Wix Counter Plugin

A customizable animated number counter plugin for Wix Editor with smooth animations and extensive customization options.

## ✨ Features

- **Smooth Animations**: Multiple easing functions for beautiful number transitions
- **Highly Customizable**: Control every aspect of appearance and behavior
- **Auto-Start**: Triggers animation when element comes into view
- **Manual Control**: Option to start/reset animations manually
- **Number Formatting**: Support for separators, prefixes, and suffixes
- **Responsive Design**: Works perfectly on all device sizes
- **Accessibility**: Built with accessibility best practices
- **Performance Optimized**: Uses requestAnimationFrame for smooth animations

## 🚀 Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- Wix Developer Account

### Setup Steps

1. **Clone or download the plugin files**
   ```bash
   git clone <repository-url>
   cd wix-counter-plugin
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Build the plugin**
   ```bash
   npm run build
   ```

4. **Upload to Wix**
   - Go to your Wix Developer Dashboard
   - Create a new app
   - Upload the `dist/widget.js` file
   - Configure the app settings

## 📦 Usage

### Basic Implementation

```javascript
// Basic counter with default settings
<Counter 
  targetNumber={1000}
  duration={2000}
/>
```

### Advanced Implementation

```javascript
// Fully customized counter
<Counter 
  targetNumber={50000}
  duration={3000}
  prefix="$"
  suffix="+"
  startNumber={0}
  autoStart={true}
  formatNumber={true}
  animationType="easeOut"
  textColor="#333333"
  fontSize="48px"
  fontWeight="bold"
  backgroundColor="transparent"
  borderRadius="8px"
  padding="20px"
  showSeparator={true}
  separator=","
  decimalPlaces={0}
/>
```

## ⚙️ Configuration Options

### Counter Settings

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `targetNumber` | number | 1000 | The final number to count to |
| `startNumber` | number | 0 | The starting number |
| `duration` | number | 2000 | Animation duration in milliseconds |
| `autoStart` | boolean | true | Whether to start animation automatically |

### Display Settings

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `prefix` | string | '' | Text to display before the number |
| `suffix` | string | '' | Text to display after the number |
| `formatNumber` | boolean | true | Whether to format numbers with separators |
| `showSeparator` | boolean | true | Whether to show thousand separators |
| `separator` | string | ',' | Character to use as separator |
| `decimalPlaces` | number | 0 | Number of decimal places to show |

### Animation Settings

| Property | Type | Default | Options | Description |
|----------|------|---------|---------|-------------|
| `animationType` | string | 'easeOut' | 'easeOut', 'easeOutCubic', 'easeOutQuad', 'linear' | Animation easing function |

### Styling Settings

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `textColor` | string | '#333333' | Color of the text |
| `fontSize` | string | '48px' | Size of the font |
| `fontWeight` | string | 'bold' | Weight of the font |
| `backgroundColor` | string | 'transparent' | Background color |
| `borderRadius` | string | '8px' | Border radius |
| `padding` | string | '20px' | Padding around the counter |

## 🎨 Examples

### Sales Counter
```javascript
<Counter 
  targetNumber={15000}
  prefix="$"
  suffix=" in sales"
  textColor="#27ae60"
  fontSize="36px"
/>
```

### Customer Counter
```javascript
<Counter 
  targetNumber={5000}
  prefix=""
  suffix=" happy customers"
  textColor="#3498db"
  animationType="easeOutCubic"
/>
```

### Percentage Counter
```javascript
<Counter 
  targetNumber={95}
  suffix="%"
  decimalPlaces={1}
  textColor="#e74c3c"
  fontSize="64px"
/>
```

## 🔧 Development

### Running in Development Mode

```bash
npm run dev
```

This will start a development server with hot reloading at `http://localhost:3000`.

### Building for Production

```bash
npm run build
```

This creates optimized files in the `dist/` directory.

### Testing

```bash
npm test
```

## 📱 Responsive Design

The plugin automatically adapts to different screen sizes:

- **Desktop**: Full-size display with all features
- **Tablet**: Slightly reduced font sizes and spacing
- **Mobile**: Optimized for touch interaction with larger touch targets

## ♿ Accessibility Features

- **Keyboard Navigation**: All interactive elements are keyboard accessible
- **Screen Reader Support**: Proper ARIA labels and semantic HTML
- **High Contrast Mode**: Automatic adaptation to high contrast preferences
- **Reduced Motion**: Respects user's motion preferences
- **Focus Indicators**: Clear focus states for all interactive elements

## 🌙 Dark Mode Support

The plugin automatically adapts to dark mode preferences:

```css
@media (prefers-color-scheme: dark) {
  /* Automatic dark mode styling */
}
```

## 🔄 API Methods

### Instance Methods

```javascript
const counter = new Counter(options);

// Start the animation
counter.start();

// Reset the counter
counter.reset();

// Update properties
counter.update(newOptions);

// Destroy the instance
counter.destroy();
```

## 🐛 Troubleshooting

### Common Issues

1. **Animation not starting**
   - Check if `autoStart` is set to `true`
   - Ensure the element is visible in the viewport
   - Verify that `targetNumber` is greater than `startNumber`

2. **Performance issues**
   - Reduce `duration` for faster animations
   - Use `linear` animation type for better performance
   - Ensure `targetNumber` is not excessively large

3. **Styling not applied**
   - Check CSS specificity
   - Verify property names are correct
   - Ensure values are in the correct format

### Browser Support

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## 📄 License

MIT License - see LICENSE file for details.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📞 Support

For support and questions:
- Create an issue in the repository
- Check the documentation
- Review the examples

## 🔄 Changelog

### Version 1.0.0
- Initial release
- Basic counter functionality
- Customization options
- Responsive design
- Accessibility features

---

**Made with ❤️ for the Wix community**
