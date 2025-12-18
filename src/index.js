import express from 'express' //sử dụng cú pháp import thay vì require do đã khai báo "type": "module" trong package.json
import morgan from 'morgan' //import morgan để log các request HTTP
import staffRouter from './routers/staffRouter.js' //import router danh mục
import bodyParser from 'body-parser'

const app = express() // thực thi express và nó sẻ trả về 1 đối tượng app 
// đối tượng này với những phương thức để xây dựng ứng dụng web
app.use(morgan('combined')) // xử dụng để xem log của resquest HTTP
app.use(bodyParser.urlencoded({ extended: false })) // Sử dụng body-parser để phân tích cú pháp URL-encoded trong các yêu cầu đến
app.use(bodyParser.json()) // Sử dụng body-parser để phân tích cú pháp JSON trong các yêu cầu đến

app.use('/staff/', staffRouter) // sử dụng router danh mục với tiền tố là /staff

app.listen(3005,()=>{
    console.log('Product service is running on localhost:3005');
}); // lắng nghe cổng 3001
