const teacherMiddleware = (req, res, next) => {
    console.log("User role:", req.user.role);
    if (req.user.role !== 'teacher') {
        return res.status(403).json({ error: 'Access denied. Only teachers are allowed to perform this action.' });
    }
    next();
};

module.exports = {
    teacherMiddleware
};
