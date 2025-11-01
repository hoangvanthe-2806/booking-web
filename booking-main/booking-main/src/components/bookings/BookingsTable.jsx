import moment from 'moment';
import React, { useState, useEffect } from "react"
import DateSlider from "../common/DateSlider"

const BookingsTable = ({ bookingInfo, handleBookingCancellation }) => {
	const [filteredBookings, setFilteredBookings] = useState(bookingInfo)

	const filterBookings = (startDate, endDate) => {
        let filtered = bookingInfo;
        if (startDate && endDate) {
            filtered = bookingInfo.filter((booking) => {
                const bookingStartDate = new Date(booking.checkIndate);
                const bookingEndDate = new Date(booking.checkOutdate);
                return (
                    bookingStartDate >= startDate && bookingEndDate <= endDate && bookingEndDate > startDate
                );
            });
        }
        setFilteredBookings(filtered);
    };

	useEffect(() => {
		setFilteredBookings(bookingInfo)
	}, [bookingInfo])

	return (
		<section className="p-4">
			<DateSlider onDateChange={filterBookings} onFilterChange={filterBookings} />
			<table className="table table-bordered table-hover shadow">
				<thead>
					<tr>
						<th>STT</th>
						<th>Mã đặt phòng</th>
						<th>Tên phòng</th>
						<th>Loại phòng</th>
						<th>Ngày nhận phòng</th>
						<th>Ngày trả phòng</th>
						<th>Tên khách hàng</th>
						<th>Email</th>
						<th>Người lớn</th>
						<th>Trẻ em</th>
						<th>Tổng khách</th>
						<th>Mã xác nhận</th>
						<th colSpan={2}>Thao tác</th>
					</tr>
				</thead>
				<tbody className="text-center">
					{filteredBookings.map((booking, index) => (
						<tr key={booking.bookingId}>
							<td>{index + 1}</td>
							<td>{booking.bookingId}</td>
							<td>{booking.room.name}</td>
							<td>{booking.room.roomType}</td>
							<td>{moment(booking.checkIndate).subtract(1, 'month').format('DD/MM/YYYY')}</td>
              				<td>{moment(booking.checkOutdate).subtract(1, 'month').format('DD/MM/YYYY')}</td>
							<td>{booking.guestFullname}</td>
							<td>{booking.guestEmail}</td>
							<td>{booking.numOfAdults}</td>
							<td>{booking.numOfChildren}</td>
							<td>{booking.totalNumOfGuest}</td>
							<td>{booking.bookingConfirmationCode}</td>
							<td>
								<button
									className="btn btn-danger btn-sm"
									onClick={() => handleBookingCancellation(booking.bookingId)}>
									Hủy
								</button>
							</td>
						</tr>
					))}
				</tbody>
			</table>
			{filteredBookings.length === 0 && <p className="text-center">Không tìm thấy đặt phòng nào trong khoảng thời gian đã chọn</p>}
		</section>
	)
}

export default BookingsTable