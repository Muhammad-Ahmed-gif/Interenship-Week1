exports.success = (res, data, message = "Success") => {
  return res.json({
    status: "success",
    message,
    data,
    timestamp: new Date(),
  });
};

exports.error = (res, message = "Something went wrong", code = 500) => {
  return res.status(code).json({
    status: "error",
    message,
    timestamp: new Date(),
  });
};
