import React from 'react'
import Styles from "./ChampsDeSaisie.module.css"
import Image from 'next/image'
const ChampDeSaisie = () => {
    //Creer un composant champ de saisie pour envoyer le message
    return (
        <div className={Styles.divZoneSaisieBot}>
            <textarea type="text" name="" id="" placeholder='Ecris ta question' />
            <button type="submit"><Image width={40} height={40} alt='Fleche envoyer' src={"/image/arrowEnvoyer.png"} /></button>
        </div>
    )
}

export default ChampDeSaisie