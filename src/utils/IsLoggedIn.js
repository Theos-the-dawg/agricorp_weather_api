const isAuthenticated = (req, res, next) => {
    if (req.session.user) {
        return next();
    }
    res.status(401).send('Access denied. Please log in.');
};

module.exports =  isAuthenticated;





