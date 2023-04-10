import React, { useState } from "react";
import {API_TOKEN} from "../firebase-config";
import {CircularIndeterminate} from "../loadinganimation";
import DownloadIcon from '@mui/icons-material/Download';
import ShareIcon from '@mui/icons-material/Share';
import {useAuthState} from "react-firebase-hooks/auth";
import {Auth, db, storage} from "../firebase-config";
import {collection, addDoc} from "firebase/firestore";
import {getDownloadURL,ref, uploadBytes} from "firebase/storage";
import {v4} from "uuid";

const ImageGenerationForm = () => {
  const [loading, setLoading] = useState(false);
  const [output, setOutput] = useState(null);
  const [prompt, setPrompt] = useState(null);
  const [imageFile, setImageFile]= useState(null);

  const [user] = useAuthState(Auth);
  const postRef = collection(db, "post");  //import post from firebase

  const uploadImage = async () =>{
    if(imageFile !== null){
      const imageRef = ref(storage, `images/${imageFile.name + v4()}`)
      uploadBytes(imageRef, imageFile)
      .then(()=>{
        getDownloadURL(imageRef)
        .then((url)=>{
          if(prompt !== ""){
            addDoc(postRef, {
              prompt: prompt,
              image: url,
              user: user.displayName,
              logo: user.photoURL,
            })
            .then(res=>alert("posted"))
            .catch(err=>console.log(err))
          }
        })
      })
      .catch(err=>console.log(err))
    }

  }

 

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);

   // const input = event.target.elements.input.value;
    const response = await fetch(
      "https://api-inference.huggingface.co/models/stabilityai/stable-diffusion-2-1",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${API_TOKEN}`,
        },
        body: JSON.stringify({ inputs: prompt }),
      }
    );

    if (!response.ok) {
      throw new Error("Failed to generate image");
    }

    const blob = await response.blob();
    setOutput(URL.createObjectURL(blob));
    setImageFile(new File([blob], "art.png", { type: "image/png" }));
    setLoading(false);
  };

  const downloadImage = ()=>{

    const link = document.createElement("a");
    link.href = output
    link.download = "art.png"
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (<div className="container imageGen al-c mt-3">
    <h3>What do you want to generate?</h3>   
    <form className="generate-form" onSubmit={handleSubmit}>
      <input type="text" name="input" placeholder="type your prompt here..." onChange={(e)=>setPrompt(e.target.value)}/>
      <button type="submit" className="button">Generate</button>
    </form>
    <div>
    {loading && <div className="loading"><CircularIndeterminate/></div>}
    {!loading && output && (
      <div className="result-image">
        <img src={output} alt="art"  />
        <div className="action">
          <button onClick={downloadImage}><DownloadIcon/> </button>
          <button><ShareIcon/> </button>

        </div>
      </div>
    )}
    </div>

    </div>);
  
};

export default ImageGenerationForm;