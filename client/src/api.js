export async function api(path, {method="GET", body, token, signal}={}) {
  const response = await fetch(path,{method,signal,headers:{...(body ? {"Content-Type":"application/json"}:{}), ...(token ? {Authorization:`Bearer ${token}`}:{})},...(body ? {body:JSON.stringify(body)}:{})});
  const data = await response.json().catch(()=>({}));
  if (!response.ok) { const err = new Error(data.error || `Request failed (${response.status})`); err.status=response.status; throw err; }
  return data;
}
