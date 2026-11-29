import mongoose from "mongoose";
import User from "./models/user.model.js";
import Project from "./models/project.model.js";
import Qualification from "./models/qualification.model.js";
import config from "./config/config.js";
import { projects } from "../client/src/data/projects.js";
import { education } from "../client/src/data/profileContent.js";
export default async function seed() {
  await User.init();
  const existing = await User.findOne({email:config.adminEmail});
  if (!existing) await new User({name:"Portfolio Admin",email:config.adminEmail,password:config.adminPassword,role:"admin"}).save();
  else if(existing.role !== "admin") throw new Error("ADMIN_EMAIL already belongs to a regular user. Choose a different admin email.");
  const marks = mongoose.connection.collection("seed_metadata");
  if (!(await marks.findOne({_id:"assignment3-projects"}))) {
    if (!(await Project.exists({}))) await Project.insertMany(projects.map(({id,name,summary,...rest}) => ({...rest,portfolioId:id,title:name,description:summary})));
    await marks.updateOne({_id:"assignment3-projects"},{$set:{done:true}},{upsert:true});
  }
  if (!(await marks.findOne({_id:"assignment3-education"}))) {
    if (!(await Qualification.exists({}))) await Qualification.create({title:education.program,school:education.school,credential:education.credential,expected:education.expected,gpa:education.gpa,description:education.coop});
    await marks.updateOne({_id:"assignment3-education"},{$set:{done:true}},{upsert:true});
  }
}
