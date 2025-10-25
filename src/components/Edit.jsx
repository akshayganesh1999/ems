import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import Form from 'react-bootstrap/Form';
import { getEmployeesApi } from '../services/api';
import { deleteEmployeesApi } from '../services/api';
import { updateEmployeesApi } from '../services/api';

function Edit() {

  const [data, setData] = useState([]);
  const [del, setDel] = useState({})
  const [show, setShow] = useState(false);
  const [currentEmployee, setCurrentEmployee] = useState({});

  useEffect(() => {
    getData();
  }, [del]);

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

  const handleClose = () => setShow(false);
  const handleShow = (employee) => {
    setCurrentContact(employee);
    setShow(true);
  };

  const handleUpdateEmployee = async () => {
    const result = await updateEmployeesApi(currentEmployee.id, currentEmployee);
    if (result.status == 200) {
      getData();
      console.log("Employee details updated successfully:", result.data);
      handleClose();
    }
  };

  const handleChange = (e) => {
    setCurrentEmployee({ ...currentEmployee, [e.target.name]: e.target.value });
  };

  return (
    <>
      <div className='container-fluid mt-2 p-3' style={{ height: '100vh', width: 'auto' }}>
        <div className="col mt-3 mb-5">
          <h2>Employee</h2>
        </div>
        {data.length > 0 ? (
          <div className='row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4'>
            {data.map(item => (
              <div key={item.id}>
                <Card className='bg-light'>
                  <Card.Body className='mt-0'>
                    <ul className='list-group'>
                      <li className='list-group-item list-group-item-action'>
                        Name: <span>{item.name}</span>
                      </li>
                      <li className='list-group-item list-group-item-action'>
                        Email: <span>{item.email}</span>
                      </li>
                      <li className='list-group-item list-group-item-action'>
                        Position: <span>{item.pos}</span>
                      </li>
                      <li className='list-group-item list-group-item-action'>
                        Department: <span>{item.dept}</span>
                      </li>
                      <li className='list-group-item list-group-item-action'>
                        Salary: <span>{item.sal}</span>
                      </li>
                      <li className='list-group-item list-group-item-action'>
                        Date of Joining: <span>{item.doj}</span>
                      </li>
                    </ul>
                  </Card.Body>
                  <Card.Footer className="d-flex justify-content-between">
                    <Link to="#" className='btn btn-info me-1 flex-grow-1' onClick={() => handleShow(item)}>
                      <i className="fa-solid fa-pen fa-lg" style={{ color: "#00060f" }} />
                    </Link>
                    <button className='btn btn-danger flex-grow-1' onClick={() => { deleteemp(item.id) }}>
                      <i className="fa-solid fa-trash fa-lg" style={{ color: "#fff" }} />
                    </button>
                  </Card.Footer>
                </Card>
              </div>
            ))}
          </div>
        ) : (
          <h3 className='text-danger'>No Employees</h3>
        )}
      </div>

      {/* Modal */}
      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Edit Employee</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group controlId="formName">
              <Form.Label>Name</Form.Label>
              <Form.Control
                type="text"
                name="name"
                value={currentEmployee.name || ''}
                onChange={handleChange}
              />
            </Form.Group>
            <Form.Group controlId="formEmail" className="mt-3">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                name="email"
                value={currentEmployee.email || ''}
                onChange={handleChange}
              />
            </Form.Group>
            <Form.Group controlId="formName">
              <Form.Label>Position</Form.Label>
              <Form.Control
                type="text"
                name="position"
                value={currentEmployee.pos || ''}
                onChange={handleChange}
              />
            </Form.Group>
            <Form.Group controlId="formPhone" className="mt-3">
              <Form.Label>Department</Form.Label>
              <Form.Control
                type="text"
                name="department"
                value={currentEmployee.dept || ''}
                onChange={handleChange}
              />
            </Form.Group>
            <Form.Group controlId="formPhone" className="mt-3">
              <Form.Label>Salary</Form.Label>
              <Form.Control
                type="text"
                name="salary"
                value={currentEmployee.sal || ''}
                onChange={handleChange}
              />
            </Form.Group>
            <Form.Group controlId="formPhone" className="mt-3">
              <Form.Label>Date of Joining</Form.Label>
              <Form.Control
                type="text"
                name="doj"
                value={currentEmployee.doj || ''}
                onChange={handleChange}
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="primary" onClick={handleUpdateEmployee}>
            Save Changes
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  )
}

export default Edit