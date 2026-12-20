export const asyncHandler = (fn) => {
    return (req, res, next) => {
        // try {
        //    return fn(req,res,next);   
        // }catch(error){
        //     next(error);
        // }
        Promise.resolve(fn(req, res, next)).catch((error) => next(error));
    };
};
//# sourceMappingURL=asyncHandler.util.js.map