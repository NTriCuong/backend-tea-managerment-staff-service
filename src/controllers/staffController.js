import { getStaff, getStaffById, postStaff, putStaff, deleteStaff } from '../models/staffModels.js';

//toppings
const getAllStaff = async (req, res) => {
    try {
    const data = await getStaff();
    return res.status(200).json(data);
  } catch (error) {
    console.error("Error in getAllStaff:", error);
    return res.status(500).json({ message: "Server error: " + error.message });
  }
}
const findStaffByStaffCode = async (req, res) => {
    try {
    const { staffCode } = req.params;
    
    const rows = await getStaffById(staffCode);
    
    if (!rows || rows.length === 0) {
      return res.status(404).json({ message: "Staff not found" });
    }

    return res.status(200).json(rows[0]);
  } catch (error) {
    console.error("Error in findStaffByStaffCode:", error);
    return res.status(500).json({ message: "Server error: " + error.message });
  }
}
const createStaff = async (req, res) => {
  try {
    const b = req.body || {};

    if (!b.Full_name || !b.Gender || !b.Email) {
      return res.status(400).json({ message: "Thiếu dữ liệu để tạo mới 1 nhân viên" });
    }

    const payload = {
      fullName: b.Full_name,
      gender: b.Gender,
      birthDay: b.Birth_day,
      numberPhone: b.Number_phone,       
      email: b.Email,
      branchId: b.Branch_id,
      roleId: b.Role_id ?? null,   
    };

    const result = await postStaff(payload);

    return res.status(201).json({
      message: "Thêm nhân viên thành công",
      affectedRows: result.affectedRows,
      insertId: result.insertId,
    });
  } catch (error) {
    return res.status(500).json({ message: "Server error: " + error.message });
  }
};

const updateStaff = async (req, res) => {
    try {
    const { staffCode } = req.params;
    const data = req.body || {};

    const existing = await getStaffById(staffCode);
    if (!existing || existing.length === 0) {
      return res.status(404).json({ message: "Staff not found" });
    }

    await putStaff(staffCode, data);

    return res.status(200).json({ message: "Cập nhật nhân viên thành công" });
  } catch (error) {
    console.error("Error in updateStaff:", error);
    return res.status(500).json({ message: "Server error: " + error.message });
  }
} 
const deleteStaffByStaffCode = async (req, res) => {
    try {
    const { staffCode } = req.params;

    const existing = await getStaffById(staffCode);
    if (!existing || existing.length === 0) {
      return res.status(404).json({ message: "Staff not found" });
    }

    await deleteStaff(staffCode);

    return res.status(200).json({
      message: "Xóa nhân viên thành công",
    });
  } catch (error) {
    console.error("Error in deleteStaffByStaffCode:", error);
    return res.status(500).json({ message: "Server error: " + error.message });
  }
}
export {getAllStaff, findStaffByStaffCode, createStaff, updateStaff, deleteStaffByStaffCode};