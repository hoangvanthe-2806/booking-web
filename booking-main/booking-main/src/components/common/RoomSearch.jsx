import moment from 'moment'
import React, { useState } from 'react'
import { getAvailableRooms } from '../utils/ApiFunctions'
import { Button, Col, Container, Form, Row, Alert, Card, Spinner } from 'react-bootstrap'
import RoomTypeSelector from './RoomTypeSelector'
import RoomSearchResult from './RoomSearchResult'

const RoomSearch = () => {
    const [searchQuery, setSearchQuery] = useState({
        checkInDate: "",
        checkOutDate: "",
        roomType: ""
    })

    const [errorMessage, setErrorMessage] = useState("")
    const [availableRooms, setAvailableRooms] = useState([])
    const [isLoading, setIsLoading] = useState(false)

    const handleSearch = (e) => {
        e.preventDefault();
        const checkIn = moment(searchQuery.checkInDate);
        const checkOut = moment(searchQuery.checkOutDate);
        if (!checkIn.isValid() || !checkOut.isValid()) {
            setErrorMessage("Please, enter valid date range")
            return
        }
        if (!checkOut.isSameOrAfter(checkIn)) {
            setErrorMessage("Check-In date must come before check-out date")
            return
        }
        setIsLoading(true)
        getAvailableRooms(searchQuery.checkInDate, searchQuery.checkOutDate, searchQuery.roomType).then((response) => {
            setAvailableRooms(response.data)
            setTimeout(() => {
                setIsLoading(false)
            }, 2000)
        }).catch((error) => {
            console.log(error)
        }).finally(() => {
            setIsLoading(false)
        })
    }

    const handleInputChange = (e) => {
        const { name, value } = e.target
        setSearchQuery({ ...searchQuery, [name]: value })
        const checkInDate = moment(searchQuery.checkInDate)
        const checkOutDate = moment(searchQuery.checkOutDate)
        if (checkInDate.isValid() && checkOutDate.isValid()) {
            setErrorMessage("")
        }
    }

    const ClearSearch = () => {
        setSearchQuery({
            checkInDate: "",
            checkOutDate: "",
            roomType: ""
        })
        setAvailableRooms([])
    }

    return (
        <Container className="mt-5 py-5 shadow rounded" style={{ backgroundColor: "#f8f9fa" }}>
            <h3 className="text-center mb-4">Kiểm tra phòng trống</h3>
            <Form onSubmit={handleSearch}>
                <Row className='justify-content-center'>
                    <Col xs={12} md={3}>
                        <Form.Group controlId='checkInDate'>
                            <Form.Label>Ngày nhận phòng</Form.Label>
                            <Form.Control
                                type='date'
                                name='checkInDate'
                                value={searchQuery.checkInDate}
                                onChange={handleInputChange}
                                min={moment().format("YYYY-MM-DD")}
                                className="form-control-lg"
                            />
                        </Form.Group>
                    </Col>

                    <Col xs={12} md={3}>
                        <Form.Group controlId='checkOutDate'>
                            <Form.Label>Ngày trả phòng</Form.Label>
                            <Form.Control
                                type='date'
                                name='checkOutDate'
                                value={searchQuery.checkOutDate}
                                onChange={handleInputChange}
                                min={moment().format("YYYY-MM-DD")}
                                className="form-control-lg"
                            />
                        </Form.Group>
                    </Col>

                    <Col xs={12} md={3}>
                        <Form.Group>
                            <Form.Label>Loại phòng</Form.Label>
                            <div className='d-flex'>
                                <RoomTypeSelector
                                    handleRoomInputChange={handleInputChange}
                                    newRoom={searchQuery}
                                />
                            </div>
                            <Button variant='primary' type='submit' className="w-100 mt-3">
                                {isLoading ? <Spinner animation="border" size="sm" /> : "Tìm kiếm"}
                            </Button>
                        </Form.Group>
                    </Col>
                </Row>
            </Form>

            {errorMessage && <Alert variant="danger" className="mt-4">{errorMessage}</Alert>}

            {isLoading ? (
                <div className="text-center mt-4">
                    <Spinner animation="border" size="lg" />
                    <p>Đang tìm phòng trống...</p>
                </div>
            ) : availableRooms.length > 0 ? (
                <RoomSearchResult
                    results={availableRooms}
                    onClearSearch={ClearSearch}
                />
            ) : (
                <p className="text-center mt-4">Không có phòng trống cho ngày và loại phòng đã chọn.</p>
            )}
        </Container>
    )
}

export default RoomSearch
