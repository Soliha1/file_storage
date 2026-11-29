const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();
const filespostMiddleware = async (req, res, next) => {
    const file = req.file;

    if (!file) {
        return res.status(400).json({
            success: false,
            message: "File not found"
        });
    }

    if (file.size > 50 * 1024 * 1024) {
        return res.status(400).json({
            success: false,
            message: "Size can not be more than 50 MB"
        });
    }

    next();
};

const getFileMiddleware = async (req, res, next) => {
    try {
        const file = await prisma.file.findUnique({
            where: {
                id: req.params.id
            }
        });

        if (!file) {
            return res.status(404).json({
                success: false,
                message: "File not found"
            });
        }

        req.currentFile = file;
        next();

    } catch (error) {
        next(error);
    }
};

module.exports = {
    filespostMiddleware,
    getFileMiddleware
};