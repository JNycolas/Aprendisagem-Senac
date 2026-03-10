import styles from './Block.module.css'

function Block({ link, titulo, sinopse }) {

    return (
        <section className={styles.block_container}>
            <div className={styles.block_content}>
                <div className={styles.block_text}>
                    <h2>
                        {titulo}
                    </h2>
                    <p>
                        {sinopse}
                    </p>
                    <div className={styles.block_buttons}>
                    <a href='https://drive.google.com/file/d/1v9Pj3wML28m0n2xkZXiQh_mbwOlhYtDF/view?usp=sharing' target="_blank">
                        <i class="bi bi-book"></i>  Conteúdo
                    </a>
                    <a>
                       <i class="bi bi-clipboard2-check"></i> Atividade
                    </a>   
                    </div>
                </div>
                <div className={styles.block_play}>
                    <iframe width="560" height="315" 
                    src={link} 
                    title="YouTube video player" frameborder="0" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                    referrerpolicy="strict-origin-when-cross-origin" allowfullscreen>
                    </iframe>
                </div>
            </div>
        </section>
    )
}

export default Block