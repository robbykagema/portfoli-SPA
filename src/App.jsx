import { useState } from "react";
import { initialProjects } from "./data/projects";
import ProjectForm from "./components/ProjectForm";
import ProjectItem from "./components/ProjectItem";

function App() {
  const [projects, setProjects] = useState(initialProjects);
  const [search, setSearch] = useState("");

  const addProject = (newProj) => {
    setProjects([...projects, { ...newProj, id: Date.now() }]);
  };

  // Derived State: Filtering happens during render
  const filteredProjects = projects.filter(p => 
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-xl mx-auto p-6 font-sans">
      <h1 className="text-3xl font-bold text-center mb-8">Personal Project Showcase App</h1>
      
      <ProjectForm onAddProject={addProject} />

      <div className="border-2 border-black rounded-md">
        <div className="p-4 border-b-2 border-black">
          <input 
            type="text"
            placeholder="Search Projects"
            className="w-full border-2 border-black p-2"
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="p-4">
          {filteredProjects.map(p => (
            <ProjectItem key={p.id} title={p.title} description={p.description} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;