import "../index.css";
import { X, NotebookPen } from "lucide-react";

export const Crad = (jobOpening) => {
  
 
  return (
    <>

    <div className="Card-1">
      <div className="Card-top">
        <div className="card-image">
          <img src={jobOpening.brandLogo} alt={jobOpening.companyName} />
        </div>
        <button onClick={jobOpening.onDelete}>
          Remove 
          <X size={30} color="black" />
          
        </button>
        <button onClick={jobOpening.onEdit}>
          Edit 
          <NotebookPen size={15} strokeWidth={0.75} />
          
        </button>
      </div>
      <div className="Card-middle">
        <h1>
          {jobOpening.companyName}
          <span>{jobOpening.datePosted}</span>
        </h1>
        <h2>{jobOpening.post}</h2>
        <div className="Tags-box">
          <p>{jobOpening.tag1} </p>
          <p>{jobOpening.tag2} </p>
        </div>
      </div>

      <div className="Card-bottom">
        <h1 className="price">
          {jobOpening.pay} <spam> {jobOpening.location} </spam>
        </h1>
        <button className="buy-button">Apply Now</button>
      </div>
    </div>
   </> 
  );
};
export default Crad;
