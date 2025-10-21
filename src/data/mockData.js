// Mock data for the College Notes application

export const departments = [
  { 
    id: 'cs', 
    name: 'Computer Science',
    description: 'Study materials for Computer Science Engineering covering programming, algorithms, databases, operating systems, and more.',
  },
  { 
    id: 'it', 
    name: 'Information Technology',
    description: 'IT engineering materials covering web technologies, information security, cloud computing, and IT infrastructure.',
  },
  { 
    id: 'entc', 
    name: 'Electronics and Telecommunication',
    description: 'ENTC materials covering electronic devices, communication systems, signal processing, and microprocessors.',
  },
  { 
    id: 'aids', 
    name: 'Artificial Intelligence and Data Science',
    description: 'AI and Data Science materials covering machine learning, data analytics, artificial intelligence, and statistical methods.',
  },
  { 
    id: 'ece', 
    name: 'Electronics and Computer Engineering',
    description: 'ECE materials covering electronic circuits, communication engineering, electromagnetic theory, and control systems.',
  },
];

export const subjects = {
  'cs': [
    // Semester 3
    { id: 'dsa', name: 'Data Structures & Applications', semester: 3 },
    { id: 'coa', name: 'Computer Organization & Architecture', semester: 3 },
    { id: 'dm', name: 'Discrete Mathematics', semester: 3 },
    { id: 'dsal', name: 'Data Structures Lab', semester: 3 },
    { id: 'coal', name: 'Computer Organization & Architecture Lab', semester: 3 },
    { id: 'pdcr', name: 'Professional Development and Career Readiness (PDCR)', semester: 3 },
    { id: 'eefm', name: 'Engineering Economics and Financial Management (EEFM)', semester: 3 },
    { id: 'uhv', name: 'Universal Human Values (UHV)', semester: 3 },
    { id: 'mdm1', name: 'Multidisciplinary Minor (MDM-1)', semester: 3 },
    { id: 'mdm1l', name: 'Multidisciplinary Minor (MDM-1) Lab', semester: 3 },
    { id: 'oe1', name: 'Open Elective - I (Foreign Language Studies)', semester: 3 },
    { id: 'cep', name: 'Community Engagement Project (CEP) / Field Project (FP) / Co-Curricular Activity (CCA)', semester: 3 },
    
    // Semester 4
    { id: 'se', name: 'Software Engineering (SE)', semester: 4 },
    { id: 'adsa', name: 'Advanced Data Structures and Applications (ADSA)', semester: 4 },
    { id: 'dis', name: 'Database and Information Systems (DIS)', semester: 4 },
    { id: 'os', name: 'Operating Systems (OS)', semester: 4 },
    { id: 'sel', name: 'Software Engineering Lab (SEL)', semester: 4 },
    { id: 'osl', name: 'Operating Systems Lab (OSL)', semester: 4 },
    { id: 'pbl', name: 'Project Based Learning (PBL)', semester: 4 },
    { id: 'ep', name: 'Entrepreneurship (EP)', semester: 4 },
    { id: 'epl', name: 'Entrepreneurship Lab (EPL)', semester: 4 },
    { id: 'cdc', name: 'Collaborative Skills, Digital Ethics, and Cyber Security (CDC)', semester: 4 },
    { id: 'icsr', name: 'Indian Constitution & Social Responsibility (ICSR)', semester: 4 },
    { id: 'mdm2', name: 'Multidisciplinary Minor (MDM - 2)', semester: 4 },
    { id: 'mdm2l', name: 'Multidisciplinary Minor (MDM - 2) Lab', semester: 4 },
    { id: 'oe2', name: 'Open Elective - II', semester: 4 },
    
    // Keep some existing subjects for higher semesters
    { id: 'dbms', name: 'Database Management Systems', semester: 5 },
    { id: 'cn', name: 'Computer Networks', semester: 6 },
  ],
  'it': [
    // Semester 3
    { id: 'dsa', name: 'Data Structures & Applications', semester: 3 },
    { id: 'cnt', name: 'Computer Network Technology', semester: 3 },
    { id: 'dsal', name: 'Data Structures and Applications Laboratory', semester: 3 },
    { id: 'mdm1', name: 'Multidisciplinary Minor (MDM-1)', semester: 3 },
    { id: 'fls', name: 'Foreign Language Studies', semester: 3 },
    { id: 'uhv', name: 'Universal Human Values', semester: 3 },
    { id: 'pdcr', name: 'Professional Development and Career Readiness', semester: 3 },
    { id: 'cep', name: 'Community Engagement Project', semester: 3 },
    
    // Semester 4
    { id: 'adsa', name: 'Advanced Data Structures and Applications', semester: 4 },
    { id: 'dis', name: 'Database and Information Systems', semester: 4 },
    { id: 'dsm', name: 'Discrete and Statistical Mathematics', semester: 4 },
    { id: 'adsal', name: 'Advanced Data Structures and Applications Laboratory', semester: 4 },
    { id: 'disl', name: 'Database and Information Systems Laboratory', semester: 4 },
    { id: 'pbl', name: 'Project Based Learning', semester: 4 },
    { id: 'ipse', name: 'IP Strategies and Economics', semester: 4 },
    { id: 'mdm2', name: 'Multidisciplinary Minor (MDM-2)', semester: 4 },
    { id: 'oe2', name: 'Open Elective-II', semester: 4 },
    { id: 'cdc', name: 'Collaborative Skills, Digital Ethics, and Cyber Security', semester: 4 },
    
    // Keep some existing subjects for higher semesters
    { id: 'cloud', name: 'Cloud Computing', semester: 5 },
    { id: 'dw', name: 'Data Warehousing', semester: 6 },
    { id: 'itinfra', name: 'IT Infrastructure', semester: 7 },
  ],
  'entc': [
    // Semester 3
    { id: 'ss', name: 'Signals and Systems', semester: 3 },
    { id: 'acd', name: 'Analog Circuit Design', semester: 3 },
    { id: 'acdl', name: 'Analog Circuit Design Lab', semester: 3 },
    { id: 'nas', name: 'Network Analysis and Synthesis', semester: 3 },
    { id: 'mdm1', name: 'Multidisciplinary Minor (MDM-1)', semester: 3 },
    { id: 'fls', name: 'Foreign Language Studies', semester: 3 },
    { id: 'uhv', name: 'Universal Human Values', semester: 3 },
    { id: 'pdcr', name: 'Professional Development and Career Readiness', semester: 3 },
    { id: 'cep', name: 'Community Engagement Project', semester: 3 },
    
    // Semester 4
    { id: 'pce', name: 'Principles of Communication Engineering', semester: 4 },
    { id: 'pcel', name: 'Principles of Communication Engineering Lab', semester: 4 },
    { id: 'dcd', name: 'Digital Circuit Design', semester: 4 },
    { id: 'dcdl', name: 'Digital Circuit Design Lab', semester: 4 },
    { id: 'cs', name: 'Control Systems', semester: 4 },
    { id: 'pbl', name: 'Project Based Learning', semester: 4 },
    { id: 'mdm2', name: 'Multidisciplinary Minor (MDM-2)', semester: 4 },
    { id: 'oe2', name: 'Open Elective-II', semester: 4 },
    { id: 'cdc', name: 'Collaborative Skills, Digital Ethics, and Cyber Security', semester: 4 },
    { id: 'eem', name: 'Entrepreneurship/Economics/Management Course', semester: 4 },
    { id: 'iks', name: 'Indian Knowledge System', semester: 4 },
    
    // Keep some existing subjects for higher semesters
    { id: 'dsp', name: 'Digital Signal Processing', semester: 5 },
    { id: 'mp', name: 'Microprocessors', semester: 6 },
    { id: 'vlsi', name: 'VLSI Design', semester: 7 },
  ],
  'aids': [
    // Semester 3
    { id: 'dm', name: 'Discrete Mathematics', semester: 3 },
    { id: 'ds', name: 'Data Structures', semester: 3 },
    { id: 'ai', name: 'Artificial Intelligence', semester: 3 },
    { id: 'dsl', name: 'Data Structures Lab', semester: 3 },
    { id: 'aidsl', name: 'Artificial Intelligence & Data Science Lab', semester: 3 },
    { id: 'mdm1', name: 'Multidisciplinary Minor (MDM-1)', semester: 3 },
    { id: 'fls', name: 'Foreign Language Studies', semester: 3 },
    { id: 'pdcr', name: 'Professional Development and Career Readiness', semester: 3 },
    { id: 'mis', name: 'Management Information Systems', semester: 3 },
    { id: 'uhv', name: 'Universal Human Values', semester: 3 },
    { id: 'cep', name: 'Community Engagement Project', semester: 3 },
    
    // Semester 4
    { id: 'ml', name: 'Machine Learning', semester: 4 },
    { id: 'dbms', name: 'Database Management Systems', semester: 4 },
    { id: 'os', name: 'Operating Systems', semester: 4 },
    { id: 'fcn', name: 'Fundamentals of Computer Networks', semester: 4 },
    { id: 'lp1', name: 'Laboratory Practice-1', semester: 4 },
    { id: 'mdm2', name: 'Multidisciplinary Minor (MDM-2)', semester: 4 },
    { id: 'oe2', name: 'Open Elective-II', semester: 4 },
    { id: 'cdc', name: 'Collaborative Skills, Digital Ethics, and Cyber Security', semester: 4 },
    { id: 'iscr', name: 'Indian Constitution and Social Responsibility', semester: 4 },
    
    // Keep some existing subjects for higher semesters
    { id: 'da', name: 'Data Analytics', semester: 5 },
    { id: 'stats', name: 'Statistical Methods', semester: 6 },
    { id: 'nlp', name: 'Natural Language Processing', semester: 7 },
  ],
  'ece': [
    // Semester 3
    { id: 'ade', name: 'Analog and Digital Electronics', semester: 3 },
    { id: 'adel', name: 'Analog and Digital Electronics Lab', semester: 3 },
    { id: 'os', name: 'Operating System', semester: 3 },
    { id: 'pds', name: 'Principles of Data Structure', semester: 3 },
    { id: 'pdsl', name: 'Principles of Data Structure Lab', semester: 3 },
    { id: 'mdm1', name: 'Multidisciplinary Minor (MDM-1)', semester: 3 },
    { id: 'fls', name: 'Foreign Language Studies', semester: 3 },
    { id: 'uhv', name: 'Universal Human Values', semester: 3 },
    { id: 'pdcr', name: 'Professional Development and Career Readiness', semester: 3 },
    { id: 'cep', name: 'Community Engagement Project', semester: 3 },
    
    // Semester 4
    { id: 'adc', name: 'Analog and Digital Communication', semester: 4 },
    { id: 'ma', name: 'Microcontroller and Application', semester: 4 },
    { id: 'ecel1', name: 'ECE Lab-I', semester: 4 },
    { id: 'mdm2', name: 'Multidisciplinary Minor (MDM-2)', semester: 4 },
    { id: 'oe2', name: 'Open Elective-II', semester: 4 },
    { id: 'pbl', name: 'Project Based Learning', semester: 4 },
    { id: 'cdc', name: 'Collaborative Skills, Digital Ethics, and Cyber Security', semester: 4 },
    { id: 'eem', name: 'Entrepreneurship/Economics/Management Course', semester: 4 },
    { id: 'iks', name: 'Indian Knowledge System', semester: 4 },
    
    // Keep some existing subjects for higher semesters
    { id: 'emt', name: 'Electromagnetic Theory', semester: 5 },
    { id: 'cs', name: 'Control Systems', semester: 6 },
    { id: 'ic', name: 'Integrated Circuits', semester: 7 },
  ],
};

