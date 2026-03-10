import styles from './Podcasts.module.css'

import Block from './podcast_block/Block'

function Podcasts() {

    return (
        <section className={styles.podcasts_container}>
            <div className={styles.podcasts_content}>
                <h1>
                    Aulas
                </h1>

                <hr />

                <ul className={styles.podcast_list}>
                    <Block titulo='1 Episódio - Projeto de vida'
                        sinopse='No primeiro episódio, conhecemos o Mateus Sena, um jovem que protagoniza uma luta para se descobrir e desenvolver sua trajetória no mercado de trabalho. Para conseguir dar início a sua jornada, ele encontra um método de organizar a sua vida profissional: o projeto de vida.' 
                        link='https://www.youtube.com/embed/SrgwFncFLmY?si=r7ZkYsU2ilEbv4Ca' />

                    <Block titulo='2 Episódio - Educação financeira'
                        sinopse='Não se trata apenas de "poupar", mas de dar um propósito ao seu suado salário. Por falta de planejamento, Mateus acaba gastando todo o dinheiro de forma impulsiva, o que serve de gatilho para aprendermos sobre gestão de recursos.'
                        link='https://www.youtube.com/embed/Sc0Z4CUUZqY?si=-r7JEd-KAi-BEo0K' />
                    <Block titulo='3 Episódio - Inteligência emocional'
                        sinopse='Em Breve...'
                        link='https://www.youtube.com/mbed/RuX6Rnv4Svk' />
                    <Block titulo='4 Episódio - Direitos e deveres do CLT'
                        sinopse='Em Breve...'
                        link='https://www.youtube.com/ebed/RuX6Rnv4Svk' />
                    <Block titulo='5 Episódio - Empreendedorismo'
                        sinopse='Em Breve...'
                        link='https://www.youtube.com/emed/RuX6Rnv4Svk' />
                    <Block titulo='6 Episódio - PJ, PF ou MEI'
                        sinopse='Em Breve...'
                        link='https://www.youtube.com/emed/RuX6Rnv4Svk' />
                    <Block titulo='7 Episódio - Plano de carreira'
                        sinopse='Em Breve...'
                        link='https://www.youtube.com/embd/RuX6Rnv4Svk' />
                </ul>
            </div>
        </section>
    )
}

export default Podcasts