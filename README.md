# Novacrust Assessment

A Next.js-based web application for a simple Ethereum checkout flow. This project demonstrates a user interface for sending ETH to a specified address, with a success confirmation screen.

## Features

- **Checkout Flow**: Displays an Ethereum address, amount, network, and wallet details for sending ETH.
- **Success Confirmation**: Shows transaction processing status and a unique transaction ID.
- **Responsive Design**: Built with Tailwind CSS for a clean, mobile-friendly interface.
- **TypeScript Support**: Fully typed with TypeScript for better development experience.
- **Custom Fonts**: Uses Outfit and Instrument Sans fonts for a modern look.

## Tech Stack

- **Framework**: Next.js 16
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Fonts**: Outfit, Instrument Sans (via Next.js font optimization)
- **Linting**: ESLint
- **Formatting**: Prettier

## Getting Started

### Prerequisites

- Node.js (version 18 or higher)
- npm, yarn, pnpm, or bun

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd novacrust
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

### Running the Application

1. Start the development server:
   ```bash
   npm run dev
   ```

2. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

### Linting and Formatting

- Lint the code: `npm run lint`
- Format the code: `npm run format`

## Project Structure

```
novacrust/
├── app/
│   ├── components/
│   │   ├── Checkout.tsx      # Main checkout component
│   │   ├── EthAddress.tsx    # ETH address input/display screen
│   │   └── Success.tsx       # Success confirmation screen
│   ├── assets/
│   │   ├── icons/            # SVG icons
│   │   └── logos/            # Logo images
│   ├── globals.css           # Global styles and Tailwind config
│   ├── layout.tsx            # Root layout
│   └── page.tsx              # Home page
├── public/                   # Static assets
├── package.json
├── tsconfig.json
├── next.config.ts
├── postcss.config.mjs
└── eslint.config.mjs
```

## Components Overview

- **Checkout**: Manages the state between the address input and success screens.
- **EthAddress**: Displays the ETH address, amount (100 ETH), network (ETH), and wallet type. Includes copy buttons and informational text.
- **Success**: Shows a success message, transaction ID, and a back button.

## Customization

- Update the ETH address, amount, network, and transaction ID in the respective components as needed.
- Modify colors and fonts in `globals.css`.
- Add more screens or features by extending the Checkout component's state management.

## Deployment

This app can be deployed on Vercel, Netlify, or any platform supporting Next.js. For Vercel:

1. Push your code to a Git repository.
2. Connect the repository to Vercel.
3. Deploy automatically.

## Contributing

This is an assessment project. For contributions, please follow standard practices:
- Use TypeScript for type safety.
- Run `npm run lint` and `npm run format` before committing.
- Ensure responsive design on mobile and desktop.

## License

This project is for assessment purposes only.
