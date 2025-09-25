import { useFetch } from '../hooks/useFetch';

export default function PublicGists() {
  const { data: gists = [], loading, error } =
    useFetch('https://api.github.com/gists/public');

  if (loading) return <p>Loading public gists...</p>;
  if (error)   return <p>Error fetching gists: {error.message}</p>;

  return (
    <div>
      <h2>Public Gists</h2>
      <ul>
        {gists.map(g => (
          <li key={g.id}>
            <a href={g.html_url} target="_blank" rel="noopener noreferrer">
              {g.description || 'No description'}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
