import React from 'react'
import Styles from "./Formulaire.module.css"
const Formulaire = () => {
  return (
        
        <div className={Styles.divBotWidgetForm}>
            {/* Formulaire du contenu pour renseigner des information facultative*/}
                <h3 className={Styles.titreFormulaire}>Formulaire</h3>
                <form>
                    <input type="text" id="name" name="name" placeholder="Nom complet" />
                    <input type="text" id="session" name="session" placeholder="Session" />
                    <input type="text" id="programme" name="programme" placeholder="Programme" />
                    <input type="email" id="email" name="email" placeholder="Courriel" />
                    <div className={Styles.divBotWidgetFormButton}>
                        <button className={Styles.buttonIgnorer} type="reset">Ignorer</button>
                        <button className={Styles.buttonValider} type="submit">Envoyer</button>
                    </div>

                </form>
         </div>
  )
}

export default Formulaire