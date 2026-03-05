import React from "react";
import { useParams } from "react-router-dom";

const JobSearch = () => {
  const jobs = useParams();

  return (
    <div className="w-full h-screen flex items-center justify-center ">
      <h1 className="text-4xl font-bold">Job ID: {jobs.id}</h1>
    </div>
  );
};

export default JobSearch;
