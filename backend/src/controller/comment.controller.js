const commentService = require('../services/comment.service');
const { createCommentSchema } = require('../validations/comment.schema');

exports.addComment = async (req, res, next) => {
    try {
        const payload = createCommentSchema.parse(req.body);
        const comment = await commentService.addComment(
            req.params.id,
            payload
        );
        
        res.status(201).json(comment);
    } catch (err) {
        next(err);
    }
};

exports.getComments = async (req, res, next) => {
    try {
        const { page = 1, limit = 5 } = req.query;
        
        const comments = await commentService.getCommentsByTicket(
            req.params.id,
            {
                page: Number(page),
                limit: Number(limit)
            }
        );
        
        res.json(comments);
    } catch (err) {
        next(err);
    }
};
