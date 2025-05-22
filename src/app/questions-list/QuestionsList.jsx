"use client";
import React, { useState } from "react";
import QuestionResponseBar from "@/components/moderator/QuestionResponseBar";
import Link from "next/link";

const QuestionsList = () => {
  const [questions, setQuestions] = useState([1, 2, 3, 4]);

  return (
    <div className="bg-white border border-gray-300 rounded-xl shadow p-5 w-full max-w-lg">
      <div className="flex justify-between items-center mb-4">
        <p>Liste des questions reponses</p>
        <Link
          href={"/add-question"}
          className="flex gap-2 items-center p-2 rounded-2xl border-1 border-gray-300 bg-white"
          onMouseOver={(e) => {
            e.currentTarget.classList.remove("border-gray-300");
            e.currentTarget.classList.add("shadow-lg");
            e.currentTarget.classList.add("transition");
            e.currentTarget.classList.add("border-green-500");
          }}
          onMouseOut={(e) => {
            e.currentTarget.classList.add("border-gray-300");
            e.currentTarget.classList.remove("shadow-lg");
            e.currentTarget.classList.remove("transition");
            e.currentTarget.classList.remove("border-green-500");
          }}
        >
          <span>Ajouter</span>
          <span className="flex justify-center items-center text-2xl h-[2rem] w-[2rem] rounded-full bg-green-600 text-white">
            +
          </span>
        </Link>
      </div>
      <div className="flex flex-col gap-4">
        {questions.map((question, index) => (
          <QuestionResponseBar
            key={index}
            question={`Question ${index + 1}`}
            index={index}
          />
        ))}
      </div>
    </div>
  );
};

export default QuestionsList;
