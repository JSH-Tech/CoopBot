import React from 'react'
import Styles from "./EnTete.module.css"
import Image from 'next/image'
// Composant pour l'en-tête du chatbot
const EnTete = () => {
    return (
        <div className={Styles.divBotWidgetHeader}>
            <h1 style={{ marginLeft: '10px', fontWeight: "bold" }}>Chat Bot</h1>
            <Image style={{ borderRadius: "5px" }} src="/image/cite.png" width={40} height={40} alt="Logo" />
        </div>
    )
}

export default EnTete