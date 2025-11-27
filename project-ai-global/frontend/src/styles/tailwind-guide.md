# AI Global - Tailwind CSS Styling Guide

## Color Palette

### Primary Colors
- Blue: `text-blue-600`, `bg-blue-600`, `bg-blue-100`
- Indigo: `text-indigo-600`, `bg-indigo-600`, `bg-indigo-100`
- Purple: `text-purple-600`, `bg-purple-600`, `bg-purple-100`

### Secondary Colors
- Green: `text-green-600`, `bg-green-600`, `bg-green-100`
- Gray: `text-gray-900`, `text-gray-700`, `text-gray-600`, `text-gray-500`, `text-gray-400`, `text-gray-300`
- White: `bg-white`, `text-white`

## Typography

### Headings
- H1: `text-4xl font-extrabold` (Hero section)
- H2: `text-3xl font-extrabold sm:text-4xl` (Section titles)
- H3: `text-xl font-bold` (Feature titles)
- H4: `text-lg font-semibold` (Footer section titles)

### Body Text
- Primary: `text-xl text-gray-600` (Hero description)
- Secondary: `text-base text-gray-500` (Feature descriptions)
- Tertiary: `text-lg text-blue-100` (CTA description)

## Spacing

### Padding
- Standard: `p-8` (cards), `p-6` (feature cards)
- Vertical: `py-20` (section padding), `py-4` (buttons)
- Horizontal: `px-4` (container), `px-6` (buttons)

### Margins
- Section gaps: `mt-16`, `mb-16` (sections)
- Content gaps: `mt-6`, `mt-4`, `mt-2`
- Responsive: Use `sm:`, `md:`, `lg:` prefixes for responsive spacing

## Components

### Cards
- Base: `bg-white p-8 rounded-xl shadow-sm`
- Hover: `hover:shadow-xl transition-all duration-300 hover:-translate-y-2`
- Interactive: `hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group`

### Buttons
#### Primary Button
- Classes: `bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-4 rounded-lg font-medium shadow-lg`
- Hover: `hover:from-blue-700 hover:to-indigo-700 hover:shadow-2xl transform hover:-translate-y-1 hover:scale-105`

#### Secondary Button
- Classes: `bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg font-medium`
- Hover: `hover:bg-white hover:text-blue-600 hover:shadow-lg transform hover:-translate-y-1 hover:scale-105`

### Forms
- Input: `px-5 py-4 text-base text-gray-900 rounded-lg border border-gray-300 shadow-sm`
- Input Focus: `focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`

## Animations & Transitions

### Framer Motion
- Container stagger: `variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}`
- Item animation: `variants={itemVariants}`
- Hover animation: `whileHover={{ scale: 1.03 }} transition={{ type: "spring", stiffness: 300, damping: 10 }}`

### Custom Animations
- Gradient text: `bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent bg-300% animate-gradient`
- Animated blob: `animate-blob`, `animation-delay-2000`, `animation-delay-4000`
- Pulse effect: `animate-pulse`

### Standard Transitions
- Element hover: `transition-all duration-300`
- Color transitions: `transition-colors duration-300`
- Transform transitions: `transform hover:-translate-y-1 hover:scale-105`

## Responsive Design

### Breakpoints
- Mobile: Default (no prefix)
- Small: `sm:` (640px and up)
- Medium: `md:` (768px and up)
- Large: `lg:` (1024px and up)

### Responsive Adjustments
- Grids: `grid-cols-1 md:grid-cols-2 lg:grid-cols-4`
- Typography: `text-4xl sm:text-5xl md:text-6xl`
- Spacing: `px-4 sm:px-6 lg:px-8`

## Common Patterns

### Gradient Backgrounds
- Section: `bg-gradient-to-b from-blue-50 to-white`, `bg-gradient-to-br from-blue-50 to-indigo-50`
- Elements: `bg-gradient-to-r from-blue-600 to-indigo-600`

### Hover Effects
- Cards: `hover:-translate-y-2 hover:scale-105 hover:shadow-xl`
- Links: `hover:text-blue-600 hover:translate-x-1`
- Buttons: `hover:from-blue-700 hover:to-indigo-700 hover:shadow-lg`

### Interactive Elements
- Group hover: `group` class with `group-hover:scale-110`
- Transition classes: `transition-transform`, `transition-colors`, `transition-all`