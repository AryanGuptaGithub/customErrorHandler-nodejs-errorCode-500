// Please don't change the pre-written code

export class customErrorHandler extends Error {
  constructor(statusCode, errMessage) {
    super(errMessage);
    this.statusCode = statusCode;
  }
}

export const errorHandlerMiddleware = (err, req, res, next) => {
  if (err instanceof customErrorHandler && err.statusCode && err.message) {
    res.status(err.statusCode).json({ success: false, msg: err.message });
  } else {
    res.status(500).json({
      success: false,
      msg: "Oops! Something went wrong... Please try again later!"
    });
  }
};
