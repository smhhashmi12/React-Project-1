import React, { useState } from "react";
import Crad from "./Crad";

const CardDataForm = () => {
  const [companyName, setCompanyName] = useState("");
  const [brandLogo, setBrandLogo] = useState("");
  const [datePosted, setDatePosted] = useState("");
  const [post, setPost] = useState("");
  const [tag1, setTag1] = useState("");
  const [tag2, setTag2] = useState("");
  const [pay, setPay] = useState("");
  const [location, setLocation] = useState("");

  const [cardData, setCardData] = useState([]);
  const [editIndex, setEditIndex] = useState(-1);
  //editIndex ek state variable hai jo currently edit ho rahe card ke index ko track karta hai. Jab editIndex -1 hota hai, iska matlab hai ki koi card edit nahi ho raha hai, aur form add mode mein hota hai. Jab editIndex kisi valid index par set hota hai, iska matlab hai ki us index par jo card data hai, usse form ke fields mein populate kiya jata hai, aur form update mode mein chala jata hai. Jab form submit hota hai, tab handleSubmit function check karta hai ki editIndex -1 hai ya nahi, aur accordingly cardData state ko update karta hai.

  const resetForm = () => {
    setCompanyName("");
    setBrandLogo("");
    setDatePosted("")
    setPost("");
    setTag1("");
    setTag2("");
    setPay("");
    setLocation("");
    setEditIndex(-1);
  };

  const getFormData = () => ({
    companyName,
    brandLogo,
    datePosted,
    post,
    tag1,
    tag2,
    pay,
    location,
  });
  //getFormData() ek function hai jo current form ke data ko ek object ke roop mein return karta hai. Is object mein companyName, brandLogo, datePosted, post, tag1, tag2, pay, aur location ke properties hoti hain, jinhe hum form ke state variables se set karte hain. Jab hum form submit karte hain, tab hum getFormData() function ko call karke form ke data ko ek object ke roop mein lete hain aur usse cardData state mein add ya update karte hain.

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editIndex === -1) {
      // Jab editIndex -1 hota hai, iska matlab hai ki hum ek naya card add kar rahe hain. Is case mein, hum cardData state ko update karte hain by adding the new card data (jo getFormData() se milta hai) to the existing array of cards. Hum spread operator ...prev ka use karte hain taaki purane cards ko maintain kar sakein aur uske baad naya card add kar sakein.
      setCardData((prev) => [...prev, getFormData()]);
      //iska matlab hai ki hum cardData ke purane items ko spread operator ...prev se le rahe hain aur uske baad getFormData() se naya item add kar rahe hain
    } else {
      setCardData(
        (prev) =>
          prev.map((item, index) =>
            index === editIndex ? getFormData() : item,
          ),
        //setCardData((prev) => prev.map((item, index) => (index === editIndex ? getFormData() : item)))
        //iska matlab hai ki hum cardData ke har item ko check karenge, agar current index editIndex ke barabar hai to us item ko getFormData() se replace kar denge, warna us item ko waise ka waise hi rehne denge
      );
    }

    resetForm();
    //handleSubmit() function ka purpose hai ki jab form submit hota hai, to us form ke data ko cardData state mein add ya update karna. Is function mein, hum pehle e.preventDefault() call karte hain taaki form submit hone par page reload na ho. Phir hum check karte hain ki editIndex -1 hai ya nahi. Agar editIndex -1 hai, to iska matlab hai ki hum ek naya card add kar rahe hain, isliye hum cardData state ko update karte hain by adding the new card data (jo getFormData() se milta hai) to the existing array of cards. Agar editIndex -1 nahi hai, to iska matlab hai ki hum ek existing card ko update kar rahe hain, isliye hum cardData state ko update karte hain by mapping through the existing cards and replacing the card at editIndex with the new data from getFormData(). Finally, hum resetForm() call karte hain taaki form ke fields reset ho jayein aur editIndex bhi -1 ho jaye taaki form wapas add mode mein chala jaye.
  };
  //handleSubmit() function ka purpose hai ki jab form submit hota hai, to us form ke data ko cardData state mein add ya update karna. Is function mein, hum pehle e.preventDefault() call karte hain taaki form submit hone par page reload na ho. Phir hum check karte hain ki editIndex -1 hai ya nahi. Agar editIndex -1 hai, to iska matlab hai ki hum ek naya card add kar rahe hain, isliye hum cardData state ko update karte hain by adding the new card data (jo getFormData() se milta hai) to the existing array of cards. Agar editIndex -1 nahi hai, to iska matlab hai ki hum ek existing card ko update kar rahe hain, isliye hum cardData state ko update karte hain by mapping through the existing cards and replacing the card at editIndex with the new data from getFormData(). Finally, hum resetForm() call karte hain taaki form ke fields reset ho jayein aur editIndex bhi -1 ho jaye taaki form wapas add mode mein chala jaye.

  //deep explanation of handleSubmit() function:
  //1. e.preventDefault() - Ye line form submit hone par page reload hone se rokta hai. By default, HTML forms page ko reload kar dete hain jab submit hote hain, lekin React mein hum is behavior ko prevent karna chahte hain taaki hum apne state ko manage kar sakein bina page reload ke.
  //2. if (editIndex === -1) - Ye condition check karti hai ki editIndex -1 hai ya nahi. Agar editIndex -1 hai, to iska matlab hai ki hum ek naya card add kar rahe hain, isliye hum cardData state ko update karte hain by adding the new card data (jo getFormData() se milta hai) to the existing array of cards. Hum spread operator ...prev ka use karte hain taaki purane cards ko maintain kar sakein aur uske baad naya card add kar sakein.
  //3. else - Agar editIndex -1 nahi hai, to iska matlab hai ki hum ek existing card ko update kar rahe hain, isliye hum cardData state ko update karte hain by mapping through the existing cards and replacing the card at editIndex with the new data from getFormData(). Hum prev.map() ka use karte hain taaki hum cardData ke har item ko check kar sakein, agar current index editIndex ke barabar hai to us item ko getFormData() se replace kar denge, warna us item ko waise ka waise hi rehne denge.

  const handleDeleteClickInternal = (index) => {
    const newCardData = [...cardData];
    newCardData.splice(index, 1);
    setCardData(newCardData);
  };
  const handleUpdateClickInternal = (index) => {
    if (index < 0 || index >= cardData.length) return;
    const cardToEdit = cardData[index];
    //handleUpdateClickInternal() function ka purpose hai ki jab user kisi card ke edit button par click kare, to us card ke data ko form ke fields mein populate karna aur editIndex ko us card ke index par set karna. Is function mein, hum pehle check karte hain ki index valid hai ya nahi. Agar index valid hai, to hum cardData array se us card ka data lete hain jise edit karna hai, aur us data ko form ke state variables mein set kar dete hain. Finally, hum editIndex ko current index par set kar dete hain taaki form update mode mein chala jaye. Jab user form submit karega, tab handleSubmit function check karega ki editIndex -1 nahi hai, aur accordingly cardData state ko update karega.

    setCompanyName(cardToEdit.companyName);
    setBrandLogo(cardToEdit.brandLogo);
    setDatePosted(cardToEdit.datePosted);
    setPost(cardToEdit.post);
    setTag1(cardToEdit.tag1);
    setTag2(cardToEdit.tag2);
    setPay(cardToEdit.pay);
    setLocation(cardToEdit.location);
    setEditIndex(index);
    //handleUpdateClickInternal() function ka purpose hai ki jab user kisi card ke edit button par click kare, to us card 
  };
  //handleDeleteClickInternal() function ka purpose hai ki jab user kisi card ke delete button par click kare, to us card ko cardData state se remove karna. Is function mein, hum pehle cardData array ka ek copy banate hain using the spread operator [...cardData], taaki hum original state ko directly mutate na karein. Phir hum splice() method ka use karte hain taaki specified index par se ek item remove kar sakein. Finally, hum setCardData() call karte hain taaki updated array ke saath state ko update kar sakein, jisse UI automatically re-render ho jayega aur deleted card screen se chala jayega.

  //deep explanation of handleUpdateClickInternal() function:
  //1. if (index < 0 || index >= cardData.length) return; - Ye line check karti hai ki provided index valid hai ya nahi. Agar index negative hai ya cardData array ke length se bada hai, to function return kar deta hai bina kuch kiye, taaki hum out-of-bounds error se bach sakein.
  //2. const cardToEdit = cardData[index]; - Ye line cardData array se us card ka data le rahi hai jise edit karna hai, using the provided index.


  return (
    <>
      <div className="flex justify-center w-full h-[calc(100vh-50px)] ">
        <div className="w-full pr-5 ">
          <div className="card-container">
            {cardData?.map((elem, index) => {
              return (
                <div key={index}>
                  <Crad
                    companyName={elem.companyName}
                    brandLogo={elem.brandLogo}
                    datePosted={elem.datePosted}
                    post={elem.post}
                    tag1={elem.tag1}
                    tag2={elem.tag2}
                    pay={elem.pay}
                    location={elem.location}
                    onDelete={() => handleDeleteClickInternal(index)}
                    onEdit={() => handleUpdateClickInternal(index)}
                  />
                </div>
              );
            })}
          </div>
        </div>

        <div className="w-full flex flex-col items-center ">
          <form
            onSubmit={handleSubmit}
            className="md:w-96 w-80 flex flex-col items-center justify-center"
          >
            <h2 className="text-4xl text-gray-900 font-medium">
              {editIndex === -1 ? "Add Job Opening" : "Update Job Opening"}
            </h2>
            <div className="flex items-center mt-6 w-full bg-transparent border border-gray-300/60 h-12 rounded-full overflow-hidden pl-6 gap-2">
              <input
                type="text"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                placeholder="Company Name"
                className="bg-transparent text-gray-500/80 placeholder-gray-500/80 outline-none text-sm w-full h-full"
                required
              />
            </div>
            <div className="flex items-center mt-6 w-full bg-transparent border border-gray-300/60 h-12 rounded-full overflow-hidden pl-6 gap-2">
              <input
                type="url"
                value={brandLogo}
                onChange={(e) => setBrandLogo(e.target.value)}
                placeholder="Brand Logo URL"
                className="bg-transparent text-gray-500/80 placeholder-gray-500/80 outline-none text-sm w-full h-full"
                required
              />
            </div>
            <div className="flex items-center mt-6 w-full bg-transparent border border-gray-300/60 h-12 rounded-full overflow-hidden pl-6 gap-2">
              <input
                type="text"
                value={datePosted}
                onChange={(e) => setDatePosted(e.target.value)}
                placeholder="Date Posted"
                className="bg-transparent text-gray-500/80 placeholder-gray-500/80 outline-none text-sm w-full h-full"
                required
              />
            </div>
            <div className="flex items-center mt-6 w-full bg-transparent border border-gray-300/60 h-12 rounded-full overflow-hidden pl-6 gap-2">
              <input
                type="text"
                value={post}
                onChange={(e) => setPost(e.target.value)}
                placeholder="Post"
                className="bg-transparent text-gray-500/80 placeholder-gray-500/80 outline-none text-sm w-full h-full"
                required
              />
            </div>
            <div className="flex items-center  w-full  gap-2">
              <div className="flex items-center mt-6 w-full bg-transparent border border-gray-300/60 h-12 rounded-full overflow-hidden pl-6 gap-2">
                <input
                  type="text"
                  value={tag1}
                  onChange={(e) => setTag1(e.target.value)}
                  placeholder="Tag 1"
                  className="bg-transparent text-gray-500/80 placeholder-gray-500/80 outline-none text-sm w-full h-full"
                  required
                />
              </div>
              <div className="flex items-center mt-6 w-full bg-transparent border border-gray-300/60 h-12 rounded-full overflow-hidden pl-6 gap-2">
                <input
                  type="text"
                  value={tag2}
                  onChange={(e) => setTag2(e.target.value)}
                  placeholder="Tag 2"
                  className="bg-transparent text-gray-500/80 placeholder-gray-500/80 outline-none text-sm w-full h-full"
                  required
                />
              </div>
            </div>
            <div className="flex items-center  w-full  gap-2">
              <div className="flex items-center mt-6 w-full bg-transparent border border-gray-300/60 h-12 rounded-full overflow-hidden pl-6 gap-2">
                <input
                  type="text"
                  value={pay}
                  onChange={(e) => setPay(e.target.value)}
                  placeholder="Pay"
                  className="bg-transparent text-gray-500/80 placeholder-gray-500/80 outline-none text-sm w-full h-full"
                  required
                />
              </div>
              <div className="flex items-center mt-6 w-full bg-transparent border border-gray-300/60 h-12 rounded-full overflow-hidden pl-6 gap-2">
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Location"
                  className="bg-transparent text-gray-500/80 placeholder-gray-500/80 outline-none text-sm w-full h-full"
                  required
                />
              </div>
            </div>
            <div className="flex items-center  w-full  gap-2">
              <button
                type="submit"
                className="mt-8 w-full h-11 rounded-full text-white bg-indigo-500 hover:opacity-90 transition-opacity"
              >
                {editIndex === -1 ? "Add Post" : "Update Post"}
              </button>
            </div>
          </form>
        </div>
      </div>    
    </>
  );
};

export default CardDataForm;
