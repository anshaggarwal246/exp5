const errorHandler = (err, req, res, next) => {
  console.error(err.stack);
  const status = err.status || 500;
  res.status(status).render('error', {
    message: err.message || 'Something went wrong',
    status
  });
};

module.exports = errorHandler;
