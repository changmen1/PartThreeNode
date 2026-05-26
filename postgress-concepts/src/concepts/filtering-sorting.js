const db = require("../db/db");

//WHERE clause

async function getUsersWhere(condition) {
  const getUsersQuery = `
    SELECT * FROM users
    WHERE ${condition}
    `;

  try {
    const res = await db.query(getUsersQuery);
    return res.rows;
  } catch (e) {
    console.error(e);
  }
}

// ASC：表示按升序排序。 DESC：表示按降序排序。
async function getSortedUsers(column, order = "ASC") {
  const getSortedUsersQuery = `
    SELECT * FROM users
    ORDER BY ${column} ${order}
    `;

  try {
    const result = await db.query(getSortedUsersQuery);

    return result.rows;
  } catch (e) {
    console.error(e);
  }
}

async function getPaginatedUsers(limit, offset) {
  const getPaginatedQuery = `
    SELECT * FROM users
    LIMIT $1 OFFSET $2
    `;

  try {
    const result = await db.query(getPaginatedQuery, [limit, offset]);

    return result.rows;
  } catch (e) {
    console.error(e);
  }
}

module.exports = { getUsersWhere, getSortedUsers, getPaginatedUsers };
