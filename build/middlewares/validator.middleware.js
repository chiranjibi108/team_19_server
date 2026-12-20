import CustomError from "../utils/customError.util.js";
export const validator = (schema) => {
    return (req, _, next) => {
        const result = schema.safeParse({
            body: req.body,
            query: req.query,
            params: req.params,
        });
        if (!result.success) {
            const errors = result.error.issues.map(({ message, path }) => {
                return {
                    message,
                    path: path.join("."),
                };
            });
            next(new CustomError(errors[0].message, 400, errors));
        }
        else {
            req.body = result.data.body;
            req.params = result.data.params;
            next();
        }
    };
};
//# sourceMappingURL=validator.middleware.js.map