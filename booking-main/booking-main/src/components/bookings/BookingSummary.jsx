import moment from 'moment'
import React, { useEffect, useState } from 'react'
import { Button } from 'react-bootstrap'
import { useNavigate } from 'react-router-dom'
import { PayPalScriptProvider, PayPalButtons } from "@paypal/react-paypal-js"

const BookingSummary = ({ booking, payment, isFormValid, onConfirm }) => {
    const checkInDate = moment(booking.checkInDate)
    const checkOutDate = moment(booking.checkOutDate)
    const numberOfDays = checkOutDate.diff(checkInDate, "days")
    const [isBookingConfirmed, setIsBookingConfirmed] = useState(false)
    const [isProcessingPayment, setIsProcessingPayment] = useState(false)
    const navigate = useNavigate()

    // const handleConfirmBooking = () => {
    //     setIsProcessingPayment(true)
    //     setTimeout(() => {
    //         setIsProcessingPayment(false)
    //         setIsBookingConfirmed(true)
    //         onConfirm()
    //     }, 3000)
    // }

    const handleApprove = (data, actions) => {
        return actions.order.capture().then(() => {
            setIsProcessingPayment(false)
            setIsBookingConfirmed(true)
            onConfirm()
        })
    }


    useEffect(() => {
        if (isBookingConfirmed) {
            navigate("/booking-success")
        }
    }, [isBookingConfirmed, navigate])



    return (
        <div className='card card-body mt-5'>
            <h4>Tóm Tắt Đặt Phòng</h4>
            <p>Họ và tên : <strong>{booking.guestFullName}</strong></p>
            <p>Email : <strong>{booking.guestEmail}</strong></p>
            <p>Ngày nhận phòng : <strong>{moment(booking.checkInDate).format("DD/MM/YYYY")}</strong></p>
            <p>Ngày trả phòng : <strong>{moment(booking.checkOutDate).format("DD/MM/YYYY")}</strong></p>
            <p>Số ngày : <strong>{numberOfDays}</strong></p>
            <div>
                <h5>Số lượng khách:</h5>
                <strong>
                    Người lớn : {booking.numOfAdults}
                </strong>
                <br />
                <strong>
                    Trẻ em : {booking.numOfChildren}
                </strong>
            </div>
            {payment > 0 ? (
                <>
                    <p>
                        Tổng thanh toán: <strong>${payment}</strong>
                    </p>
                    {isFormValid && !isBookingConfirmed ? (
                        <PayPalScriptProvider options={{ "client-id": "AdwDrwu8oq4HnMX3qYyZtDxSDSXCl-HlxEqV4U4Lp5fBwX3fV4unuh1PI3alPpXM_5xGoR-AW2zttsOg" }}>
                            <PayPalButtons
                                createOrder={(data, actions) => {
                                    return actions.order.create({
                                        purchase_units: [{
                                            amount: {
                                                value: payment.toString(),
                                            },
                                        }],
                                    })
                                }}
                                onApprove={handleApprove}
                                onError={(err) => {
                                    console.error("PayPal Checkout onError", err)
                                    setIsProcessingPayment(false)
                                }}
                                onClick={() => {
                                    setIsProcessingPayment(true)
                                }}
                            />
                        </PayPalScriptProvider>
                    ) : isBookingConfirmed ? (
                        <div className='d-flex justify-content-center align-items-center'>
                            <div className='spinner-border text-primary' role='status'>
                                <span className='sr-only'>
                                    Loading
                                </span>
                            </div>
                        </div>
                    ) : null}
                </>
            ) : (
                <p className='text-danger'>
                    Ngày trả phòng phải sau ngày nhận phòng
                </p>
            )}
        </div>
    )
}

export default BookingSummary