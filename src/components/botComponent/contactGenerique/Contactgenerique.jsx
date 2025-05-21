import React from 'react'
import Styles from "./ContactGenerique.module.css"
const Contactgenerique = () => {
    //Creer un composant contact generique pour afficher les informations de contact
  return (
    <div className={Styles.divContactGenerique}>
    <p style={{textAlign:"center"}}>☎️Liste de personne a contacté</p>
    <p>
        Nom:nom
        <br />
        Email:email
        <br />
        Téléphone:telephone
    </p>
</div>
  )
}

export default Contactgenerique