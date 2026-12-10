
import Organization from '../models/Organization.js';
import jwt from 'jsonwebtoken';

const generateToken = (id) => {
  if (!process.env.JWT_SECRET) {
    throw new Error('JWT_SECRET is missing from .env');
  }

  return jwt.sign(
    { id },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  );
};

// Organization Signup
export const signup = async (req, res) => {
  try {
    const {
      organizationName,
      email,
      phone,
      password,
      logo,
      description,
    } = req.body;

    if (!organizationName || !email || !phone || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please fill all required fields',
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        success: false,
        message: 'Password must be at least 8 characters',
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const existingOrganization = await Organization.findOne({
      email: normalizedEmail,
    });

    if (existingOrganization) {
      return res.status(409).json({
        success: false,
        message: 'Email is already registered',
      });
    }

    const organization = await Organization.create({
      organizationName: organizationName.trim(),
      email: normalizedEmail,
      phone: phone.trim(),
      password,
      logo: logo || '',
      description: description || '',
    });

    const token = generateToken(organization._id);

    return res.status(201).json({
      success: true,
      message: 'Organization registered successfully',
      token,
      organization: {
        id: organization._id,
        organizationName: organization.organizationName,
        email: organization.email,
        phone: organization.phone,
        logo: organization.logo,
        description: organization.description,
      },
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: 'Email is already registered',
      });
    }

    console.error('Signup error:', error.message);

    return res.status(500).json({
      success: false,
      message: 'Registration failed',
    });
  }
};

// Organization Login
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Email and password are required',
      });
    }

    const organization = await Organization.findOne({
      email: email.trim().toLowerCase(),
    }).select('+password');

    if (!organization) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password',
      });
    }

    const isPasswordValid = await organization.comparePassword(password);

    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password',
      });
    }

    const token = generateToken(organization._id);

    return res.status(200).json({
      success: true,
      message: 'Login successful',
      token,
      organization: {
        id: organization._id,
        organizationName: organization.organizationName,
        email: organization.email,
        phone: organization.phone,
        logo: organization.logo,
        description: organization.description,
      },
    });
  } catch (error) {
    console.error('Login error:', error.message);

    return res.status(500).json({
      success: false,
      message: 'Login failed',
    });
  }
};

// Get logged-in organization profile
export const getMe = async (req, res) => {
  return res.status(200).json({
    success: true,
    organization: req.organization,
  });
};
