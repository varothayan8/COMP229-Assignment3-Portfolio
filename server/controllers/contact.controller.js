import Contact from "../models/contact.model.js";
const fields = ["firstname", "lastname", "email", "phone", "message"];
const pick = (body) => Object.fromEntries(fields.filter(key => Object.hasOwn(body, key)).map(key => [key, body[key] === "" && ["email", "completion"].includes(key) ? undefined : body[key]]));
import errorHandler from "../helpers/dbErrorHandler.js";

// POST api/contacts - add new contact
const create = async (req, res) => {
  const contact = new Contact(pick(req.body));
  try {
    await contact.save();
    return res.status(200).json(contact);
  } catch (err) {
    return res.status(400).json({ error: errorHandler.getErrorMessage(err) });
  }
};

// GET api/contacts - get all contacts
const list = async (req, res) => {
  try {
    const contacts = await Contact.find();
    res.json(contacts);
  } catch (err) {
    return res.status(400).json({ error: errorHandler.getErrorMessage(err) });
  }
};

// router.param handler - loads the contact for any route with :contactId
const contactByID = async (req, res, next) => {
  const id = req.params.contactId;
  try {
    const contact = await Contact.findById(id);
    if (!contact) return res.status(404).json({ error: "Contact not found" });
    req.contact = contact;
    next();
  } catch (err) {
    return res.status(400).json({ error: "Could not retrieve contact" });
  }
};

// GET api/contacts/:id - get contact by id
const read = (req, res) => res.json(req.contact);

// PUT api/contacts/:id - update contact by id
const update = async (req, res) => {
  try {
    let contact = req.contact;
    contact.set(pick(req.body));
    await contact.save();
    res.json(contact);
  } catch (err) {
    return res.status(400).json({ error: errorHandler.getErrorMessage(err) });
  }
};

// DELETE api/contacts/:id - remove contact by id
const remove = async (req, res) => {
  try {
    const deleted = await req.contact.deleteOne();
    res.json(deleted);
  } catch (err) {
    return res.status(400).json({ error: errorHandler.getErrorMessage(err) });
  }
};

// DELETE api/contacts - remove all contacts
const removeAll = async (req, res) => {
  try {
    const result = await Contact.deleteMany({});
    res.json({ message: `${result.deletedCount} contact(s) were deleted successfully!` });
  } catch (err) {
    return res.status(400).json({ error: errorHandler.getErrorMessage(err) });
  }
};

export default { create, list, contactByID, read, update, remove, removeAll };
