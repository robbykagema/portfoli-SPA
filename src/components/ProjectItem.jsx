function ProjectItem({ title, description }) {
  return (
    <div className="flex items-center gap-4 py-4 border-b border-gray-200 last:border-0">
      <div className="w-16 h-16 border-2 border-black flex items-center justify-center text-2xl font-light">
        ✕
      </div>
      <div>
        <h3 className="text-xl font-bold">{title}</h3>
        <p className="text-gray-600 text-sm">{description}</p>
      </div>
    </div>
  );
}
export default ProjectItem;