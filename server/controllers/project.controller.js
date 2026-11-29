import Project from "../models/project.model.js";
const fields = ["title", "firstname", "lastname", "email", "completion", "description", "tagline", "period", "type", "role", "problem", "outcome", "tech", "liveUrl", "githubUrl"];
const pick = (body) => Object.fromEntries(fields.filter(key => Object.hasOwn(body, key)).map(key => [key, body[key] === "" && ["email", "completion"].includes(key) ? undefined : body[key]]));
import errorHandler from "../helpers/dbErrorHandler.js";

// POST api/projects - add new project
const create = async (req, res) => {
  const project = new Project(pick(req.body));
  try {
    await project.save();
    return res.status(200).json(project);
  } catch (err) {
    return res.status(400).json({ error: errorHandler.getErrorMessage(err) });
  }
};

// GET api/projects - get all projects
const list = async (req, res) => {
  try {
    const projects = await Project.find();
    res.json(projects);
  } catch (err) {
    return res.status(400).json({ error: errorHandler.getErrorMessage(err) });
  }
};

// router.param handler - loads the project for any route with :projectId
const projectByID = async (req, res, next) => {
  const id = req.params.projectId;
  try {
    const project = await Project.findById(id);
    if (!project) return res.status(404).json({ error: "Project not found" });
    req.project = project;
    next();
  } catch (err) {
    return res.status(400).json({ error: "Could not retrieve project" });
  }
};

// GET api/projects/:id - get project by id
const read = (req, res) => res.json(req.project);

// PUT api/projects/:id - update project by id
const update = async (req, res) => {
  try {
    let project = req.project;
    project.set(pick(req.body));
    await project.save();
    res.json(project);
  } catch (err) {
    return res.status(400).json({ error: errorHandler.getErrorMessage(err) });
  }
};

// DELETE api/projects/:id - remove project by id
const remove = async (req, res) => {
  try {
    const deleted = await req.project.deleteOne();
    res.json(deleted);
  } catch (err) {
    return res.status(400).json({ error: errorHandler.getErrorMessage(err) });
  }
};

// DELETE api/projects - remove all projects
const removeAll = async (req, res) => {
  try {
    const result = await Project.deleteMany({});
    res.json({ message: `${result.deletedCount} project(s) were deleted successfully!` });
  } catch (err) {
    return res.status(400).json({ error: errorHandler.getErrorMessage(err) });
  }
};

export default { create, list, projectByID, read, update, remove, removeAll };
