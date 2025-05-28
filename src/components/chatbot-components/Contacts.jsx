import React from "react";

const contactsList = [
  {
    title: "Bureau COOP",
    name: "Centre de services aux étudiants",
    email: "coop@lacitec.on.ca",
    phone: "613-742-2483",
    poste: "2483",
  },
  {
    title: "Support technique",
    name: "Centre d'aide",
    email: "support@lacitec.on.ca",
    phone: "613-742-2421",
    poste: "2421",
  },
];

const Contacts = () => {
  return (
    <div className="flex flex-col p-2 rounded-lg border gap-4 border-gray-300">
      <p className="text-xl text-center font-medium">📞 Contacts importants</p>
      <div className="flex flex-col gap-4">
        {contactsList.map((contact, index) => (
          <div
            key={index}
            className="flex flex-col gap-1 p-3 bg-gray-50 rounded-lg"
          >
            <h3 className="font-medium text-lg text-gray-800">
              {contact.title}
            </h3>
            <p className="text-gray-700">{contact.name}</p>
            <a
              href={`mailto:${contact.email}`}
              className="text-blue-600 hover:underline"
            >
              {contact.email}
            </a>
            <p className="text-gray-700">
              Tél: {contact.phone}
              {contact.poste && (
                <span className="text-gray-500"> (Poste {contact.poste})</span>
              )}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Contacts;
