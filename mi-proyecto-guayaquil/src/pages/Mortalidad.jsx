export default function Mortalidad() {
  return (
    <div style={{ padding: '20px' }}>
      <h1>📉 comparacion de defunciones por sexo 2023-2024</h1>
      <p>El decremento de muertes en hombres es de 170 es decir, un 0,3% menos; para las mujeres
el incremento de las muertes es de 649, es decir, un 1,7% más con respecto al 2023</p>
     <table border="1" style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ background: '#eee' }}>
            <th>Sexo</th>
            <th>2023</th>
            <th>2024</th>
            <th>incremento o decremento</th>
            <th>Variación</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Hombre</td>
            <td>51,773</td>
            <td>51,603</td>
            <td>-170</td>
            <td class="alta">-0,3%</td>
          </tr>
          <tr>
            <td>Mujer</td>
            <td>32,295</td>
            <td>37,944</td>
            <td>649</td>
            <td class="baja">81,7%</td>
          </tr>
          <tr>
            <td>total</td>
            <td>89,068</td>
            <td>89,547</td>
            <td>479</td>
            <td class="baja">0,5%</td>
          </tr>
        </tbody>
      </table>
      <p class="nota">Nota: La comparación de las defunciones es la diferencia entre defunciones registradas en 2024 y 2023.</p>
      <footer>
        <p>&copy; noticias alcaldia de Guayaquil</p>
      </footer>
    </div>
  );
}