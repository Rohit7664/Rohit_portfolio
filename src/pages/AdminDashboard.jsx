import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../utils/api";
import {
  LayoutDashboard,
  Plus,
  Trash2,
  Briefcase,
  Cpu,
  User,
  LogOut,
  Image as ImageIcon,
  ExternalLink,
  Github,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState("projects");
  const [projects, setProjects] = useState([]);
  const [skills, setSkills] = useState([]);
  const [about, setAbout] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Forms
  const [projectForm, setProjectForm] = useState({
    title: "",
    description: "",
    githubUrl: "",
    liveUrl: "",
    category: "",
  });
  const [projectImage, setProjectImage] = useState(null);
  const [skillForm, setSkillForm] = useState({
    name: "",
    category: "Frontend",
  });
  const [skillIcon, setSkillIcon] = useState(null);
  const [profilePhoto, setProfilePhoto] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) navigate("/login");
    fetchData();
  }, [navigate]);

  const fetchData = async () => {
    try {
      const [projRes, skillRes, aboutRes] = await Promise.all([
        api.get("/projects"),
        api.get("/skills"),
        api.get("/about"),
      ]);
      setProjects(projRes.data);
      setSkills(skillRes.data);
      setAbout(aboutRes.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const handleProjectSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData();
    Object.keys(projectForm).forEach((key) =>
      formData.append(key, projectForm[key])
    );
    if (projectImage) formData.append("image", projectImage);

    try {
      await api.post("/projects", formData);
      fetchData();
      setProjectForm({
        title: "",
        description: "",
        githubUrl: "",
        liveUrl: "",
        category: "",
      });
      setProjectImage(null);
    } catch (err) {
      alert("Failed to add project");
    } finally {
      setLoading(false);
    }
  };

  const deleteProject = async (id) => {
    if (!window.confirm("Are you sure?")) return;
    try {
      await api.delete(`/projects/${id}`);
      fetchData();
    } catch (err) {
      alert("Failed to delete");
    }
  };

  const handleSkillSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData();
    formData.append("name", skillForm.name);
    formData.append("category", skillForm.category);
    if (skillIcon) formData.append("icon", skillIcon);

    try {
      await api.post("/skills", formData);
      fetchData();
      setSkillForm({ name: "", category: "Frontend" });
      setSkillIcon(null);
    } catch (err) {
      alert("Failed to add skill");
    } finally {
      setLoading(false);
    }
  };

  const deleteSkill = async (id) => {
    if (!window.confirm("Are you sure?")) return;
    try {
      await api.delete(`/skills/${id}`);
      fetchData();
    } catch (err) {
      alert("Failed to delete");
    }
  };

  const handlePhotoUpdate = async (e) => {
    e.preventDefault();
    if (!profilePhoto) return;
    setLoading(true);
    const formData = new FormData();
    formData.append("profilePhoto", profilePhoto);

    try {
      await api.put("/about/photo", formData);
      fetchData();
      setProfilePhoto(null);
      alert("Photo updated!");
    } catch (err) {
      alert("Failed to update photo");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#030014] text-white flex">
      {/* Sidebar */}
      <div className="w-64 bg-white/5 border-r border-white/10 p-6 flex flex-col gap-8">
        <div className="flex items-center gap-3 text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
          <LayoutDashboard className="text-blue-500" /> Dashboard
        </div>

        <nav className="flex flex-col gap-2">
          {[
            { id: "projects", label: "Projects", icon: Briefcase },
            { id: "skills", label: "Skills", icon: Cpu },
            { id: "profile", label: "Profile", icon: User },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                activeTab === tab.id
                  ? "bg-blue-600/20 text-blue-400 border border-blue-600/30"
                  : "hover:bg-white/5 text-gray-400"
              }`}
            >
              <tab.icon size={20} /> {tab.label}
            </button>
          ))}
        </nav>

        <button
          onClick={handleLogout}
          className="mt-auto flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-red-500/10 text-red-400 transition-all"
        >
          <LogOut size={20} /> Logout
        </button>
      </div>

      {/* Main Content */}
      <main className="flex-1 p-10 overflow-auto">
        <AnimatePresence mode="wait">
          {activeTab === "projects" && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              <div className="flex justify-between items-center">
                <h2 className="text-3xl font-bold">Manage Projects</h2>
              </div>

              {/* Add Project Form */}
              <form
                onSubmit={handleProjectSubmit}
                className="bg-white/5 border border-white/10 p-6 rounded-2xl grid grid-cols-2 gap-4"
              >
                <input
                  className="bg-black/40 border border-white/10 p-3 rounded-xl"
                  placeholder="Title"
                  value={projectForm.title}
                  onChange={(e) =>
                    setProjectForm({ ...projectForm, title: e.target.value })
                  }
                  required
                />
                <input
                  className="bg-black/40 border border-white/10 p-3 rounded-xl"
                  placeholder="Category"
                  value={projectForm.category}
                  onChange={(e) =>
                    setProjectForm({ ...projectForm, category: e.target.value })
                  }
                />
                <textarea
                  className="bg-black/40 border border-white/10 p-3 rounded-xl col-span-2"
                  placeholder="Description"
                  value={projectForm.description}
                  onChange={(e) =>
                    setProjectForm({
                      ...projectForm,
                      description: e.target.value,
                    })
                  }
                  required
                />
                <input
                  className="bg-black/40 border border-white/10 p-3 rounded-xl"
                  placeholder="GitHub URL"
                  value={projectForm.githubUrl}
                  onChange={(e) =>
                    setProjectForm({
                      ...projectForm,
                      githubUrl: e.target.value,
                    })
                  }
                />
                <input
                  className="bg-black/40 border border-white/10 p-3 rounded-xl"
                  placeholder="Live URL"
                  value={projectForm.liveUrl}
                  onChange={(e) =>
                    setProjectForm({ ...projectForm, liveUrl: e.target.value })
                  }
                />
                <input
                  type="file"
                  onChange={(e) => setProjectImage(e.target.files[0])}
                  className="col-span-2"
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="col-span-2 bg-blue-600 py-3 rounded-xl hover:bg-blue-700 font-bold flex items-center justify-center gap-2"
                >
                  <Plus size={20} /> Add Project
                </button>
              </form>

              {/* Projects List */}
              <div className="grid grid-cols-2 gap-6">
                {projects.map((proj) => (
                  <div
                    key={proj._id}
                    className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden group"
                  >
                    <div className="relative h-48 bg-gray-900">
                      {proj.image?.url && (
                        <img
                          src={proj.image.url}
                          className="w-full h-full object-cover"
                          alt=""
                        />
                      )}
                      <button
                        onClick={() => deleteProject(proj._id)}
                        className="absolute top-4 right-4 bg-red-500/80 p-2 rounded-lg hover:bg-red-500 opacity-0 group-hover:opacity-100 transition-all"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                    <div className="p-4">
                      <h3 className="text-xl font-bold">{proj.title}</h3>
                      <p className="text-gray-400 text-sm mt-2 line-clamp-2">
                        {proj.description}
                      </p>
                      <div className="flex gap-4 mt-4">
                        {proj.githubUrl && (
                          <a
                            href={proj.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                          >
                            <Github size={18} />
                          </a>
                        )}
                        {proj.liveUrl && (
                          <a
                            href={proj.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                          >
                            <ExternalLink size={18} />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === "skills" && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              <h2 className="text-3xl font-bold">Manage Skills</h2>

              <form
                onSubmit={handleSkillSubmit}
                className="bg-white/5 border border-white/10 p-6 rounded-2xl flex gap-4 items-end"
              >
                <div className="flex-1 space-y-2">
                  <label className="text-sm text-gray-400">Skill Name</label>
                  <input
                    className="w-full bg-black/40 border border-white/10 p-3 rounded-xl"
                    placeholder="React, Node..."
                    value={skillForm.name}
                    onChange={(e) =>
                      setSkillForm({ ...skillForm, name: e.target.value })
                    }
                    required
                  />
                </div>
                <div className="w-48 space-y-2">
                  <label className="text-sm text-gray-400">Category</label>
                  <select
                    className="w-full bg-black/40 border border-white/10 p-3 rounded-xl"
                    value={skillForm.category}
                    onChange={(e) =>
                      setSkillForm({ ...skillForm, category: e.target.value })
                    }
                  >
                    <option>Frontend</option>
                    <option>Backend</option>
                    <option>Database</option>
                    <option>Tools</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-gray-400">Icon</label>
                  <input
                    type="file"
                    onChange={(e) => setSkillIcon(e.target.files[0])}
                  />
                </div>
                <button className="bg-blue-600 h-12 px-8 rounded-xl hover:bg-blue-700 font-bold">
                  Add
                </button>
              </form>

              <div className="grid grid-cols-4 gap-4">
                {skills.map((skill) => (
                  <div
                    key={skill._id}
                    className="bg-white/5 border border-white/10 p-4 rounded-xl flex items-center justify-between group"
                  >
                    <div className="flex items-center gap-3">
                      {skill.icon?.url && (
                        <img
                          src={skill.icon.url}
                          className="w-8 h-8 object-contain"
                          alt=""
                        />
                      )}
                      <div>
                        <div className="font-bold">{skill.name}</div>
                        <div className="text-xs text-blue-400">
                          {skill.category}
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={() => deleteSkill(skill._id)}
                      className="text-red-400 opacity-0 group-hover:opacity-100 transition-all hover:text-red-500"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === "profile" && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              <h2 className="text-3xl font-bold">Manage Profile</h2>

              <div className="bg-white/5 border border-white/10 p-8 rounded-3xl flex flex-col items-center gap-8">
                <div className="relative group">
                  <div className="w-48 h-48 rounded-full overflow-hidden border-4 border-blue-500/30">
                    {about?.profilePhoto?.url ? (
                      <img
                        src={about.profilePhoto.url}
                        className="w-full h-full object-cover"
                        alt="Profile"
                      />
                    ) : (
                      <div className="w-full h-full bg-gray-800 flex items-center justify-center">
                        <User size={64} className="text-gray-600" />
                      </div>
                    )}
                  </div>
                </div>

                <form
                  onSubmit={handlePhotoUpdate}
                  className="flex flex-col items-center gap-4"
                >
                  <input
                    type="file"
                    onChange={(e) => setProfilePhoto(e.target.files[0])}
                    className="text-sm text-gray-400"
                  />
                  <button
                    className="bg-blue-600 px-8 py-3 rounded-xl font-bold hover:bg-blue-700 flex items-center gap-2"
                    disabled={loading}
                  >
                    <ImageIcon size={20} /> Update Profile Photo
                  </button>
                </form>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
};

export default AdminDashboard;
