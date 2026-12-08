import SectionHeading from "../components/SectionHeading.jsx";
import ProjectCard from "../components/ProjectCard.jsx";
import useRecords from "../hooks/useRecords.js";
import {Link} from "react-router-dom";
import {useAuth} from "../AuthContext.jsx";
import { toCard } from "../data/toCard.js";
export { toCard };
export default function Projects(){const {rows,loading,error}=useRecords("/api/projects");const {isAdmin}=useAuth();return <main className="container section"><SectionHeading as="h1" title="Projects" intro="My portfolio projects, loaded from MongoDB."/>{isAdmin&&<p><Link to="/dashboard">Manage projects in dashboard</Link></p>}{loading&&<p>Loading projects…</p>}{error&&<p role="alert" className="field__error">{error}</p>}{!loading&&!error&&!rows.length&&<p>No projects yet.</p>}<div className="stack-lg">{rows.map((row,i)=><ProjectCard key={row._id} project={toCard(row)} reverse={i%2===1}/>)}</div></main>;}
