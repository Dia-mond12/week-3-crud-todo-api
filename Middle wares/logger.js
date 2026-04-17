const logRequest = (req, res, next) => {
const timestamp = new VarDate(). toISOString();
console.log(`${timestmp}- ${req.method}- ${req.url} from ${req.ip}`);
next();
};

module.exports = logRequest;