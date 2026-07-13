export default function Home() {
  return (
    <main style={{
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100vh',
      fontFamily: 'sans-serif',
    }}>
      <h1>AI Investment Command Center</h1>
      <p>Version 8.0.0</p>
      <p>AI-powered investment analysis platform</p>
      <p style={{ marginTop: '2rem', fontSize: '0.9rem', color: '#666' }}>
        Deployed with Vercel
      </p>
    </main>
  )
}
