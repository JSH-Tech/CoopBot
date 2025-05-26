import React from "react";

const Contacts = () => {
  return (
    <div className="flex flex-col p-2 rounded-lg border gap-4 border-gray-300">
      <p className="text-xl text-center">☎️Liste de personnes à contacter</p>
      <div className="flex flex-col justify-center gap-2 text-sm">
        <p><strong>Service :</strong> Service de placement en emploi</p>
        <p><strong>📍Local :</strong> B1015</p>
        <p><strong>📧Email :</strong> emploi-coop@collegelacite.ca</p>
        <p><strong>📞Téléphone :</strong> 613 742-2483, poste 2477</p>
        <p><strong>📠 Fax :</strong> 613 742-2474</p>
      </div>
    </div>
  );
};

export default Contacts;
