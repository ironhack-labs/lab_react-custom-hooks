// Componente principal de la app que muestra ambas listas de gists.
import PublicGists from './components/PublicGists';
import UserGists from './components/UserGists';

function App() {
  return (
    <div>
      <h1>React Custom Hooks Lab</h1>
      <PublicGists />
      <hr />
      <UserGists />
    </div>
  );
}

export default App;
