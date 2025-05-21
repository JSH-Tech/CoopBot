import React from 'react'
import Styles from "./LeBulleUtilisateur.module.css"
import Image from 'next/image'
const LeBulleUtilisateur = () => {
    return (
        //Creer un composant bulle utilisateur pour afficher le message de l'utilisateur
        <div className={Styles.divBulleDiscussUser}>
            <textarea name="" id="" placeholder='Ton message' />
            <Image width={40} height={40} src={"/image/avatar.png"} alt='Avatar utilisateur' />

        </div>
    )
}

export default LeBulleUtilisateur