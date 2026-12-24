const userAuth = (req, res, next) => {
    const isAuthenticated = false; // Replace with actual authentication logic

    if (isAuthenticated) {
        
        next(); // Proceed to the next middleware or route handler
    } else {
        res.status(401).json({ message: 'Unauthorized' });
    }
}
module.exports = userAuth;