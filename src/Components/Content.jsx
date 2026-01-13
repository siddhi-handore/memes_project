import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Loader from './Loader'

const Content = () => {
  const [meme, setMeme] = useState('')
  const [loading, setLoading] = useState(false);

  const getData = async ()=>{
    if (loading) return; 
    setLoading(true);
    try{
      const response = await axios.get('https://meme-api.com/gimme/1')
      setMeme(response.data.memes[0].url)
    }catch(err){
      console.log(err)
    }
    finally {
    setLoading(false);
  }
  }
   useEffect(() => {
    getData();
  }, []);

  return (
    <div className="main-content">
        <div className='card'>
            <div className="meme">
               {loading ? (
                <Loader/>
                  ) : (
                    meme && <img src={meme} alt="meme" />
                  )}
            </div>
            <div className="extra">
                <div className="like">
                  <img src="./heart.png" alt="heart" />
                </div>
                <div className="next-btn">
                  <button onClick={()=>{
                      getData()
                  }}>🢡</button>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Content