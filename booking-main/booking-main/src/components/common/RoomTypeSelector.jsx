import React, { useEffect, useState } from 'react'
import { getRoomTypes } from '../utils/ApiFunctions'

const RoomTypeSelector = ({ handleRoomInputChange, newRoom }) => {
  const [roomTypes, setRoomTypes] = useState([""])
  const [showNewRoomTypeInput, setShowNewRoomTypesInput] = useState(false)
  const [newRoomType, setNewRoomType] = useState("")

  useEffect(() => {
    getRoomTypes().then((data) => {
      setRoomTypes(data)
    })
  }, [])

  const handleNewRoomInputChange = (e) => {
    setNewRoomType(e.target.value)
  }

  const handleAddNewRoomType = () => {
    if (newRoomType !== "") {
      setRoomTypes([...roomTypes, newRoomType])
      setNewRoomType("")
      setShowNewRoomTypesInput(false)
    }
  }

  return (
    <>
      {roomTypes.length > 0 && (
        <div>
          <select
            name="roomType"
            id="roomType"
            value={newRoom.roomType}
            className='form-control'
            onChange={(e) => {
              if (e.target.value === "Add New") {
                setShowNewRoomTypesInput(true)
              } else {
                handleRoomInputChange(e)
              }
            }}>
            <option value={""}>chọn loại phòng</option>
            <option value={"Add New"}> Thêm mới</option>
            {roomTypes.map((type, index) => (
              <option key={index} value={type}> {type} </option>
            ))}
          </select>
          {showNewRoomTypeInput && (
            <div className='input-group'>
              <input
                className='form-control'
                type='text'
                placeholder='Nhập loại phòng mới'
                onChange={handleNewRoomInputChange} />
              <button className='btn btn-hotel' type='button' onClick={handleAddNewRoomType}> Thêm</button>
            </div>
          )}
        </div>
      )}

    </>
  )
}

export default RoomTypeSelector