import { useEffect, useState } from "react";
import api from "../api";

export default function Admin() {
  const [projects, setProjects] = useState([]);
  const [clients, setClients] = useState([]);

  const [project, setProject] = useState({
    name: "",
    description: "",
    image: ""
  });

  const [client, setClient] = useState({
    name: "",
    designation: "",
    description: "",
    image: ""
  });

  const fetchData = async () => {
    const p = await api.get("/projects");
    const c = await api.get("/clients");
    setProjects(p.data);
    setClients(c.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const addProject = async () => {
    await api.post("/projects", project);
    alert("Project added");
    setProject({ name: "", description: "", image: "" });
    fetchData();
  };


  const addClient = async () => {
    await api.post("/clients", client);
    alert("Client added");
    setClient({ name: "", designation: "", description: "", image: "" });
    fetchData();
  };

  const deleteProject = async (id) => {
  console.log("Deleting project ID:", id);
  await api.delete(`/projects/${id}`);
  fetchData();
};

const deleteClient = async (id) => {
  console.log("Deleting client ID:", id);
  await api.delete(`/clients/${id}`);
  fetchData();
};


  return (
    <div style={{ padding: 20 }}>
      <h1>Admin Panel</h1>

      {/* ADD PROJECT */}
      <h2>Add Project</h2>
      <input placeholder="Name" value={project.name}
        onChange={e => setProject({ ...project, name: e.target.value })} />
      <input placeholder="Image URL" value={project.image}
        onChange={e => setProject({ ...project, image: e.target.value })} />
      <textarea placeholder="Description" value={project.description}
        onChange={e => setProject({ ...project, description: e.target.value })} />
      <button onClick={addProject}>Add Project</button>

      {/* PROJECT LIST */}
      <h3>All Projects</h3>
      {projects.map(p => (
        <div key={p._id}>
          <b>{p.name}</b>
          <button onClick={() => deleteProject(p._id)}>Delete</button>
        </div>
      ))}

      <hr />

      {/* ADD CLIENT */}
      <h2>Add Client</h2>
      <input placeholder="Name" value={client.name}
        onChange={e => setClient({ ...client, name: e.target.value })} />
      <input placeholder="Designation" value={client.designation}
        onChange={e => setClient({ ...client, designation: e.target.value })} />
      <input placeholder="Image URL" value={client.image}
        onChange={e => setClient({ ...client, image: e.target.value })} />
      <textarea placeholder="Description" value={client.description}
        onChange={e => setClient({ ...client, description: e.target.value })} />
      <button onClick={addClient}>Add Client</button>

      {/* CLIENT LIST */}
      <h3>All Clients</h3>
      {clients.map(c => (
        <div key={c._id}>
          <b>{c.name}</b> ({c.designation})
          <button onClick={() => deleteClient(c._id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}
