# BNB Client

This is the frontend application for the BNB project, built with Next.js and modern Web3 technologies.

## Tech Stack

The application utilizes the following core technologies:

- **Framework**: [Next.js](https://nextjs.org/) (React Framework)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) & [Framer Motion](https://www.framer.com/motion/) for animations
- **Web3 Integration**: 
  - [Wagmi](https://wagmi.sh/): React Hooks for Ethereum
  - [Viem](https://viem.sh/): TypeScript Interface for Ethereum
- **State Management**: [TanStack Query](https://tanstack.com/query/latest) (React Query)
- **Icons**: [Lucide React](https://lucide.dev/)

## Getting Started

To get started with the development:

1.  **Install dependencies:**

    ```bash
    npm install
    # or
    yarn install
    # or
    pnpm install
    ```

2.  **Run the development server:**

    ```bash
    npm run dev
    # or
    yarn dev
    # or
    pnpm dev
    ```

3.  **Open the application:**

    Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

- `app/`: Next.js App Router pages and layouts.
- `components/`: Reusable UI components.
- `config/`: Configuration files (e.g., Wagmi config).
- `context/`: React context providers.
- `lib/`: Utility functions and libraries.
- `public/`: Static assets.

## Learn More

To learn more about the technologies used in this project, check out the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Wagmi Documentation](https://wagmi.sh/) - learn about Wagmi hooks.
- [Tailwind CSS Documentation](https://tailwindcss.com/docs) - learn about utility-first CSS.
