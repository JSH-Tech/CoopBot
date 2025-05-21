import React from 'react'
import Styles from "./LaBanniere.module.css"
import Image from 'next/image'
//Creer un composant bot pour afficher la banniere du chatbot
const LaBanniere = () => {
  return (
            <div className={Styles.divBotWidgetContent}>
                <h3 style={{fontWeight:"bold"}}>Bienvenue !</h3>
                <div className={Styles.divBaniere}>
                    <Image style={{borderRadius:"22px"}} src="/image/banniere.png" width={270} height={270} alt="image robot" />
                </div>
            </div>
  )
}

export default LaBanniere