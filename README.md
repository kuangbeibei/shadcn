## Getting Started

The app is initialized shadcn/ui by running the following command:

```bash
npx shadcn@latest init
```

Unlike libraries where you install everything at once, with shadcn, you add components as you need them. This keeps your bundle size tiny.
eg.

```bash
npx shadcn-ui@latest add button
```

This will create a new folder: components/ui/button.tsx.

Then, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## shadcn MCP Server

By running this command:

```base
npx shadcn@latest mcp init --client vscode
```

It will do the following:
- ✔ Configuring MCP server in the vscode(.vscode/mcp.json).
- ✔ Installing dependencies.

Don't forget to add registry in the components.json.

And finally, go to .vscode/mcp.json to start.

----
This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
