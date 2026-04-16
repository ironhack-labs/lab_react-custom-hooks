import { useFetch } from '../hooks/useFetch';

// Componente que muestra los gists de un usuario concreto de GitHub.
function UserGists() {
  // En este ejercicio, el nombre de usuario está fijado.
  const username = 'gaearon';
  // Reutilizamos el mismo hook, pero con una URL distinta.
  const { data: gists, loading, error } = useFetch(`https://api.github.com/users/${username}/gists`);

  // El estado de carga va primero.
  if (loading) return <p>Loading {username}'s gists...</p>;
  // Después va el estado de error.
  if (error) return <p>Error fetching gists: {error.message}</p>;

  return (
    <div>
      <h2>{username}'s Gists</h2>
      <ul>
        {/* Pintamos cada gist como un enlace. */}
        {gists?.map((gist) => (
          <li key={gist.id}>
            <a href={gist.html_url} target="_blank" rel="noopener noreferrer">
              {/* Siempre mostramos algo legible aunque no haya descripción. */}
              {gist.description || 'No description'}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default UserGists;
