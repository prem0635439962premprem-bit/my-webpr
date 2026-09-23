const {pool} = require('./conn');

async function login(username, password) {
    let conn = await pool.getConnection();
    try {
        const [result] = await conn.query(
            'SELECT * FROM user WHERE username = ? AND password = ?',
            [username, password]
        );
        return result[0] || null;
    } finally {
        conn.release();
    }
}

async function register(user_id, username, password, email, address) {
  let conn = await pool.getConnection();
  try {
    const [result] = await conn.query(
      'INSERT INTO user (user_id, username, password, email, address) VALUES (?, ?, ?, ?, ?)',
      [user_id, username, password, email, address]
    );
    return { insertId: result.insertId, user_id, username, password, email, address };
  } finally {
    conn.release();
  }
}

async function updateUser(user_id, username, password, email, address) {
  let conn = await pool.getConnection();
  try {
    const [result] = await conn.query(
      'UPDATE user SET username = ?, password = ?, email = ?, address = ? WHERE user_id = ?',
      [username, password, email, address, user_id]
    );
    return result.affectedRows > 0;
  } finally {
    conn.release();
  }
}

async function deleteUser(user_id) {
    let conn = await pool.getConnection();
    try {
        const [result] = await conn.query(
            'DELETE FROM user WHERE user_id = ?',
            [user_id]
        );
        return result.affectedRows > 0;
    } finally {
        conn.release();
    }
}

module.exports = { login, register, updateUser, deleteUser };