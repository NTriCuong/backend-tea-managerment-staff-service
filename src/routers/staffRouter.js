import {getAllStaff, findStaffByStaffCode, createStaff, updateStaff, deleteStaffByStaffCode} from '../controllers/staffController.js';
import express from 'express' //sử dụng cú pháp import thay vì require do đã khai báo "type": "module" trong package.json
import {verifyAccessToken, requireAdminOrManager} from '../controllers/verifyAccessToken.js';

const toppingRouter = express.Router() // Tạo một Router cho topping
toppingRouter.get('/',verifyAccessToken, requireAdminOrManager, getAllStaff);
toppingRouter.get('/:staffCode',verifyAccessToken, requireAdminOrManager, findStaffByStaffCode);
toppingRouter.post('/', verifyAccessToken, requireAdminOrManager, createStaff); // tạo mới topping
toppingRouter.put('/:staffCode', verifyAccessToken, requireAdminOrManager, updateStaff);
toppingRouter.delete('/:staffCode', verifyAccessToken, requireAdminOrManager, deleteStaffByStaffCode);

export default toppingRouter;