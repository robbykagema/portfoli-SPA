import { useState } from "react";

function ProjectForm({ onAddProject }) {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !desc) return;
    onAddProject({ title, description: desc });
    setTitle(""); setDesc(""); // Reset inputs
  };

  return (
    <div className="border-2 border-black p-6 rounded-md mb-8">
      <h2 className="text-2xl font-bold mb-4">Add Project</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="flex flex-col">
          <label className="font-medium">Title</label>
          <input 
            className="border-2 border-black p-2" 
            value={title} 
            onChange={(e) => setTitle(e.target.value)} 
          />
        </div>
        <div className="flex flex-col">
          <label className="font-medium">Description</label>
          <textarea 
            className="border-2 border-black p-2 h-24" 
            value={desc} 
            onChange={(e) => setDesc(e.target.value)} 
          />
        </div>
        <button type="submit" className="border-2 border-black w-24 py-1 font-bold hover:bg-gray-100">
          Add
        </button>
      </form>
    </div>
  );
}
export default ProjectForm;