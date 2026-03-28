import Student from '../models/Student.js';
import Employee from '../models/Employee.js';
import Job from '../models/Job.js';

export const seedData = async () => {
  try {
    const existingStudent = await Student.findOne({ email: 'john@student.edu' });
    if (!existingStudent) {
      await Student.create({
        name: 'John Doe',
        email: 'john@student.edu',
        password: 'pass123',
        role: 'student',
        education: 'SLIIT',
        skills: ['JavaScript', 'React', 'Node.js']
      });
      console.log('Student user created');
    }

    const existingEmployee = await Employee.findOne({ email: 'hr@company.com' });
    if (!existingEmployee) {
      const employee = await Employee.create({
        name: 'HR Manager',
        email: 'hr@company.com',
        password: 'pass123',
        role: 'employee',
        company: 'Tech Corp'
      });

      const jobs = [
        {
          title: 'Frontend Developer',
          company: 'Tech Corp',
          employeeId: employee._id,
          description: 'Build modern web applications using React and Vue.js',
          skills: ['JavaScript', 'React', 'CSS', 'HTML', 'Vue.js'],
          location: 'Colombo',
          type: 'Full-time',
          salary: 'Rs. 80,000 - 120,000'
        },
        {
          title: 'Backend Developer',
          company: 'Tech Corp',
          employeeId: employee._id,
          description: 'Build scalable APIs and microservices',
          skills: ['Node.js', 'Express', 'PostgreSQL', 'MongoDB', 'Docker'],
          location: 'Colombo',
          type: 'Full-time',
          salary: 'Rs. 100,000 - 150,000'
        },
        {
          title: 'ML Engineer',
          company: 'AI Solutions',
          employeeId: employee._id,
          description: 'Develop and deploy machine learning models',
          skills: ['Python', 'Machine Learning', 'TensorFlow', 'PyTorch', 'SQL'],
          location: 'Remote',
          type: 'Full-time',
          salary: 'Rs. 120,000 - 180,000'
        },
        {
          title: 'Full Stack Developer',
          company: 'WebDev Studios',
          employeeId: employee._id,
          description: 'Work on end-to-end web development projects',
          skills: ['React', 'Node.js', 'MongoDB', 'TypeScript', 'AWS'],
          location: 'Colombo',
          type: 'Full-time',
          salary: 'Rs. 90,000 - 140,000'
        },
        {
          title: 'Data Analyst',
          company: 'Data Insights',
          employeeId: employee._id,
          description: 'Analyze data and create visualization reports',
          skills: ['Python', 'SQL', 'Tableau', 'Excel', 'Power BI'],
          location: 'Colombo',
          type: 'Full-time',
          salary: 'Rs. 70,000 - 100,000'
        },
        {
          title: 'DevOps Engineer',
          company: 'Cloud Systems',
          employeeId: employee._id,
          description: 'Manage CI/CD pipelines and cloud infrastructure',
          skills: ['Docker', 'Kubernetes', 'AWS', 'Jenkins', 'Linux'],
          location: 'Remote',
          type: 'Full-time',
          salary: 'Rs. 110,000 - 160,000'
        },
        {
          title: 'Mobile Developer',
          company: 'App Factory',
          employeeId: employee._id,
          description: 'Develop cross-platform mobile applications',
          skills: ['React Native', 'Flutter', 'JavaScript', 'iOS', 'Android'],
          location: 'Colombo',
          type: 'Full-time',
          salary: 'Rs. 85,000 - 130,000'
        },
        {
          title: 'UI/UX Designer',
          company: 'Design Hub',
          employeeId: employee._id,
          description: 'Create user-friendly interfaces and experiences',
          skills: ['Figma', 'Adobe XD', 'Sketch', 'CSS', 'Prototyping'],
          location: 'Colombo',
          type: 'Full-time',
          salary: 'Rs. 75,000 - 110,000'
        },
        {
          title: 'Software Engineering Intern',
          company: 'Tech Corp',
          employeeId: employee._id,
          description: 'Learn and assist in software development tasks',
          skills: ['JavaScript', 'Python', 'Java', 'Git'],
          location: 'Colombo',
          type: 'Internship',
          salary: 'Rs. 25,000 - 35,000'
        },
        {
          title: 'Part-time Web Developer',
          company: 'StartUp Inc',
          employeeId: employee._id,
          description: 'Flexible part-time web development work',
          skills: ['HTML', 'CSS', 'JavaScript', 'WordPress'],
          location: 'Remote',
          type: 'Part-time',
          salary: 'Rs. 40,000 - 60,000'
        },
        {
          title: 'Cybersecurity Analyst',
          company: 'SecureNet',
          employeeId: employee._id,
          description: 'Monitor and protect organizational systems',
          skills: ['Security', 'Networking', 'Linux', 'Python', 'Firewalls'],
          location: 'Colombo',
          type: 'Full-time',
          salary: 'Rs. 95,000 - 140,000'
        },
        {
          title: 'Product Manager',
          company: 'Innovation Labs',
          employeeId: employee._id,
          description: 'Lead product strategy and roadmap development',
          skills: ['Product Management', 'Agile', 'Scrum', 'Analytics', 'Communication'],
          location: 'Colombo',
          type: 'Full-time',
          salary: 'Rs. 130,000 - 200,000'
        },
        {
          title: 'QA Engineer',
          company: 'Quality First',
          employeeId: employee._id,
          description: 'Ensure software quality through testing',
          skills: ['Selenium', 'Jest', 'Testing', 'JavaScript', 'API Testing'],
          location: 'Colombo',
          type: 'Full-time',
          salary: 'Rs. 65,000 - 95,000'
        },
        {
          title: 'Blockchain Developer',
          company: 'CryptoTech',
          employeeId: employee._id,
          description: 'Develop smart contracts and blockchain solutions',
          skills: ['Solidity', 'Ethereum', 'Web3', 'JavaScript', 'Node.js'],
          location: 'Remote',
          type: 'Full-time',
          salary: 'Rs. 140,000 - 200,000'
        },
        {
          title: 'Cloud Architect',
          company: 'Cloud Systems',
          employeeId: employee._id,
          description: 'Design scalable cloud infrastructure',
          skills: ['AWS', 'Azure', 'GCP', 'Terraform', 'DevOps'],
          location: 'Remote',
          type: 'Full-time',
          salary: 'Rs. 180,000 - 250,000'
        }
      ];

      await Job.insertMany(jobs);
      console.log('Employee and jobs created');
    }

    console.log('Seed data check complete');
  } catch (error) {
    console.error('Seed data error:', error);
  }
};
