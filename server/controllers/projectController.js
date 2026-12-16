const mongoose = require('mongoose');
const Project = require('../models/Project');

const allowedFields = [
  'name',
  'description',
  'location',
  'infrastructureType',
  'status',
  'priority',
  'startDate',
  'deadline',
  'totalBudget',
  'spentAmount',
  'materials'
];

const getProjectData = (body) => {
  const data = {};

  for (const field of allowedFields) {
    if (Object.prototype.hasOwnProperty.call(body, field)) {
      data[field] = body[field];
    }
  }

  return data;
};

const handleError = (res, error) => {
  if (
    error.name === 'ValidationError' ||
    error.name === 'CastError'
  ) {
    return res.status(400).json({
      message: error.message
    });
  }

  console.error(error);

  return res.status(500).json({
    message: 'Internal server error'
  });
};

// GET: Retrieve all projects
const getProjects = async (req, res) => {
  try {
    const {
      search,
      status,
      priority,
      infrastructureType
    } = req.query;

    const filter = {};

    if (status) filter.status = status;
    if (priority) filter.priority = priority;

    if (infrastructureType) {
      filter.infrastructureType = infrastructureType;
    }

    if (typeof search === 'string' && search.trim()) {
      const escapedSearch = search.trim().replace(
        /[.*+?^${}()|[\]\\]/g,
        '\\$&'
      );

      filter.$or = [
        {
          name: {
            $regex: escapedSearch,
            $options: 'i'
          }
        },
        {
          location: {
            $regex: escapedSearch,
            $options: 'i'
          }
        }
      ];
    }

    const projects = await Project.find(filter)
      .sort({ createdAt: -1 });

    res.status(200).json(projects);

  } catch (error) {
    handleError(res, error);
  }
};

// GET: Retrieve a single project
const getProjectById = async (req, res) => {
  try {
    if (!mongoose.isObjectIdOrHexString(req.params.id)) {
      return res.status(400).json({
        message: 'Invalid project ID'
      });
    }

    const project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({
        message: 'Project not found'
      });
    }

    res.status(200).json(project);

  } catch (error) {
    handleError(res, error);
  }
};

// POST: Create a project
const createProject = async (req, res) => {
  try {
    const project = await Project.create(
      getProjectData(req.body || {})
    );

    res.status(201).json(project);

  } catch (error) {
    handleError(res, error);
  }
};

// PUT: Update a project
const updateProject = async (req, res) => {
  try {
    if (!mongoose.isObjectIdOrHexString(req.params.id)) {
      return res.status(400).json({
        message: 'Invalid project ID'
      });
    }

    const project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({
        message: 'Project not found'
      });
    }

    project.set(getProjectData(req.body || {}));

    const updatedProject = await project.save();

    res.status(200).json(updatedProject);

  } catch (error) {
    handleError(res, error);
  }
};

// DELETE: Delete a project
const deleteProject = async (req, res) => {
  try {
    if (!mongoose.isObjectIdOrHexString(req.params.id)) {
      return res.status(400).json({
        message: 'Invalid project ID'
      });
    }

    const project = await Project.findByIdAndDelete(
      req.params.id
    );

    if (!project) {
      return res.status(404).json({
        message: 'Project not found'
      });
    }

    res.status(200).json({
      message: 'Project deleted successfully'
    });

  } catch (error) {
    handleError(res, error);
  }
};

module.exports = {
  getProjects,
  getProjectById,
  createProject,
  updateProject,
  deleteProject
};