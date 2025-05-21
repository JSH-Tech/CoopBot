import React from 'react'
import Styles from "./LeBulleBot.module.css"
import Image from 'next/image'
//Creer un composant bulle bot pour afficher le message du bot
const LeBulleBot = () => {
    return (
        <div className={Styles.divBulleDiscussBot}>
            <Image style={{borderRadius:"20px"}} width={50} height={50} src={"/image/bot.jpg"} alt='Avatar Bot' />
            <textarea name="" id="" placeholder='Ton message' />
        </div>
    )
}

export default LeBulleBot