const newsRepository = require(
  '../repositories/news.repository',
);

const categoryRepository = require(
  '../repositories/category.repository',
);

exports.createNews = async (
  title,
  content,
  categoryId,
  publishedAt,
) => {
  const category =
    await categoryRepository.findById(
      categoryId,
    );

  if (!category) {
    throw new Error(
      'Category does not exist',
    );
  }

  const id = await newsRepository.create({
    title,
    content,
    categoryId,
    publishedAt,
  });

  return id;
};

exports.getNewsByCategory = async (
  category,
  page,
  limit,
) => {
      page = Number(page);
  limit = Number(limit);
  const offset = (page - 1) * limit;

 

  const news =
    await newsRepository.findLatestByCategory(
      category,
      limit,
      offset,
    );

  const total =
    await newsRepository.countByCategory(
      category,
    );

  return {
    news,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(
        total / limit,
      ),
    },
  };
};