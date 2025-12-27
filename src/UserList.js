import React from 'react'

const UserList = ({list}) => {
  return (
    <div>UserList
        <div>
            {list.map((el)=><h6>{el.id},{el.name},{el.username},{el.email}</h6>)}
        </div>
    </div>
  )
}

export default UserList