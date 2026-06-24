 

const categoryRepository = require(
  '../repositories/category.repository',
);

exports.createCategory = async (
  name,
) => {
  const existingCategory =
    await categoryRepository.findByName(
      name,
    );

  if (existingCategory) {
    throw new Error(
      'Category already exists',
    );
  }

  return await categoryRepository.create(
    name,
  );
};

exports.getCategories = async () => {
  return await categoryRepository.findAll();
};