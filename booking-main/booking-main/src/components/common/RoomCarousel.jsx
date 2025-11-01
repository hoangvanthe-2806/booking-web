import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'
import { getAllRooms } from '../utils/ApiFunctions'
import { Link } from 'react-router-dom'
import { Card, Carousel, Col, Container, Row } from 'react-bootstrap'

const RoomCarousel = () => {
    const [rooms, setRooms] = useState([{ id: "", roomType: "", roomPrice: "", photoUrl: "" }])
    const [errorMessage, setErrorMessage] = useState("")
    const [isLoading, setIsLoading] = useState(false)

    useEffect(() => {
        setIsLoading(true)
        getAllRooms().then((data) => {
            const sortedRooms = data.sort((a, b) => {
                return (Array.isArray(b.bookings) ? b.bookings.length : 0) - (Array.isArray(a.bookings) ? a.bookings.length : 0);
            });
            
            const topRooms = sortedRooms.slice(0, 8);
            setRooms(topRooms)
            setIsLoading(false)
        }).catch((error) => {
            setErrorMessage(error.message)
            setIsLoading(false)
        })
    }, [])
    if (isLoading) {
        return <div className='mt-5'>Đang tải phòng...</div>
    }
    if (errorMessage) {
        return <div className='text-danger mb-5 mt-5'>Lỗi : {errorMessage}</div>
    }
    console.log(rooms)
    return (
        <section className='bg-light mb-5 mt-5 shadow py-5'>
            <Container>
                <h1 className='text-center'>Khách Sạn Nổi Bật</h1>
                <Carousel indicators={false}>
                    {[...Array(Math.ceil(rooms.length / 4))].map((_, index) => (
                        <Carousel.Item key={index}>
                            <Row className='g-4 my-2'>
                                {rooms.slice(index * 4, index * 4 + 4).map((room) => (
                                    <Col key={room.id} xs={12} md={6} lg={3}>
                                        <Card className='d-flex flex-column h-100'>
                                            <Link to={`/room-detail/${room.id}`} >
                                                <Card.Img
                                                    variant='top'
                                                    src={room.photoUrl}
                                                    alt='Room Photo'
                                                    className='w-100'
                                                    style={{ height: '300px', objectFit: 'cover' }}
                                                />
                                            </Link>
                                            <Card.Body className='d-flex flex-column flex-grow-1'>
                                                <Card.Title className='hotel-color'>{room.name}</Card.Title>
                                                <Card.Subtitle className='my-2'>{room.roomType}</Card.Subtitle>
                                                <Card.Title className='room-price mt-auto'>${room.roomPrice} / Đêm</Card.Title>
                                                <div className='mt-3'>
                                                    <Link to={`/book-room/${room.id}`} className='btn btn-hotel btn-sm'>
                                                        Đặt ngay
                                                    </Link>
                                                </div>
                                            </Card.Body>
                                        </Card>
                                    </Col>
                                ))}
                            </Row>
                        </Carousel.Item>
                    ))}
                </Carousel>

            </Container>
                <Link to={"/browse-all-rooms"} className='hotel-color text-center ' style={{ display: 'block', width: '200px', margin: '0 auto' }}>
                    <strong className='mt-5'>Xem tất cả phòng</strong>
                </Link>
        </section>
    )
}

export default RoomCarousel