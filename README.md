# Angular Reusable Chart Component Dashboard

This project implements a reusable Angular chart component that dynamically renders multiple chart types based on configuration input. The charts are built using pure SVG and TypeScript without relying on any external charting libraries.

The objective of this project is to demonstrate strong frontend development fundamentals, clean component architecture, and custom data visualization logic.


## Overview

The application provides a reusable chart component that can be used as:

<io-chart [chartOptions]="chartData"></io-chart>

The component accepts structured input data and renders one of the following chart types:

- Line Chart with connected data points and axes
- Column Chart with vertical bars
- Pie Chart with circular segments

All charts are generated using custom mathematical calculations and SVG elements.


## Chart Configuration

```ts
interface ChartOptions {
  type: 'line' | 'column' | 'pie';
  title: string;
  series: {
    name: string;
    value: number;
    color: string;
  }[];
}


## Features

Reusable standalone Angular component
Dynamic chart rendering based on input
Support for line, bar, and pie charts
Pure SVG implementation
Responsive and centered layout
Clean and modern UI design
Gradient-based styling
Smooth chart animations
Interactive legends
Hover effects on chart elements
Well-structured and maintainable code


##Technical Implementation

1.Angular Usage
Standalone components
@Input property binding
OnChanges lifecycle hook
Modular separation of components
Template binding and structural directives 

2.Chart Rendering Logic
Coordinate calculations for line charts
Dynamic scaling for bar charts
Polar-to-cartesian conversion for pie charts
Custom SVG path generation
Mathematical normalization of values

3.UI and Styling
Glassmorphism-inspired card layout
Gradient backgrounds
Shadow layering
Smooth CSS transitions
Hover micro-interactions
Responsive sizing constraints


## Project Structure 
src/
 └── app/
     ├── chart/
     │   ├── chart.ts
     │   ├── chart.html
     │   ├── chart.scss
     │   └── chart.model.ts
     ├── app.ts
     ├── app.html
     └── app.scss


## Start the server development 
ng serve

## Open the application in the browser 
http://localhost:4200


## User Interface and Experience

The dashboard is designed with a focus on clarity and usability:
Centered layout for better readability
Clear typography and spacing
Animated chart transitions
Visual feedback on hover
Consistent color palette
Support for light and dark themes
These design choices improve accessibility and overall user experience.


