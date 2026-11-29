import {createContext,useContext,useEffect,useState} from "react";
import {api} from "./api.js";
const AuthContext=createContext(null);
const KEY="portfolio-a3-token";
export function AuthProvider({children}) {
  const [token,setToken]=useState(()=>sessionStorage.getItem(KEY)||"");
  const [user,setUser]=useState(null);
  const [loading,setLoading]=useState(Boolean(token));
  useEffect(()=>{
    let active=true;
    if(!token){setUser(null);setLoading(false);return;}
    setLoading(true);
    api("/auth/me",{token}).then(u=>{if(active)setUser(u);}).catch(()=>{if(active){sessionStorage.removeItem(KEY);setToken("");setUser(null);}}).finally(()=>{if(active)setLoading(false);});
    return ()=>{active=false;};
  },[token]);
  async function signin(values){const data=await api("/auth/signin",{method:"POST",body:values});sessionStorage.setItem(KEY,data.token);setUser(data.user);setToken(data.token);return data.user;}
  async function signout(){try{if(token)await api("/auth/signout",{token});}finally{sessionStorage.removeItem(KEY);setToken("");setUser(null);}}
  return <AuthContext.Provider value={{token,user,loading,signin,signout,isAdmin:user?.role==="admin"}}>{children}</AuthContext.Provider>;
}
export const useAuth=()=>useContext(AuthContext);
