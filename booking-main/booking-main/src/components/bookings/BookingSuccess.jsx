import React from 'react'
import { useLocation } from 'react-router-dom'
import Header from '../common/Header'

const BookingSuccess = () => {
    const location = useLocation()
    const message = location.state?.message
    const error = location.state?.error
    return (
        <div className='container'>
            <Header title="Đặt Phòng Thành Công" />
            <div className='mt-5'>
                {message ? (
                    <div>
                        <h3 className='text-success'>Đặt Phòng Thành Công!</h3>
                        <p className='text-success'>{message}</p>
                    </div>
                ) : (
                    <div>
                        <h3 className='text-danger'>Lỗi Đặt Phòng!</h3>
                        <p className='text-success'>Phòng bạn đã chọn đã được đặt. Vui lòng chọn phòng khác. Số tiền sẽ được hoàn trả vào tài khoản thanh toán của bạn!</p>
                    </div>
                )}
            </div>

        </div>
    )
}

export default BookingSuccess