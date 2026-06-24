exports.getPagination = (page, limit) => {
  page = Number(page) || 1;
  limit = Number(limit) || 10;

  return {
    page,
    limit,
    offset: (page - 1) * limit,
  };
};