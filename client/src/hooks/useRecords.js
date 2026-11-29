import {useEffect,useState} from "react";
import {api} from "../api.js";
export default function useRecords(path, token, enabled=true){
  const [rows,setRows]=useState([]),[loading,setLoading]=useState(true),[error,setError]=useState(""),[version,setVersion]=useState(0);
  useEffect(()=>{
    setRows([]);setError("");
    if(!enabled){setLoading(false);return;}
    const c=new AbortController();setLoading(true);
    api(path,{token,signal:c.signal}).then(data=>{if(!c.signal.aborted)setRows(data);}).catch(e=>{if(!c.signal.aborted)setError(e.message);}).finally(()=>{if(!c.signal.aborted)setLoading(false);});
    return ()=>c.abort();
  },[path,token,version,enabled]);
  return {rows,loading,error,reload:()=>setVersion(v=>v+1)};
}
