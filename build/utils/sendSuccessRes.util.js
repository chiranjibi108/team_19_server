export const sendSuccessResponse = (res, resData) => {
    res.status(resData.statusCode).json({
        message: resData.message,
        status: "SUCCESS",
        data: resData.data,
        success: true,
    });
};
//# sourceMappingURL=sendSuccessRes.util.js.map