export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div style={{maxWidth: 960, margin: '40px auto', fontFamily: 'system-ui'}}>
          <h1>ResumeAI</h1>
          {children}
        </div>
      </body>
    </html>
  );
}
