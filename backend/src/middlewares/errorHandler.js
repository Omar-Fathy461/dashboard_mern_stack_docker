const errorHandler = (async_function) => {
    return (req, res, next) => {
        async_function(req, res, next).catch(err => next(err));
    };
};

export default errorHandler;