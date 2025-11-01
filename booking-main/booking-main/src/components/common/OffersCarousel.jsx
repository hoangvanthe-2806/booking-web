import React from 'react'
import { Button, Card, Col } from 'react-bootstrap';
import Carousel from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';

const OffersCarousel = () => {
    const offers = [
        {
            id: 1,
            photo: 'https://images.pexels.com/photos/3759660/pexels-photo-3759660.jpeg?auto=compress&cs=tinysrgb&w=600',
            description:"Yoga trên bãi biển",
            summer:"Có hiệu lực đến tháng 1/2022",
        },
        {
            id: 2,
            photo: 'https://images.pexels.com/photos/1604869/pexels-photo-1604869.jpeg?auto=compress&cs=tinysrgb&w=600',
            description:"Thể thao dưới nước",
            summer:"Có hiệu lực đến tháng 12/2022",
        },
        {
            id: 3,
            photo: 'https://images.pexels.com/photos/1540108/pexels-photo-1540108.jpeg?auto=compress&cs=tinysrgb&w=600',
            description:"Lặn biển",
            summer:"Có hiệu lực đến tháng 2/2022",
        },
        {
            id: 4,
            photo: 'https://images.pexels.com/photos/1752502/pexels-photo-1752502.jpeg?auto=compress&cs=tinysrgb&w=600',
            description:"Hoạt động đảo",
            summer:"Có hiệu lực đến tháng 2/2022",
        },
    ];
    const responsive = {
        desktop: {
            breakpoint: { max: 3000, min: 1024 },
            items: 3,
        },
        tablet: {
            breakpoint: { max: 1024, min: 464 },
            items: 1,
        },
        mobile: {
            breakpoint: { max: 464, min: 0 },
            items: 1,
        },
    };
  return (
    <>
    <h1 className='text-bold text-center'>Ưu Đãi Đặc Biệt</h1>
    <Carousel responsive={responsive} infinite={true} autoPlaySpeed={3000} itemClass="d-flex align-items-end">
            {offers.map((offer) => (
                <Col key={offer.id} className='mb-5' style={{ position: 'relative', paddingBottom: '50px' }}>
                    <Card className='mx-2'>
                        <Card.Img src={offer.photo} alt='Room Photo' className="img-fuild" style={{ borderRadius: "3px" }} />
                        <div className='position-absolute top-100 start-50 translate-middle w-100'>
                            <Card.Body className='text-center bg-mode shadow rounded mx-4 p-3' style={{ backgroundColor: 'rgba(255, 255, 255, 0.9)' }}>
                                <Card.Title className='mb-1'>{offer.description}</Card.Title>
                                <small>{offer.summer}</small>
                                <div className='mt-2'>
                                    <Button className='btn-sm btn-dark mb-0'>Xem ưu đãi</Button>
                                </div>
                            </Card.Body>
                        </div>
                    </Card>
                </Col>
            ))}
        </Carousel>
    </>
  )
}

export default OffersCarousel