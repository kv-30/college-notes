import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import PDFViewer from '../components/PDFViewer';
import PPTViewer from '../components/PPTViewer';
import { departments, subjects, studyMaterials } from '../data/mockData';
import { useStudyMaterials } from '../context/StudyMaterialsContext';

const Subject = () => {
  const { departmentId, subjectId } = useParams();
  const navigate = useNavigate();
  const [department, setDepartment] = useState(null);
  const [subject, setSubject] = useState(null);
  const [selectedMaterial, setSelectedMaterial] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [showUploadForm, setShowUploadForm] = useState(false);
  const [file, setFile] = useState(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [uploadStatus, setUploadStatus] = useState('');
  const { getMaterials, addMaterial, deleteMaterial } = useStudyMaterials();

  useEffect(() => {
    // Simulate API call to fetch data
    setTimeout(() => {
      const dept = departments.find(d => d.id === departmentId);
      const subj = subjects[departmentId]?.find(s => s.id === subjectId);
      
      setDepartment(dept);
      setSubject(subj);
      setIsLoading(false);
    }, 500);
  }, [departmentId, subjectId]);

  useEffect(() => {
    const adminStatus = localStorage.getItem('isAdmin');
    setIsAdmin(adminStatus === 'true');
  }, []);

  const handleMaterialClick = (material) => {
    setSelectedMaterial(material);
  };

  const handleBackClick = () => {
    setSelectedMaterial(null);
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

    if (!file || !title || !description) {
      setUploadStatus('Please fill in all fields');
      return;
    }

    try {
      // In a real app, you would upload the file to a server here
      // For demo, we'll just create a local URL
      const fileUrl = URL.createObjectURL(file);
      
      addMaterial(departmentId, subjectId, {
        title,
        description,
        type: file.type.includes('pdf') ? 'pdf' : 'ppt',
        url: fileUrl,
        thumbnail: 'https://via.placeholder.com/150',
        uploadedAt: new Date().toISOString()
      });

      setUploadStatus('File uploaded successfully!');
      setShowUploadForm(false);
      setFile(null);
      setTitle('');
      setDescription('');
    } catch (error) {
      setUploadStatus('Error uploading file. Please try again.');
    }
  };

  const handleDelete = (materialId) => {
    if (window.confirm('Are you sure you want to delete this material?')) {
      deleteMaterial(departmentId, subjectId, materialId);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5 },
    },
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-accent mx-auto"></div>
          <p className="mt-4 text-text">Loading subject materials...</p>
        </div>
      </div>
    );
  }

  if (!subject || !department) {
    return (
      <div className="min-h-screen py-12">
        <div className="container-custom">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-text mb-4">Subject Not Found</h2>
            <p className="text-gray-400 mb-8">The requested subject could not be found.</p>
            <Link to="/departments" className="btn">
              Back to Departments
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const materials = getMaterials(departmentId, subjectId);

  return (
    <div className="min-h-screen bg-primary py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-accent mb-4">{subject.name}</h1>
          <p className="text-xl text-text">{department.name}</p>
        </div>

        {isAdmin && (
          <div className="mb-8">
            {!showUploadForm ? (
              <motion.button
                onClick={() => setShowUploadForm(true)}
                className="w-full md:w-auto px-6 py-3 bg-accent text-primary rounded-lg font-medium hover:bg-accent/90"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Upload New Material
              </motion.button>
            ) : (
              <motion.div
                className="bg-secondary p-6 rounded-lg shadow-lg border-2 border-accentDark mb-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-text mb-2">
                      Title
                    </label>
                    <input
                      type="text"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      className="w-full px-3 py-2 border border-accentDark rounded-md bg-primary text-text focus:outline-none focus:ring-2 focus:ring-accent"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-text mb-2">
                      Description
                    </label>
                    <textarea
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      className="w-full px-3 py-2 border border-accentDark rounded-md bg-primary text-text focus:outline-none focus:ring-2 focus:ring-accent"
                      rows="3"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-text mb-2">
                      Upload File (PDF or PPT)
                    </label>
                    <input
                      type="file"
                      onChange={handleFileChange}
                      accept=".pdf,.ppt,.pptx"
                      className="w-full px-3 py-2 border border-accentDark rounded-md bg-primary text-text focus:outline-none focus:ring-2 focus:ring-accent"
                      required
                    />
                  </div>

                  {uploadStatus && (
                    <div className={`p-4 rounded-md ${
                      uploadStatus.includes('success') 
                        ? 'bg-green-500/10 border border-green-500 text-green-500'
                        : 'bg-red-500/10 border border-red-500 text-red-500'
                    }`}>
                      {uploadStatus}
                    </div>
                  )}

                  <div className="flex space-x-4">
                    <motion.button
                      type="submit"
                      className="flex-1 py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-primary bg-accent hover:bg-accent/90"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      Upload
                    </motion.button>
                    <motion.button
                      type="button"
                      onClick={() => setShowUploadForm(false)}
                      className="flex-1 py-2 px-4 border border-accentDark rounded-md shadow-sm text-sm font-medium text-text bg-primary hover:bg-primary/90"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      Cancel
                    </motion.button>
                  </div>
                </form>
              </motion.div>
            )}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {materials.map((material) => (
            <motion.div
              key={material.id}
              className="bg-secondary p-6 rounded-lg shadow-lg border-2 border-accentDark"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="aspect-w-16 aspect-h-9 mb-4">
                <img
                  src={material.thumbnail}
                  alt={material.title}
                  className="object-cover rounded-lg"
                />
              </div>
              <h3 className="text-xl font-semibold text-accent mb-2">{material.title}</h3>
              <p className="text-text mb-4">{material.description}</p>
              <div className="flex justify-between items-center">
                <a
                  href={material.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent hover:text-accent/80"
                >
                  View Material
                </a>
                {isAdmin && (
                  <motion.button
                    onClick={() => handleDelete(material.id)}
                    className="text-red-500 hover:text-red-600"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    Delete
                  </motion.button>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {materials.length === 0 && (
          <div className="text-center py-12">
            <p className="text-text text-lg">No study materials available yet.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Subject;