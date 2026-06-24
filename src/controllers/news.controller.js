const newsService = require(
  '../services/news.service',
);

exports.createNews = async (
  req,
  res,
  next,
) => {
  try {
    const {
      title,
      content,
      categoryId,
      publishedAt,
    } = req.body;

    if (!title) {
      return res.status(400).json({
        success: false,
        message: 'Title is required',
      });
    }

    if (!content) {
      return res.status(400).json({
        success: false,
        message: 'Content is required',
      });
    }

    if (!categoryId) {
      return res.status(400).json({
        success: false,
        message:
          'Category Id is required',
      });
    }

    if (!publishedAt) {
      return res.status(400).json({
        success: false,
        message:
          'Published date is required',
      });
    }

    const newsId =
      await newsService.createNews(
        title,
        content,
        categoryId,
        publishedAt,
      );

    return res.status(201).json({
      success: true,
      message:
        'Breaking news created successfully',
      data: {
        id: newsId,
      },
    });
  } catch (error) {
    next(error);
  }
};

exports.getNewsByCategory =
  async (req, res, next) => {
    try {
      const category =
        req.query.category;

      const page =
        Number(req.query.page) || 1;

        const limit =
         Number(req.query.limit) || 10;

 

      if (!category) {
        return res.status(400).json({
          success: false,
          message:
            'Category query param is required',
        });
      }

      const result =
        await newsService.getNewsByCategory(
          category,
          page,
          limit,
        );

      return res.status(200).json({
        success: true,
        data: result.news,
        pagination:
          result.pagination,
      });
    } catch (error) {
      next(error);
    }
  };