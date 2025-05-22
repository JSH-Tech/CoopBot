import React from "react";

const Contacts = () => {
  //Creer un composant contact generique pour afficher les informations de contact
  return (
    <div className="flex flex-col p-2 rounded-lg border gap-4 border-gray-300">
      <p className="text-xl text-center">☎️Liste de personne a contacté</p>
      <div className="flex flex-col justify-center gap-2">
        <p className="">Nom: nom</p>
        <p className="">Email: email</p>
        <p className="">Téléphone: telephone</p>
      </div>
    </div>
  );
};

export default Contacts;
