import { useFetch } from '../hooks/useFetch';

// Componente que muestra la lista de gists públicos de GitHub.
function PublicGists() {
  // El hook nos da los datos de la API y el estado de la petición.
  const { data: gists, loading, error } = useFetch('https://api.github.com/gists/public');

  // Primero gestionamos el estado de carga.
  if (loading) return <p>Loading public gists...</p>;
  // Después gestionamos el estado de error.
  if (error) return <p>Error fetching gists: {error.message}</p>;

  return (
    <div>
      <h2>Public Gists</h2>
      <ul>
        {/* Recorremos la lista solo cuando gists existe. */}
        {gists?.map((gist) => (
          <li key={gist.id}>
            <a href={gist.html_url} target="_blank" rel="noopener noreferrer">
              {/* Si no hay descripción, mostramos un texto alternativo. */}
              {gist.description || 'No description'}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default PublicGists;
