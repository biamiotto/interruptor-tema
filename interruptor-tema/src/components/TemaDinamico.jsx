import styles from './TemaDinamico.module.css';

function TemaDinamico({ modoEscuro, alternarTema }) {
    return (
        <div
            className={`${styles.containerBase} ${
                modoEscuro ? styles.containerDark : styles.containerLight
            }`}>
            <div className={styles.card}>
                <h1>{modoEscuro ? 'Boa Noite! 🌙' : 'Bom Dia! ☀️'}</h1>

                <p>Clique no botão abaixo para alterar o tema da aplicação.</p>

                <button onClick={alternarTema} className={styles.botao}>
                    Mudar para o Modo {modoEscuro ? 'Claro' : 'Escuro'}
                </button>
            </div>
        </div>
    );
}

export default TemaDinamico;
