import React, { useEffect, useState } from 'react';
import { getEmployeesApi, deleteEmployeesApi } from '../services/api';
import { Link } from 'react-router-dom';
function Elist() {

  const [data, setData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [del, setDel] = useState({});

  useEffect(() => {
    getData();
  }, [del]);

  const getData = async () => {
    const result = await getEmployeesApi();
    if (result.status === 200) {
      setData(result.data);
      setFilteredData(result.data);
    }
  };

  const deleteemp = async (id) => {
    const result = await deleteEmployeesApi(id);
    if (result.status === 200) {
      setDel(result);
    }
  };

  const handleSearch = (e) => {
    const search = e.target.value.toLowerCase();
    const filtered = data.filter((item) =>
      item.name.toLowerCase().includes(search)
    );
    setFilteredData(filtered);
  };

  return (
    <>
      <div className="container mt-4">
        <h2>Employee List</h2>
        <div className="input-group mb-3">
          <input
            type="text"
            className="form-control"
            placeholder="Search"
            aria-label="Search"
            onChange={handleSearch}
          />
        </div>
      </div>
      <div className='container-sm'>
        {
          filteredData.length > 0 ? (
            <div className='table-responsive'>
              <table className="table table-secondary table-bordered table-striped">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Position</th>
                    <th>Department</th>
                    <th>Salary</th>
                    <th>Date of Joining</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {filteredData.map((item) => (
                    <tr key={item.id}>
                      <td>{item.name}</td>
                      <td>{item.email}</td>
                      <td>{item.pos}</td>
                      <td>{item.dept}</td>
                      <td>{item.sal}</td>
                      <td>{item.doj}</td>
                      <td>
                        <Link to={`/employee/${item.id}`}>
                          <button className="btn btn-success">View</button>
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <h3 className='text-danger'>No Employees</h3>
          )
        }
      </div>
    </>
  )
}

export default Elist
