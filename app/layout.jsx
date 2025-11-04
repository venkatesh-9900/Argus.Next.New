import './globals.css';

export const metadata = {
  title: 'Argus Intelligence',
  description: 'The best way to build intelligence.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

