export default function Navbar() {
  return (
    <nav style={{ 
      backgroundColor: '#2c3e50',
      padding: '15px', 
      display: 'flex', 
      justifyContent: 'center', 
      gap: '20px' 
    }}>
      <a href="/" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>Noticias</a>
      <span style={{ color: 'white' }}>|</span>
      <a href="/mortalidad" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>Mortalidad</a>
    </nav>
  );
}