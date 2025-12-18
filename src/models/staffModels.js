import pool from "../config/config.js";

// GET all toppings
const getStaff = async () => {
    const [rows] = await pool.query(
    `
    SELECT 
      s.Staff_code,
      s.Full_name,
      s.Gender,
      s.Birth_day,
      s.Number_phone,
      s.Email,
      s.Branch_id,
      b.Adress AS branchAddress,
      s.Role_id,
      r.Position AS role
    FROM STAFFS s
    LEFT JOIN BRANCHS b ON s.Branch_id = b.Branch_id
    LEFT JOIN ROLES r ON s.Role_id = r.Role_id
    ORDER BY s.Staff_code ASC
    `
  );
  return rows;
};

// GET Staff by id
const getStaffById = async (staffCode) => {
    const [rows] = await pool.query(
    `
    SELECT 
      s.Staff_code,
      s.Full_name,
      s.Gender,
      s.Birth_day,
      s.Number_phone,
      s.Email,
      s.Branch_id,
      b.Adress AS branchAddress,
      s.Role_id,
      r.Position AS role
    FROM STAFFS s
    LEFT JOIN BRANCHS b ON s.Branch_id = b.Branch_id
    LEFT JOIN ROLES r ON s.Role_id = r.Role_id
    WHERE s.Staff_code = ?
    LIMIT 1
    `,
    [staffCode]
  );
  return rows;
};

// CREATE Staff (Staff_id auto by trigger)
const postStaff = async (staffData) => {
    const {
    fullName,
    gender,
    birthDay,
    numberPhone,
    email,
    branchId,
    roleId,
  } = staffData;

  const [result] = await pool.query(
    `
    INSERT INTO STAFFS (Full_name, Gender, Birth_day, Number_phone, Email, Branch_id, Role_id)
    VALUES (?, ?, ?, ?, ?, ?, ?)
    `,
    [fullName, gender, birthDay, numberPhone, email, branchId, roleId]
  );

  return result;
};

// UPDATE Staff
const putStaff = async (staffCode, staffData) => {
    const {
    fullName,
    gender,
    birthDay,
    numberPhone,
    email,
    branchId,
    roleId,
  } = staffData;

  const [result] = await pool.query(
    `
    UPDATE STAFFS
    SET
      Full_name = ?,
      Gender = ?,
      Birth_day = ?,
      Number_phone = ?,
      Email = ?,
      Branch_id = ?,
      Role_id = ?
    WHERE Staff_code = ?
    `,
    [fullName, gender, birthDay, numberPhone, email, branchId, roleId, staffCode]
  );

  return result; 
};

// DELETE Staff
const deleteStaff = async (staffCode) => {
    const [result] = await pool.query(
    `DELETE FROM STAFFS WHERE Staff_code = ?`,
    [staffCode]
  );
  return result;
};

export { getStaff, getStaffById, postStaff, putStaff, deleteStaff };
