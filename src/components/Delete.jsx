import React, { useEffect, useState } from 'react'
import { getEmployeesApi } from '../services/api'
import { deleteEmployeesApi } from '../services/api';

function Delete() {
    const [data, setData] = useState([])
    const [del, setDel] = useState({})

    useEffect(() => {
        getData()
    }, [del])

    const getData = async () => {
        const result = await getEmployeesApi()
        if (result.status == 200) {
            setData(result.data)
        }
    }

    const deleteemp = async (id) => {
        const result = await deleteEmployeesApi(id)
        if (result.status == 200) {
            setDel(result)
        }
    }

    return (
        <>
            <div className='container mt-3' style={{ height: '100vh', width: '100vw' }}>
                <div className='row justify-content-between'>
                    <h2>Employees</h2>
                </div>
                <div className='container-fluid border shadow mt-4'>
                    {data.length > 0 ? (
                        <div className='row'>
                            {data.map(item => (
                                <div className='col-md-3 col-sm-6 mb-4 mt-4'>
                                    <div className="d-flex" style={{ height: '100%', width: '100%' }}>
                                        <div className="card" style={{ height: '100%', width: '100%' }}>
                                            <div className="card-header">
                                                <h2>{item?.name}</h2>
                                            </div>
                                            <p><strong>Email:</strong> {item?.email}</p>
                                            <p><strong>Pos:</strong> {item?.pos}</p>
                                            <p><strong>Department:</strong> {item?.dept}</p>
                                            <p><strong>Salary:</strong> {item?.sal}</p>
                                            <p><strong>Date of Joining:</strong> {item?.doj}</p>
                                            <div className="card-footer">
                                                <button className='btn btn-danger flex-grow-1' onClick={() => { deleteemp(item.id) }}>
                                                    <i className="fa-solid fa-trash fa-lg" style={{ color: "#fff" }} />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <h3 className='text-danger'>No Employees</h3>
                    )}
                </div>
            </div>
        </>
    )
}

export default Delete