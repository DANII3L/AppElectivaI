import TableList from '../components/TableList';
import { useEffect, useState } from 'react';
import { type TableColumn } from '../types/TableColumn';
import { type Ciudad } from '../types/Ciudad';
import { getCiudades, getClima } from '../api/apiService';

// Estado para ciudades cargadas desde API
const Index = () => {
  const [ciudades, setCiudades] = useState<Ciudad[]>([]);
  const [cargando, setCargando] = useState<boolean>(true);
  const [error, setError] = useState<string>('');
  
  // Metodo para obtener las ciudades y el clima de cada ciudad
  useEffect(() => {
    // Estado de cargando a true
    setCargando(true);
    // Obtener las ciudades
    getCiudades()
      .then(async (lista) => {
        // Para cada ciudad con coordenadas, obtener clima actual metodo async para mapear los valores de ciudad con api meteo de cada ciudad
        const actualizadas = await Promise.all(
          lista.map(async (c) => {
            if (c.lat !== undefined && c.lon !== undefined) {
              const temp = await getClima(c.lat, c.lon).catch((e) => setError(String(e?.message || e)));
              return { ...c, temperaturaC: temp } as Ciudad;
            }
            return c;
          })
        );
        setCiudades(actualizadas);
      })
      .catch((e) => setError(String(e?.message || e)))
      .finally(() => setCargando(false));
  }, []);

  const columnas: TableColumn<Ciudad>[] = [
    { key: 'id', header: 'ID' },
    { key: 'city', header: 'Ciudad' },
    { key: 'pais', header: 'País' },
    { key: 'poblacion', header: 'Población'},
    { key: 'temperaturaC', header: 'Clima' },
  ];

  if (cargando) return <div className="container-fluid py-3">Cargando...</div>;
  if (error) return <div className="container-fluid py-3 text-danger">{error}</div>;

  return (
    <TableList<Ciudad> data={ciudades} columns={columnas} />
  )
}

export default Index;