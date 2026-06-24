const categoryService = require(
  '../services/category.service',
);

exports.createCategory = async (
  req,
  res,
  next,
) => {
  try {
    const { name } = req.body;

    if (!name) {
      return res.status(400).json({
        success: false,
        message: 'Category name is required',
      });
    }

    const categoryId =
      await categoryService.createCategory(
        name,
      );

    return res.status(201).json({
      success: true,
      message:
        'Category created successfully',
      data: {
        id: categoryId,
      },
    });
  } catch (error) {
    next(error);
  }
};

exports.getCategories = async (
  req,
  res,
  next,
) => {
  try {
    const categories =
      await categoryService.getCategories();

    return res.status(200).json({
      success: true,
      data: categories,
    });
  } catch (error) {
    next(error);
  }
};