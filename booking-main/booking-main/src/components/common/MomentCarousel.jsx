import React from 'react';
import { Card, Col } from 'react-bootstrap';
import Carousel from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';

const MomentCarousel = () => {

    const moments = [
        {
            id: 1,
            photo: 'https://creativelayers.net/themes/swiss-resort-html/img/cards/2/1.png',
        },
        {
            id: 2,
            photo: 'https://creativelayers.net/themes/swiss-resort-html/img/cards/2/9.png',
        },
        {
            id: 3,
            photo: 'https://creativelayers.net/themes/swiss-resort-html/img/cards/2/3.png',
        },
        {
            id: 4,
            photo: 'https://creativelayers.net/themes/swiss-resort-html/img/cards/2/4.png',
        },
        {
            id: 5,
            photo: 'https://creativelayers.net/themes/swiss-resort-html/img/cards/2/5.png',
        },
        {
            id: 6,
            photo: 'https://creativelayers.net/themes/swiss-resort-html/img/cards/2/6.png',
        },
        {
            id: 7,
            photo: 'https://creativelayers.net/themes/swiss-resort-html/img/cards/2/7.png',
        },
        {
            id: 8,
            photo: 'https://creativelayers.net/themes/swiss-resort-html/img/cards/2/8.png',
        },
    ];

    const responsive = {
        desktop: {
            breakpoint: { max: 3000, min: 1024 },
            items: 4,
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
            <h1 className='text-center'>Những Khoảnh Khắc Đáng Nhớ Tại Khách Sạn</h1>
            <Carousel responsive={responsive} infinite={true} autoPlay={true} autoPlaySpeed={3000} itemClass="d-flex align-items-end">
                {moments.map((moment) => (
                    <Col key={moment.id} className='mb-4 d-flex justify-content-center align-items-end'>
                        <Card className='mx-2'>
                            <Card.Img src={moment.photo} alt='Room Photo' style={{borderRadius:"3px"}} />
                        </Card>
                    </Col>
                ))}
            </Carousel>
        </>
    );
};

export default MomentCarousel;
