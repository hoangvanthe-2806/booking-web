import React from 'react'
import { Card, CardBody, Col, Container, Row } from 'react-bootstrap'
import Header from './Header'
import { FaClock, FaCocktail, FaParking, FaSnowflake, FaTshirt, FaUtensils, FaWifi } from 'react-icons/fa'

const HotelService = () => {
    return (
        <>
            <Container className='mb-2 '>
                <Header title={"Dịch Vụ Của Chúng Tôi"} />
                <Row>
                    <h4 className='text-center'>
                        Dịch vụ tại <span className='hotel-color'>Irena - </span> Hotel
                        <span className='gap-2'>
                            <FaClock />  -  Quầy lễ tân 24 giờ
                        </span>
                    </h4>
                </Row>
                <hr />
                <Row xs={1} md={2} lg={3} className='g-4 mt-2'>
                    {[{
                        icon: <FaWifi />,
                        title: 'Wifi',
                        text: 'Kết nối internet tốc độ cao.'
                    }, {
                        icon: <FaUtensils />,
                        title: 'Bữa sáng',
                        text: 'Bắt đầu ngày mới với bữa sáng buffet thịnh soạn.'
                    }, {
                        icon: <FaTshirt />,
                        title: 'Giặt ủi',
                        text: 'Giữ quần áo của bạn sạch sẽ và tươi mới với dịch vụ giặt ủi.'
                    }, {
                        icon: <FaCocktail />,
                        title: 'Mini-Bar',
                        text: 'Thưởng thức đồ uống hoặc đồ ăn nhẹ từ mini-bar trong phòng.'
                    }, {
                        icon: <FaParking />,
                        title: 'Bãi đỗ xe',
                        text: 'Đỗ xe thuận tiện tại bãi đỗ xe trong khuôn viên.'
                    }, {
                        icon: <FaSnowflake />,
                        title: 'Điều hòa',
                        text: 'Giữ mát mẻ và thoải mái với hệ thống điều hòa.'
                    }].map((service, index) => (
                        <Col key={index} className='d-flex align-items-stretch'>
                            <Card className='flex-fill'>
                                <Card.Body>
                                    <Card.Title className='hotel-color'>
                                        {service.icon} {service.title}
                                    </Card.Title>
                                    <Card.Text>
                                        {service.text}
                                    </Card.Text>
                                </Card.Body>
                            </Card>
                        </Col>
                    ))}
                </Row>
            </Container>
            <hr />
        </>
    )
}

export default HotelService