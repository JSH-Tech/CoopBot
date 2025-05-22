import React from "react";
import Button from "@/components/Button";

const AddQuestion = () => {
  return (
    <div>
      <h2 className="text-xl font-medium text-center mb-6">
        Enregistrer une question-reponse
      </h2>
      <div className="flex h-[18rem] flex-col gap-4 mb-6 md:w-[30rem] md:h-[20rem]">
        {/*Champ pour saisir les questions */}
        <textarea
          className="bg-white border border-gray-300 rounded-xl shadow p-1 h-full w-full max-w-lg focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500"
          name="question-area"
          id="question-area"
          placeholder="Ecris ta question ..."
        ></textarea>

        {/*Champ pour saisir les reponses */}
        <textarea
          className="bg-white border border-gray-300 rounded-xl shadow p-1 h-full w-full max-w-lg focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500"
          name="answer-area"
          id="answer-area"
          placeholder="Ecris ta reponse ..."
        ></textarea>
      </div>
      <div className="flex justify-end">
        <Button color="success">Enregistrer</Button>
      </div>
    </div>
  );
};

export default AddQuestion;
