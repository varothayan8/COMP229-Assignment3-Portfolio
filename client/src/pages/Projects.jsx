import SectionHeading from "../components/SectionHeading.jsx";
import ProjectCard from "../components/ProjectCard.jsx";
import useRecords from "../hooks/useRecords.js";
import {Link} from "react-router-dom";
import {useAuth} from "../AuthContext.jsx";
export function toCard(row){return {id:row.portfolioId||row._id,name:row.title,tagline:row.tagline||row.description||"",period:row.period||(row.completion?row.completion.slice(0,10):""),type:row.type||"Portfolio project",role:row.role||"Developer",problem:row.problem||"",summary:row.description||"",outcome:row.outcome||[],tech:row.tech||[],liveUrl:row.liveUrl,githubUrl:row.githubUrl,screenshots:row.screenshots||[]};}
export default function Projects(){const {rows,loading,error}=useRecords("/api/projects");const {isAdmin}=useAuth();return <main className="container section"><SectionHeading as="h1" title="Projects" intro="My portfolio projects, loaded from MongoDB."/>{isAdmin&&<p><Link to="/dashboard">Manage projects in dashboard</Link></p>}{loading&&<p>Loading projects…</p>}{error&&<p role="alert" className="field__error">{error}</p>}{!loading&&!error&&!rows.length&&<p>No projects yet.</p>}<div className="stack-lg">{rows.map((row,i)=><ProjectCard key={row._id} project={toCard(row)} reverse={i%2===1}/>)}</div></main>;}
