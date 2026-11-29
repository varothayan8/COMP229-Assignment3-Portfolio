import {useState} from "react";
import {Link,useNavigate,useLocation} from "react-router-dom";
import {api} from "../api.js";
import {useAuth} from "../AuthContext.jsx";
export default function AuthPage({signup=false}){
 const [values,setValues]=useState({name:"",email:"",password:""}),[error,setError]=useState(""),[busy,setBusy]=useState(false);
 const {signin}=useAuth(); const nav=useNavigate(); const location=useLocation();
 async function submit(e){e.preventDefault();setBusy(true);setError("");try{
  if(signup) {await api("/api/users",{method:"POST",body:values});nav("/signin",{state:{registered:true}});}
  else {await signin({email:values.email,password:values.password});nav("/dashboard");}
 }catch(err){setError(err.message);}finally{setBusy(false);}}
 return <main className="container section"><section className="glass a3-auth"><h1>{signup?"Create an account":"Sign in"}</h1><p>{signup?"New accounts have read-only access.":"Sign in to view or manage portfolio records."}</p>{!signup&&location.state?.registered&&<p className="a3-success" role="status">Account created. Please sign in.</p>}<form onSubmit={submit} className="a3-form">
 { (signup?["name","email","password"]:["email","password"]).map(k=><label key={k}>{k[0].toUpperCase()+k.slice(1)}<input name={k} type={k==="password"?"password":k==="email"?"email":"text"} value={values[k]} onChange={e=>setValues(v=>({...v,[k]:e.target.value}))} required minLength={k==="password"&&signup?6:undefined} autoComplete={k==="password"?(signup?"new-password":"current-password"):k}/></label>)}
 {error&&<p className="field__error" role="alert">{error}</p>}<button className="a3-primary" disabled={busy}>{busy?"Please wait…":signup?"Sign up":"Sign in"}</button></form><p>{signup?<Link to="/signin">Already registered? Sign in</Link>:<Link to="/signup">New user? Sign up</Link>}</p></section></main>;
}
