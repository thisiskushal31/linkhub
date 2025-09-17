# Tailwind CSS Tips and Tricks

Master the utility-first CSS framework.

## Introduction

Tailwind CSS is a utility-first CSS framework that provides low-level utility classes to build custom designs directly in your markup. Here are some tips to help you get the most out of it.

## Custom Configuration

### Extend the Default Theme
```javascript
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        'brand-blue': '#1e40af',
        'brand-purple': '#7c3aed',
      },
      fontFamily: {
        'custom': ['Inter', 'sans-serif'],
      }
    }
  }
}
```

## Component Patterns

### Create Reusable Components
Instead of repeating utility classes, create components:

```jsx
function Button({ variant = 'primary', children, ...props }) {
  const baseClasses = 'px-4 py-2 rounded font-medium transition-colors';
  const variants = {
    primary: 'bg-blue-600 text-white hover:bg-blue-700',
    secondary: 'bg-gray-200 text-gray-900 hover:bg-gray-300',
  };
  
  return (
    <button 
      className={`${baseClasses} ${variants[variant]}`}
      {...props}
    >
      {children}
    </button>
  );
}
```

## Responsive Design

### Mobile-First Approach
```jsx
<div className="w-full md:w-1/2 lg:w-1/3 xl:w-1/4">
  <h2 className="text-lg md:text-xl lg:text-2xl">
    Responsive Heading
  </h2>
</div>
```

## Dark Mode

### Using Dark Mode Classes
```jsx
<div className="bg-white dark:bg-gray-900 text-gray-900 dark:text-white">
  <p>This text adapts to light and dark modes</p>
</div>
```

## Performance Tips

### Purge Unused Styles
Make sure to configure PurgeCSS in production:

```javascript
// tailwind.config.js
module.exports = {
  content: [
    './src/**/*.{js,jsx,ts,tsx}',
    './public/index.html',
  ],
  // ... rest of config
}
```

## Conclusion

Tailwind CSS is a powerful tool for rapid UI development. These tips will help you write more maintainable and efficient styles. Happy coding!