// Mock study materials - in a real application, these would be fetched from a backend API
export const studyMaterials = {
  // Computer Science
  'cs-dsa': [
    { 
      id: 1, 
      title: 'Introduction to Data Structures', 
      type: 'pdf', 
      url: 'https://example.com/sample.pdf', // Replace with actual URL
      thumbnail: 'https://via.placeholder.com/150',
      description: 'Comprehensive introduction to basic data structures including arrays, linked lists, stacks, and queues.'
    },
    { 
      id: 2, 
      title: 'Advanced Algorithms', 
      type: 'pdf', 
      url: 'https://example.com/sample.pdf', // Replace with actual URL
      thumbnail: 'https://via.placeholder.com/150',
      description: 'Deep dive into advanced algorithmic concepts including dynamic programming and graph algorithms.'
    },
    { 
      id: 3, 
      title: 'Sorting Algorithms', 
      type: 'ppt', 
      url: 'https://example.com/sample.pptx', // Replace with actual URL
      thumbnail: 'https://via.placeholder.com/150',
      description: 'Visual presentation of various sorting algorithms with time and space complexity analysis.'
    },
  ],
  'cs-coa': [
    { 
      id: 1, 
      title: 'Computer Architecture Basics', 
      type: 'pdf', 
      url: 'https://example.com/sample.pdf', // Replace with actual URL
      thumbnail: 'https://via.placeholder.com/150',
      description: 'Introduction to computer architecture, processor design, and memory hierarchy.'
    },
    { 
      id: 2, 
      title: 'Instruction Set Architecture', 
      type: 'pdf', 
      url: 'https://example.com/sample.pdf', // Replace with actual URL
      thumbnail: 'https://via.placeholder.com/150',
      description: 'Detailed explanation of instruction set architecture and assembly language programming.'
    },
  ],
  'cs-dm': [
    { 
      id: 1, 
      title: 'Discrete Mathematics Fundamentals', 
      type: 'pdf', 
      url: 'https://example.com/sample.pdf', // Replace with actual URL
      thumbnail: 'https://via.placeholder.com/150',
      description: 'Introduction to sets, relations, functions, and mathematical reasoning.'
    },
    { 
      id: 2, 
      title: 'Graph Theory', 
      type: 'ppt', 
      url: 'https://example.com/sample.pptx', // Replace with actual URL
      thumbnail: 'https://via.placeholder.com/150',
      description: 'Comprehensive presentation on graph theory concepts and applications.'
    },
  ],
  'cs-se': [
    { 
      id: 1, 
      title: 'Software Engineering Principles', 
      type: 'pdf', 
      url: 'https://example.com/sample.pdf', // Replace with actual URL
      thumbnail: 'https://via.placeholder.com/150',
      description: 'Introduction to software development lifecycle, requirements engineering, and design principles.'
    },
    { 
      id: 2, 
      title: 'Agile Development Methodologies', 
      type: 'pdf', 
      url: 'https://example.com/sample.pdf', // Replace with actual URL
      thumbnail: 'https://via.placeholder.com/150',
      description: 'Overview of agile development practices, Scrum, and Kanban methodologies.'
    },
  ],
  'cs-os': [
    { 
      id: 1, 
      title: 'Operating System Fundamentals', 
      type: 'pdf', 
      url: 'https://example.com/sample.pdf', // Replace with actual URL
      thumbnail: 'https://via.placeholder.com/150',
      description: 'Introduction to operating system concepts, processes, and memory management.'
    },
    { 
      id: 2, 
      title: 'Process Scheduling', 
      type: 'ppt', 
      url: 'https://example.com/sample.pptx', // Replace with actual URL
      thumbnail: 'https://via.placeholder.com/150',
      description: 'Detailed presentation on various process scheduling algorithms with examples.'
    },
  ],
  'cs-dis': [
    { 
      id: 1, 
      title: 'Database and Information Systems', 
      type: 'pdf', 
      url: 'https://example.com/sample.pdf', // Replace with actual URL
      thumbnail: 'https://via.placeholder.com/150',
      description: 'Introduction to database systems, information management, and data modeling.'
    },
    { 
      id: 2, 
      title: 'SQL and Database Design', 
      type: 'pdf', 
      url: 'https://example.com/sample.pdf', // Replace with actual URL
      thumbnail: 'https://via.placeholder.com/150',
      description: 'Comprehensive guide to SQL queries, database design, and normalization.'
    },
  ],
  'cs-dbms': [
    { 
      id: 1, 
      title: 'Database Fundamentals', 
      type: 'pdf', 
      url: 'https://example.com/sample.pdf', // Replace with actual URL
      thumbnail: 'https://via.placeholder.com/150',
      description: 'Introduction to database concepts, ER diagrams, and relational models.'
    },
    { 
      id: 2, 
      title: 'SQL Tutorial', 
      type: 'pdf', 
      url: 'https://example.com/sample.pdf', // Replace with actual URL
      thumbnail: 'https://via.placeholder.com/150',
      description: 'Comprehensive guide to SQL queries, joins, and database operations.'
    },
  ],
  
  // Information Technology
  'it-dsa': [
    { 
      id: 1, 
      title: 'Data Structures & Applications Notes', 
      type: 'pdf', 
      url: 'https://example.com/sample.pdf', 
      thumbnail: 'https://via.placeholder.com/150',
      description: 'Comprehensive notes on data structures and their applications in IT.'
    },
    { 
      id: 2, 
      title: 'DSA Implementation Examples', 
      type: 'ppt', 
      url: 'https://example.com/sample.pptx', 
      thumbnail: 'https://via.placeholder.com/150',
      description: 'Practical examples of data structure implementations with code samples.'
    },
  ],
  'it-cnt': [
    { 
      id: 1, 
      title: 'Computer Network Technology Fundamentals', 
      type: 'pdf', 
      url: 'https://example.com/sample.pdf', 
      thumbnail: 'https://via.placeholder.com/150',
      description: 'Introduction to computer networking concepts, protocols, and architectures.'
    },
    { 
      id: 2, 
      title: 'Network Protocols Overview', 
      type: 'ppt', 
      url: 'https://example.com/sample.pptx', 
      thumbnail: 'https://via.placeholder.com/150',
      description: 'Detailed presentation on various network protocols and their applications.'
    },
  ],
  'it-dis': [
    { 
      id: 1, 
      title: 'Database and Information Systems', 
      type: 'pdf', 
      url: 'https://example.com/sample.pdf', 
      thumbnail: 'https://via.placeholder.com/150',
      description: 'Comprehensive guide to database systems, design principles, and information management.'
    },
    { 
      id: 2, 
      title: 'SQL and Database Design', 
      type: 'pdf', 
      url: 'https://example.com/sample.pdf', 
      thumbnail: 'https://via.placeholder.com/150',
      description: 'Practical guide to SQL and relational database design with examples.'
    },
  ],
  
  // Artificial Intelligence and Data Science
  'aids-ai': [
    { 
      id: 1, 
      title: 'Introduction to Artificial Intelligence', 
      type: 'pdf', 
      url: 'https://example.com/sample.pdf', 
      thumbnail: 'https://via.placeholder.com/150',
      description: 'Fundamentals of AI including search algorithms, knowledge representation, and reasoning.'
    },
    { 
      id: 2, 
      title: 'AI Problem Solving Techniques', 
      type: 'ppt', 
      url: 'https://example.com/sample.pptx', 
      thumbnail: 'https://via.placeholder.com/150',
      description: 'Overview of problem-solving approaches in artificial intelligence.'
    },
  ],
  'aids-ml': [
    { 
      id: 1, 
      title: 'Machine Learning Fundamentals', 
      type: 'pdf', 
      url: 'https://example.com/sample.pdf', 
      thumbnail: 'https://via.placeholder.com/150',
      description: 'Introduction to machine learning concepts, algorithms, and applications.'
    },
    { 
      id: 2, 
      title: 'Supervised Learning Algorithms', 
      type: 'pdf', 
      url: 'https://example.com/sample.pdf', 
      thumbnail: 'https://via.placeholder.com/150',
      description: 'Detailed explanation of supervised learning algorithms with examples.'
    },
    { 
      id: 3, 
      title: 'Neural Networks Introduction', 
      type: 'ppt', 
      url: 'https://example.com/sample.pptx', 
      thumbnail: 'https://via.placeholder.com/150',
      description: 'Visual presentation on neural network architectures and training methods.'
    },
  ],
  
  // Electronics and Computer Engineering
  'ece-ade': [
    { 
      id: 1, 
      title: 'Analog and Digital Electronics Basics', 
      type: 'pdf', 
      url: 'https://example.com/sample.pdf', 
      thumbnail: 'https://via.placeholder.com/150',
      description: 'Fundamental concepts of analog and digital electronic circuits and components.'
    },
    { 
      id: 2, 
      title: 'Digital Logic Design', 
      type: 'ppt', 
      url: 'https://example.com/sample.pptx', 
      thumbnail: 'https://via.placeholder.com/150',
      description: 'Comprehensive presentation on digital logic design principles and techniques.'
    },
  ],
  'ece-os': [
    { 
      id: 1, 
      title: 'Operating System Concepts', 
      type: 'pdf', 
      url: 'https://example.com/sample.pdf', 
      thumbnail: 'https://via.placeholder.com/150',
      description: 'Introduction to operating system architecture, processes, and memory management.'
    },
    { 
      id: 2, 
      title: 'Process Management', 
      type: 'pdf', 
      url: 'https://example.com/sample.pdf', 
      thumbnail: 'https://via.placeholder.com/150',
      description: 'Detailed notes on process management, scheduling, and synchronization.'
    },
  ],
  
  // Electronics and Telecommunication
  'entc-ss': [
    { 
      id: 1, 
      title: 'Signals and Systems Fundamentals', 
      type: 'pdf', 
      url: 'https://example.com/sample.pdf', 
      thumbnail: 'https://via.placeholder.com/150',
      description: 'Introduction to signals, systems, and signal processing techniques.'
    },
    { 
      id: 2, 
      title: 'Fourier Analysis', 
      type: 'pdf', 
      url: 'https://example.com/sample.pdf', 
      thumbnail: 'https://via.placeholder.com/150',
      description: 'Comprehensive guide to Fourier series, transforms, and their applications.'
    },
  ],
  'entc-pce': [
    { 
      id: 1, 
      title: 'Principles of Communication Engineering', 
      type: 'pdf', 
      url: 'https://example.com/sample.pdf', 
      thumbnail: 'https://via.placeholder.com/150',
      description: 'Fundamentals of communication systems, modulation techniques, and channel coding.'
    },
    { 
      id: 2, 
      title: 'Digital Communication Systems', 
      type: 'ppt', 
      url: 'https://example.com/sample.pptx', 
      thumbnail: 'https://via.placeholder.com/150',
      description: 'Overview of digital communication systems, modulation, and error correction.'
    },
  ],
};

// Add more mock data as needed for other subjects