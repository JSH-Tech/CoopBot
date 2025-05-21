import React from 'react'
import Styles from "./LeBot.module.css"
import EnTete from './enTete/EnTete'
import LaBanniere from './banniere/LaBanniere'
import Formulaire from './formulaire/Formulaire'
import LeBulleUtilisateur from './bulleUtilisateur/LeBulleUtilisateur'
import LeBulleBot from './bulleBot/LeBulleBot'
import ChampDeSaisie from './champSaisie/ChampDeSaisie'
import Contactgenerique from './contactGenerique/contactgenerique'

const LeBot = () => {
    return (
        //Creer un composant bot pour afficher le widget du chatbot
        <div className={Styles.divBotWidget}>
            <EnTete />
            <LaBanniere />
            <Formulaire />
            <LeBulleUtilisateur />
            <LeBulleBot />
            <Contactgenerique />
            <ChampDeSaisie />
        </div>
    )
}

export default LeBot