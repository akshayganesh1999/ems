import React, { useState, useEffect } from 'react';
import Container from 'react-bootstrap/Container';
import Navbar from 'react-bootstrap/Navbar';
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import Add from '../components/Add';
import Edit from '../components/Edit';
import { deleteEmployeesApi, getEmployeesApi } from '../services/api';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

function Dashboard() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAdd, setShowAdd] = useState(false);
  const nav = useNavigate();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    const res = await getEmployeesApi();
    if (res?.data) {
      setEmployees(res.data);
    } else {
      toast.warning("Failed to fetch data!");
    }
    setLoading(false);
  };

  const handleDelete = async (id) => {
    const res = await deleteEmployeesApi(id);
    if (res.status === 200) {
      toast.success("Employee deleted!");
      fetchData();
    } else {
      toast.warning("Deletion failed!");
    }
  };

  const handleLogout = () => {
    sessionStorage.clear();
    nav('/');
  };

  const handleShowAdd = () => setShowAdd(true);
  const handleCloseAdd = () => setShowAdd(false);

  return (
    <>
      <Navbar className="bg-info">
        <Container>
          <Navbar.Brand href="#home">
            <i className="fa-solid fa-school fa-xl" style={{ color: "#63E6BE" }} />{' '}
            Employee Management
          </Navbar.Brand>
          <button className="btn btn-danger" onClick={handleLogout}>Logout</button>
        </Container>
      </Navbar>
      <div className="w-100 p-3">
        <div className="mb-3">
          <Button variant="info" onClick={handleShowAdd}>Add New Employee</Button>
        </div>
        {showAdd && <Add handleClose={handleCloseAdd} fetchData={fetchData} />}

        {loading ? (
          <div className="text-center text-info">Loading...</div>
        ) : employees.length ? (
          <div className="d-flex flex-wrap justify-content-center">
            {employees.map((employee) => (
              <Card key={employee.id} className="m-3" style={{ width: '18rem' }}>
                <Card.Img
                  variant="top"
                  src={employee.image || 'https://i.postimg.cc/KzS0g11t/5.jpg'}
                  alt="Employee Image"
                />
                <Card.Body>
                  <Card.Text><strong>Name:</strong> {employee.name}</Card.Text>
                  <Card.Text><strong>Email:</strong> {employee.email}</Card.Text>
                    <Card.Text><strong>Position:</strong> {employee.pos}</Card.Text>
                  <Card.Text><strong>Dept:</strong> {employee.dept}</Card.Text>
                    <Card.Text><strong>Salary:</strong> {employee.sal}</Card.Text>
                  <Card.Text><strong>Date of Joining:</strong> {employee.doj}</Card.Text>

                  <div className="d-flex justify-content-between">
                    <Edit employee={employee} />
                    <Button variant="danger" onClick={() => handleDelete(employee.id)}>
                      <i className="fa-solid fa-trash" />
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center text-danger">No Employees Added Yet!!</div>
        )}
      </div>
    </>
  );
}

export default Dashboard;