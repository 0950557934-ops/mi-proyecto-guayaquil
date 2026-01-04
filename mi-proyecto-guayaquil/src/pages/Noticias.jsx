
export default function Noticias() {
  return (
    <main style={{ padding: '20px', backgroundColor: '#f9f9f9' }}>
      <h1 className="titulo-principal">📰 Últimas Novedades de Guayaquil</h1>
      
      <article className="noticia-card" style={{ 
        backgroundColor: 'white', 
        borderLeft: '5px solid #e67e22', 
        padding: '20px',
        marginBottom: '20px',
        boxShadow: '0 2px 5px rgba(0,0,0,0.1)' 
      }}>
        <h2 style={{ color: '#e67e22' }}>Nuevo proceso de chatarrización de vehículos en Guayaquil: 1.906 autos en el listado y 10 días de plazo a propietarios para retirarlos</h2>
        <p className="fecha">Publicado el: 2 de diciembre, 2025 - 17h15</p>
        <p>La Agencia de Tránsito y Movilidad (ATM) anunció un nuevo proceso de chatarrización de vehículos que han permanecido más de tres años en los centros de retención de la entidad. Este sería el tercero que se realiza en cumplimiento de lo establecido en la Ley de Transporte.

La entidad detalló que 1.906 vehículos ingresarán a este proceso. De esta cifra, el 76 % corresponde a motos, 20 % a tricimotos y el resto a carros.</p>
        <a href="#" className="leer-mas">Más información</a>
    </article>
      <article className="noticia-card" style={{ 
        backgroundColor: 'white', 
        borderLeft: '5px solid #e67e22', 
        padding: '20px',
        marginBottom: '20px',
        boxShadow: '0 2px 5px rgba(0,0,0,0.1)' 
      }}></article>
      <h2 style={{ color: '#e67e22' }}>Universidad de las Artes escoge a nuevas autoridades para el periodo 2026-2030</h2>
        <p className="fecha">Publicado el:2 de diciembre, 2025 - 18h35</p>
        <p>Durante este martes, 2 de diciembre, la comunidad de la Universidad de las Artes celebró un proceso electoral para la elección de las máximas autoridades.

En la jornada cívica se escogió a los miembros de la comunidad universitaria que ocuparán los cargos de rector, vicerrector académico y vicerrector de posgrado e investigación en artes para los próximos cinco años.

Para ello, profesores e investigadores titulares, los estudiantes regulares matriculados a partir del segundo año de su carrera y los trabajadores titulares, de conformidad con las leyes y regulaciones vigentes, estaban acreditados para ejercer su derecho al voto.</p>
        <a href="#" className="leer-mas">Más información</a>
    <footer>
        <p>&copy; noticias alcaldia de Guayaquil</p>
    </footer>
    </main>
  );
}