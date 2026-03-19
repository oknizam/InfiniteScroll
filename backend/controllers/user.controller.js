const mysqlConnection = require("../dbConnection");

// using page (offset and limit)
async function getUsersV1(req, res) {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;

    const offset = (page - 1) * limit;

    const [countData] = await mysqlConnection.query('select count(*) as totalCount from users order by id');

    const [rows] = await mysqlConnection.query('select * from users order by id limit ? offset ?', [limit, offset]);

    return res.status(200).json({
      data: rows,
      count: countData[0].totalCount,
    })
  }
  catch (err) {
    console.log("error in user v1 api: ", err)
    return res.status(500).json({ message: 'error in fetching users' })
  }
}

// using cursor(offset and limit)

async function getUsersV2(req, res) {
  try {
    const cursor = parseInt(req.query.cursor) || 0;
    const limit = parseInt(req.query.limit) || 10;

    const [countData] = await mysqlConnection.query('select count(*) as totalCount from users order by id');

    const [rows] = await mysqlConnection.query('select * from users where id > ? order by id limit ? ', [cursor, limit]);

    return res.status(200).json({
      data: rows,
      count: countData[0].totalCount,
      nextCursor: rows.length ? rows[rows.length - 1].id : null
    })
  }
  catch (err) {
    console.log("error in user v1 api: ", err)
    return res.status(500).json({ message: 'error in fetching users' })
  }
}



module.exports = { getUsersV1, getUsersV2 }