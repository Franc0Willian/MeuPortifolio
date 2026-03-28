import styles from './styles.module.css';

function Card({ titulo, imagem, children }) {
    return (
        <div className={styles.container}>
            <img src={imagem} alt={titulo} className={styles.book} />
            <div>
                <h2 className={styles.title}>{titulo}</h2>
                
                <div className={styles.texto}>
                    {children}
                </div>

                <button className={styles.botao}>Comprar agora</button>
            </div>
        </div>
    );
}

export default Card;