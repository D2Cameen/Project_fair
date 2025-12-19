// Import the Project model (MongoDB schema)
const Project = require('../Models/projectSchema');


// ======================= ADD PROJECT ======================= //
exports.addUserProject = async (req, res) => {

    console.log("Inside AddUserProject");   // Debug log – confirms API is hit

    // Get user ID from JWT Middleware (added to req.payload)
    const userId = req.payload;

    // Get project fields from request body
    const { title, language, github, link, overview } = req.body;

    // Get uploaded image from Multer
    // If no image uploaded → store null
    const projectImage = req.file ? req.file.filename : null;

    try {
        // Check if project with same GitHub link already exists
        const existingProject = await Project.findOne({ github });

        // If exists → prevent duplicate project submission
        if (existingProject) {
            return res.status(406).json("Project already exists");
        }

        // Create a new project document
        const newProject = new Project({
            title,          // Project title
            language,       // Programming language
            github,         // GitHub link
            link,           // Live link
            overview,       // Project description
            projectImage,   // Uploaded image filename
            userId          // Owner of project
        });

        // Save the project to MongoDB
        await newProject.save();

        // Send success response
        res.status(200).json(newProject);

    } catch (err) {
        // Any error → send 500 response
        res.status(500).json({ message: err.message });
    }
};




// ======================= GET USER PROJECTS ======================= //
exports.getUserProject = async (req, res) => {

    // Get logged-in user ID from JWT payload
    const userId = req.payload;

    try {
        // Find all projects that belong to this user
        const userProjects = await Project.find({ userId });

        // Send result to frontend/Postman
        res.status(200).json(userProjects);

    } catch (err) {
        // Error handling
        res.status(401).json(err.message);
    }
};




// ======================= GET ALL PROJECTS ======================= //
exports.getAllProjects = async (req, res) => {
  try {
    const searchKey = req.query.search;

    let query = {};

    // apply search ONLY if searchKey exists
    if (searchKey) {
      query = {
        language: {
          $regex: searchKey,
          $options: "i"
        }
      };
    }

    const allProjects = await Project.find(query);

    res.status(200).json(allProjects);
  } catch (err) {
    console.error(err);
    res.status(500).json("Server error while fetching projects");
  }
};





// ======================= GET HOME PROJECTS (LIMIT 3) ======================= //
exports.getHomeProject = async (req, res) => {
    try {
        // Get only first 3 projects
        const homeProjects = await Project.find().limit(3);

        // Send only 3 projects for homepage preview
        res.status(200).json(homeProjects);

    } catch (err) {
        // Handle error
        res.status(401).json(err.message);
    }
};


// ======================= Edit project Details ======================= //
const ProjectModel = require('../Models/projectSchema');

exports.editProject = async (req, res) => {
    const { title, language, github, link, overview, projectImage } = req.body;
    const uploadImage = req.file ? req.file.filename : projectImage;

    const userId = req.payload?.userId; // JWT payload
    const { id } = req.params;

    try {
        const updateProject = await ProjectModel.findByIdAndUpdate(
            id, // ID of the project
            { title, language, github, link, overview, projectImage: uploadImage, userId },
            { new: true } // return updated document
        );

        if (!updateProject) {
            return res.status(404).json({ message: "Project not found" });
        }

        res.status(200).json(updateProject);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server Error", error: err.message });
    }
};

// ======================= Delete the project Details ======================= //

exports.deleteProject = async (req, res) => {
    const { id } = req.params; // match the route param

    try {
        const deletedData = await Project.findByIdAndDelete(id);

        if (!deletedData) {
            return res.status(404).json({ message: "Project not found" });
        }

        res.status(200).json(deletedData);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server Error", error: err.message });
    }
};
