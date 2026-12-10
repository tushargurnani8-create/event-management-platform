
import jwt from 'jsonwebtoken';
import Organization from '../models/Organization.js';

const protect = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        success: false,
        message: 'Please login to access this resource',
      });
    }

    const token = authHeader.split(' ')[1];

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    const organization = await Organization.findById(
      decoded.id
    ).select(
      '_id organizationName email phone logo description'
    );

    if (!organization) {
      return res.status(401).json({
        success: false,
        message: 'Organization not found',
      });
    }

    req.organization = organization;

    return next();

  } catch (error) {
    return res.status(401).json({
      success: false,
      message: 'Invalid or expired authentication token',
    });
  }
};

export default protect;
