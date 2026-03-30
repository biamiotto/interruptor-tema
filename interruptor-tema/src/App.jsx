import { useState } from 'react';
import TemaDinamico from './components/TemaDinamico';
import styles from './App.module.css';

function App() {
    const [modoEscuro, setModoEscuro] = useState(false);

    const alternarTema = () => {
        setModoEscuro(!modoEscuro);
    };

    return (
        <div
            className={styles.appWrapper}
            style={{
                backgroundColor: modoEscuro ? '#1a1a1a' : '#ffffff',
                color: modoEscuro ? '#f5f5f5' : '#000000',
                transition: '0.4s',
            }}>
            <header className={styles.topBar}>
                <h1>Configurações de Interface</h1>
            </header>

            <main className={styles.conteudoPrincipal}>
                <TemaDinamico modoEscuro={modoEscuro} alternarTema={alternarTema} />
            </main>

            <footer className={styles.rodape}>
                <p>Prática de React: Hooks e Estilização Condicional</p>
            </footer>
        </div>
    );
}

export default App;
