const supabase = require('../services/supabaseClient');

const authMiddleware = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
      return res.status(401).json({ error: 'Authorization required' });
    }

    const token = authHeader.split(' ')[1];
    if (!token) {
      return res.status(401).json({ error: 'Invalid authorization header' });
    }

    const { data: authData, error: authError } = await supabase.auth.getUser(token);
    if (authError || !authData?.user) {
      return res.status(401).json({ error: 'Invalid or expired token' });
    }

    const authId = authData.user.id;
    const { data: userData, error: userError } = await supabase
      .from('users')
      .select('id, email, full_name, school_id, user_roles(role_id, roles(key, name))')
      .eq('auth_id', authId)
      .single();

    if (userError || !userData) {
      return res.status(403).json({ error: 'User profile not found' });
    }

    const roles = (userData.user_roles || []).map((userRole) => userRole.roles?.key).filter(Boolean);

    req.user = {
      id: userData.id,
      auth_id: authId,
      email: userData.email,
      full_name: userData.full_name,
      school_id: userData.school_id,
      roles,
      role: roles[0] || 'user'
    };

    next();
  } catch (error) {
    next(error);
  }
};

const requireRole = (allowedRoles = []) => {
  return (req, res, next) => {
    if (!req.user) return res.status(401).json({ error: 'Unauthorized' });
    if (allowedRoles.length > 0 && !allowedRoles.some((role) => req.user.roles.includes(role))) {
      return res.status(403).json({ error: 'Forbidden' });
    }
    next();
  };
};

module.exports = {
  authMiddleware,
  requireRole
};
