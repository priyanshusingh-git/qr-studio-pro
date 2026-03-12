# QR Studio Pro ✦

A professional-grade, privacy-focused QR code generator and scanner. Built with modern web technologies, it offers a precision-minimalist interface designed for both creators and presenters.

## Key Features

- **Advanced Generator**: Create stunning QR codes for URLs, Text, Wi-Fi, vCards, Locations, and more.
- **Precision Styling**: Customize dot patterns, corner shapes, and gradients with real-time previews.
- **Scanner**: High-performance QR scanning using native device cameras or image uploads.
- **History & Favorites**: Your generated codes are saved locally—star your favorites for quick access.
- **Projector Mode**: A dedicated, distraction-free view designed specifically for sharing codes on large screens and projectors.
- **Pro Exports**: Export in high-resolution PNG, SVG (vector), or PDF formats.

## Tech Stack

- **Framework**: React 18 + Vite
- **Styling**: Vanilla CSS (Modern CSS variables & Grid/Flexbox)
- **Animations**: Framer Motion
- **State Management**: Zustand
- **QR Core**: [qr-code-styling](https://github.com/kozakdenys/qr-code-styling)
- **Scanner Core**: [html5-qrcode](https://github.com/mebjas/html5-qrcode)

## Setup & Development

To get the project running locally:

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start the development server**:
   ```bash
   npm run dev
   ```

3. **Build for production**:
   ```bash
   npm run build
   ```

## Deployment

This project is optimized for **Vercel**. Simply connect your GitHub repository to Vercel and it will auto-detect the Vite build settings.

## License

MIT © 2026 QR Studio Pro
