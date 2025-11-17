import {useEffect, useState} from 'react'
import Loader from "./Loader"


export default function Content({post,age}){

  //send a request to an api to get post data
const  [posts, setPosts] = useState([]);

//showing loader
const  [loading, setLoading] = useState(true);

//show werror message
const  [error, setError] = useState(false);

useEffect(function(){
  sendRequestToApi(); 
}, [])

function sendRequestToApi(){
  const url = 'https://jsonplaceholder.typicode.com/posts';
  fetch(url)
  .then(function(response){
      return response.json();
  })
  .then(function(data){
    setPosts(data)
    setLoading(false)
    setError(false)
    console.log(data)
  })
  .catch(function(error){
    setPosts()
    setLoading(false)
    setError(true)
    console.log(error)
  })
}

    return (
        <div className="container px-4 px-lg-2">
  <div className="row gx-4 gx-lg-5 justify-content-center">
    <div className="col-md-10">

      {
        loading && <Loader/>

      }

      {
        !loading && posts.length > 0 && posts.map((po) => {
          return (
            <div key={po.id} >
              <div className="post-preview">
              <a href="post.html">
                <h2 className="post-title">
                  {po.title}
                </h2>
                <h3 className="post-subtitle">
                  {po.body}
                </h3>
              </a>
              <p className="post-meta">
                Posted by
                <a href="#!">{po.userId}</a>
                on September 24, 2023
              </p>
            </div>
            </div>
          )
        })
      }

      
    </div>
  </div>
</div>

    )
}