import React, { useEffect, useState } from 'react'
import BookingForm from './BookingForm'
import { useParams } from 'react-router-dom'
import { getRoomById } from '../utils/ApiFunctions'
import { FaCar, FaParking, FaTshirt, FaTv, FaUtensils, FaWifi, FaWineGlassAlt } from 'react-icons/fa'
import RoomCarousel from '../common/RoomCarousel'

const CheckOut = () => {
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(true)
  const [roomInfo, setRoomInfo] = useState({photo:"",roomType:"",roomPrice:""})

  const {roomId} = useParams()

  useEffect(() =>{
    setTimeout(() =>{
      getRoomById(roomId)
      .then((response) =>{
        setRoomInfo(response)
        setIsLoading(false)
      }).catch((error) =>{
        setError(error)
        setIsLoading(false)
      })
    },2000)
  },[roomId])

  return (
    <div>
      <section className='container'>
        <div className='row flex-column flex-md-row align-items-center'>
          <div className='col-md-4 mt-5 mb-5'>
            {isLoading ? (
              <p>Đang tải thông tin phòng</p>
            ) : error ? (
              <p>{error}</p>
            ): (
              <div className='room-info'>
                <img src={roomInfo.photoUrl} alt="Hình ảnh phòng"
                style={{width:"100%", height:"200px"}} />
                <table className='table table-bordered'>
                  <tbody>
                    <tr>
                      <th>Loại phòng:</th>
                      <th>{roomInfo.roomType}</th>
                    </tr>
                    <tr>
                      <th>Giá mỗi đêm:</th>
                      <th>${roomInfo.roomPrice}</th>
                    </tr>
                    <tr>
                      <th>Dịch vụ:</th>
                      <td>
                        <ul className='list-unstyled'>
                          <li>
                            <FaWifi/> Wifi
                          </li>
                          <li>
                            <FaTv/> Netflix Premium
                          </li>
                          <li>
                            <FaUtensils/> Bữa sáng
                          </li>
                          <li>
                            <FaWifi/> Wifi
                          </li>
                          <li>
                            <FaWineGlassAlt/> Mini bar
                          </li>
                          <li>
                            <FaCar/> Dịch vụ xe
                          </li>
                          <li>
                            <FaParking/> Bãi đỗ xe
                          </li>
                          <li>
                            <FaTshirt/> Giặt ủi
                          </li>
                        </ul>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            )}
          </div>
          <div className='col-md-8'>
          <BookingForm/>
          </div>          
        </div>
      </section>
    </div>
  )
}

export default CheckOut