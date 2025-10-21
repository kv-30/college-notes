import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { departments, subjects } from '../data/mockData';
import { useStudyMaterials } from '../context/StudyMaterialsContext';

const AdminDashboard = () => {
  const [selectedDepartment, setSelectedDepartment] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('');
  const [file, setFile] = useState(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [uploadStatus, setUploadStatus] = useState('');
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();
  const { materials, addMaterial, deleteMaterial } = useStudyMaterials();

  useEffect(() => {
    // Check if user is admin
    const isAdmin = localStorage.getItem('isAdmin');
    if (isAdmin !== 'true') {
      navigate('/signin');
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('isAdmin');
    navigate('/signin');
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile && (selectedFile.type === 'application/pdf' || selectedFile.type === 'application/vnd.ms-powerpoint')) {
      setFile(selectedFile);
      setUploadStatus('');
    } else {
      setUploadStatus('Please select a valid PDF or PPT file');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setUploadStatus('');

    if (!file || !title || !description || !selectedDepartment || !selectedSubject) {
      setUploadStatus('Please fill in all fields');
      return;
    }

    try {
      const fileUrl = URL.createObjectURL(file);
      
      addMaterial(selectedDepartment, selectedSubject, {
        title,
        description,
        type: file.type.includes('pdf') ? 'pdf' : 'ppt',
        url: fileUrl,
        thumbnail: 'https://via.placeholder.com/150',
        uploadedAt: new Date().toISOString()
      });

      setUploadStatus('File uploaded successfully!');
      setFile(null);
      setTitle('');
      setDescription('');
      setSelectedSubject('');
    } catch (error) {
      setUploadStatus('Error uploading file. Please try again.');
    }
  };

  const handleDelete = (departmentId, subjectId, materialId) => {
    if (window.confirm('Are you sure you want to delete this material?')) {
      deleteMaterial(departmentId, subjectId, materialId);
    }
  };

  // Safely process materials with error handling
  const allMaterials = Object.entries(materials || {}).map(([key, value]) => {
    try {
      const [departmentId, subjectId] = key.split('-');
      const department = departments.find(d => d.id === departmentId);
      const subject = subjects[departmentId]?.find(s => s.id === subjectId);
      
      // Only map if we have valid department and subject
      if (department && subject) {
        return value.map(material => ({
          ...material,
          department,
          subject
        }));
      }
      return [];
    } catch (error) {
      console.error("Error processing materials:", error);
      return [];
    }
  }).flat();

  return (
    <div className="min-h-screen bg-primary py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-accent mb-4">Admin Dashboard</h1>
          <p className="text-xl text-text">Manage study materials across all departments</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Materials List */}
          <div className="lg:col-span-2 order-2 lg:order-1">
            <h2 className="text-2xl font-semibold text-accent mb-6">Uploaded Materials</h2>
            <input
              type="text"
              placeholder="Search materials..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="mb-4 w-full px-3 py-2 border border-accentDark rounded-md bg-primary text-text focus:outline-none focus:ring-2 focus:ring-accent text-sm"
            />
            <div className="space-y-6">
              {allMaterials.filter(material => {
                const term = searchTerm.toLowerCase();
                return (
                  material.title.toLowerCase().includes(term) ||
                  material.description.toLowerCase().includes(term) ||
                  material.department.name.toLowerCase().includes(term) ||
                  material.subject.name.toLowerCase().includes(term)
                );
              }).map((material) => (
                <motion.div
                  key={material.id}
                  className="bg-secondary p-6 rounded-lg shadow-lg border-2 border-accentDark"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-semibold text-accent">{material.title}</h3>
                      <p className="text-text text-sm">
                        {material.department.name} - {material.subject.name}
                      </p>
                    </div>
                    <motion.button
                      onClick={() => handleDelete(material.department.id, material.subject.id, material.id)}
                      className="text-red-500 hover:text-red-600"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      Delete
                    </motion.button>
                  </div>
                  <p className="text-text mb-4">{material.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-text">
                      Uploaded: {new Date(material.uploadedAt).toLocaleDateString()}
                    </span>
                    <a
                      href={material.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-accent hover:text-accent/80"
                    >
                      View Material
                    </a>
                  </div>
                </motion.div>
              ))}
              {allMaterials.filter(material => {
                const term = searchTerm.toLowerCase();
                return (
                  material.title.toLowerCase().includes(term) ||
                  material.description.toLowerCase().includes(term) ||
                  material.department.name.toLowerCase().includes(term) ||
                  material.subject.name.toLowerCase().includes(term)
                );
              }).length === 0 && (
                <div className="text-center py-12 bg-secondary rounded-lg border-2 border-accentDark">
                  <p className="text-text text-lg">No materials found.</p>
                </div>
              )}
            </div>
          </div>
          {/* Upload Section */}
          <div className="lg:col-span-1 order-1 lg:order-2">
            <motion.div 
              className="bg-secondary p-6 rounded-lg shadow-lg border-2 border-accentDark sticky top-24"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <h2 className="text-xl font-semibold text-accent mb-4">Upload New Material</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-text mb-1">
                    Department
                  </label>
                  <select
                    value={selectedDepartment}
                    onChange={(e) => {
                      setSelectedDepartment(e.target.value);
                      setSelectedSubject('');
                    }}
                    className="w-full px-3 py-2 border border-accentDark rounded-md bg-primary text-text focus:outline-none focus:ring-2 focus:ring-accent text-sm"
                    required
                  >
                    <option value="">Select Department</option>
                    {departments.map((dept) => (
                      <option key={dept.id} value={dept.id}>
                        {dept.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-text mb-1">
                    Subject
                  </label>
                  <select
                    value={selectedSubject}
                    onChange={(e) => setSelectedSubject(e.target.value)}
                    className="w-full px-3 py-2 border border-accentDark rounded-md bg-primary text-text focus:outline-none focus:ring-2 focus:ring-accent text-sm"
                    required
                    disabled={!selectedDepartment}
                  >
                    <option value="">Select Subject</option>
                    {selectedDepartment &&
                      subjects[selectedDepartment]?.map((subject) => (
                        <option key={subject.id} value={subject.id}>
                          {subject.name}
                        </option>
                      ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-text mb-1">
                    Title
                  </label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full px-3 py-2 border border-accentDark rounded-md bg-primary text-text focus:outline-none focus:ring-2 focus:ring-accent text-sm"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-text mb-1">
                    Description
                  </label>
                  <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full px-3 py-2 border border-accentDark rounded-md bg-primary text-text focus:outline-none focus:ring-2 focus:ring-accent text-sm"
                    rows="2"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-text mb-1">
                    File (PDF or PPT)
                  </label>
                  <input
                    type="file"
                    onChange={handleFileChange}
                    accept=".pdf,.ppt,.pptx"
                    className="w-full px-3 py-2 border border-accentDark rounded-md bg-primary text-text focus:outline-none focus:ring-2 focus:ring-accent text-sm"
                    required
                  />
                </div>

                {uploadStatus && (
                  <div className={`p-3 rounded-md text-sm ${
                    uploadStatus.includes('success') 
                      ? 'bg-green-500/10 border border-green-500 text-green-500'
                      : 'bg-red-500/10 border border-red-500 text-red-500'
                  }`}>
                    {uploadStatus}
                  </div>
                )}

                <motion.button
                  type="submit"
                  className="w-full py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-primary bg-accent hover:bg-accent/90"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Upload Material
                </motion.button>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard; 