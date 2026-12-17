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

const allowedFilters = {
  status: ['planning', 'active', 'completed', 'on-hold'],
  priority: ['low', 'medium', 'high', 'critical'],
  infrastructureType: [
    'transmission',
    'distribution',
    'substation',
    'generation'
  ]
};

const badRequest = (message) => {
  const error = new Error(message);
  error.statusCode = 400;
  return error;
};

const isObject = (value) =>
  value !== null &&
  typeof value === 'object' &&
  !Array.isArray(value);

const getProjectData = (body) => {
  if (!isObject(body)) {
    throw badRequest('Project data must be an object');
  }

  const data = {};

  for (const field of allowedFields) {
    if (Object.prototype.hasOwnProperty.call(body, field)) {
      data[field] = body[field];
    }
  }

  const stringFields = [
    'name',
    'description',
    'location',
    'infrastructureType',
    'status',
    'priority'
  ];

  for (const field of stringFields) {
    if (
      field in data &&
      typeof data[field] !== 'string'
    ) {
      throw badRequest(`${field} must be a string`);
    }
  }

  for (const field of ['name', 'location']) {
    if (field in data && !data[field].trim()) {
      throw badRequest(`${field} cannot be empty`);
    }
  }

  for (const field of ['totalBudget', 'spentAmount']) {
    if (
      field in data &&
      (
        !Number.isFinite(data[field]) ||
        data[field] < 0
      )
    ) {
      throw badRequest(
        `${field} must be a non-negative number`
      );
    }
  }

  for (const field of ['startDate', 'deadline']) {
    if (
      field in data &&
      data[field] !== null &&
      (
        typeof data[field] !== 'string' ||
        !Number.isFinite(Date.parse(data[field]))
      )
    ) {
      throw badRequest(`${field} must be a valid date`);
    }
  }

  if ('materials' in data) {
    if (!Array.isArray(data.materials)) {
      throw badRequest('Materials must be an array');
    }

    for (const material of data.materials) {
      if (!isObject(material)) {
        throw badRequest(
          'Each material must be an object'
        );
      }

      if (
        typeof material.name !== 'string' ||
        !material.name.trim()
      ) {
        throw badRequest('Material name is required');
      }

      for (const field of [
        'requiredQuantity',
        'availableQuantity',
        'costPerUnit'
      ]) {
        if (
          field in material &&
          (
            !Number.isFinite(material[field]) ||
            material[field] < 0
          )
        ) {
          throw badRequest(
            `Material ${field} must be a non-negative number`
          );
        }
      }
    }
  }

  return data;
};

const handleError = (res, error) => {
  if (error.statusCode === 400) {
    return res.status(400).json({
      message: error.message
    });
  }

  if (error.name === 'ValidationError') {
    return res.status(400).json({
      message: Object.values(error.errors)
        .map((item) =>
          item.name === 'CastError'
            ? `Invalid value for ${item.path}`
            : item.message
        )
        .join('; ')
    });
  }

  if (error.name === 'CastError') {
    return res.status(400).json({
      message: 'Invalid input format'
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
    const permittedQueryKeys = [
      'search',
      'status',
      'priority',
      'infrastructureType'
    ];

    for (const key of Object.keys(req.query)) {
      if (!permittedQueryKeys.includes(key)) {
        throw badRequest(
          'Unsupported query parameter'
        );
      }
    }

    const filter = {};

    for (const [field, values] of Object.entries(
      allowedFilters
    )) {
      const value = req.query[field];

      if (value === undefined || value === '') {
        continue;
      }

      if (
        typeof value !== 'string' ||
        !values.includes(value)
      ) {
        throw badRequest(`Invalid ${field} filter`);
      }

      filter[field] = value;
    }

    const search = req.query.search;

    if (search !== undefined) {
      if (
        typeof search !== 'string' ||
        search.length > 100
      ) {
        throw badRequest(
          'Search must be a string of up to 100 characters'
        );
      }

      if (search.trim()) {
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
      getProjectData(req.body)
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

    const data = getProjectData(req.body);

    if (Object.keys(data).length === 0) {
      throw badRequest('No valid update fields provided');
    }

    project.set(data);

    if (
      project.startDate &&
      project.deadline &&
      project.deadline < project.startDate
    ) {
      throw badRequest(
        'Deadline cannot be before the start date'
      );
    }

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