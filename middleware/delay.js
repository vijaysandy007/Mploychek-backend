const delayMiddleware = (req, res, next) => {
    try {
        const delay = parseInt(req.query.delay || req.headers['x-delay']) || 0;
        if (delay > 0) {
            setTimeout(() => next(), delay);
        } else {
            next();
        }
    } catch (error) {
        console.error("Error in delayMiddleware", error);
        return res.status(500).json({
            status: 500, success: false,
            message: "Something went wrong", error: error
        });
    }
};

module.exports = { delayMiddleware };
