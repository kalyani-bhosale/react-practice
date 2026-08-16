import { useState } from 'react'
import keycloak from "./keycloak";
// import './App.css'

function App() {
      const [loggedIn, setLoggedIn]=useState(false)
      const login = async()=>{
        try{
          const authenticated=await keycloak.init({
            onLoad:"login-required"
          });
          setLoggedIn(authenticated);
        }
        catch(error){
          console.error("Keycloak login failed:",error);
        };
        
}
return(
  <div>
    <h1>Welcome to SkillSync</h1>
    {
      !loggedIn?(<button onClick={login}>Login</button>):(<h2>Welcome you are logged in.</h2>)
    }
  </div>
);
}


export default App;
