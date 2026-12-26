export const rateLimiter = async (req, res, next) => {
    try {
        return next();
    } catch (error) {
        return next();
    }
};

export default rateLimiter;
