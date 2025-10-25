import { useState } from 'react'
import { toast } from 'react-toastify'
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import Form from 'react-bootstrap/Form';
import { useNavigate } from 'react-router-dom';
import { addEmployeeApi } from '../services/api';

function Add({ handleClose, fetchData }) {

    const [show, setShow] = useState(true);
    const navigate = useNavigate()

    const [add, setAdd] = useState({
        name: "", email: "", dept: "", pos: "", sal: "", doj: "",
    })

    const handleAdd = async () => {
        console.log(add)
        const { name, email, dept, pos, sal, doj} = add
        if (!name || !email || !dept || !pos || !sal || !doj) {
            toast.warning("Please fill all the fields")
        }
        else {
            const result = await addEmployeeApi(add)
            console.log(result)
            if (result.status === 201) {
                toast.success("Success!!!")
                setAdd({
                    name: "", email: "", dept: "", pos: "", sal: "", doj: ""
                })
                handleClose(); 
                if (fetchData) fetchData(); 
            } 
            else {
                toast.error("Uploading Failed!!!")
                console.log(result)
            }
        }
    }
    return (
        <>
            <Modal
                show={show}
                onHide={handleClose}
                backdrop="static"
                keyboard={false}
            >
                <Modal.Header closeButton>
                    <Modal.Title>Add Employee</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <FloatingLabel controlId="floatingtitle" label="Full Name" className="mb-3">
                        <Form.Control type="text" onChange={(e) => { setAdd({ ...add, name: e.target.value }) }} placeholder="Full Name" />
                    </FloatingLabel>
                    <FloatingLabel controlId="floatingimg" label="Email" className="mb-3">
                        <Form.Control type="text" onChange={(e) => { setAdd({ ...add, email: e.target.value }) }} placeholder="name@gmail.com" />
                    </FloatingLabel>
                    <FloatingLabel controlId="floatingdept" label="Department" className='mb-3'>
                        <Form.Control type="text" onChange={(e) => { setAdd({ ...add, dept: e.target.value }) }} placeholder="Dept" />
                    </FloatingLabel>
                    <FloatingLabel controlId="floatingemail" label="Position" className='mb-3'>
                        <Form.Control type="text" onChange={(e) => { setAdd({ ...add, pos: e.target.value }) }} placeholder="Post" />
                    </FloatingLabel>
                    <FloatingLabel controlId="floatingsal" label="Salary" className='mb-3'>
                        <Form.Control type="text" onChange={(e) => { setAdd({ ...add, sal: e.target.value }) }} placeholder="Salary" />
                    </FloatingLabel>
                    <FloatingLabel controlId="floatingdoj" label="Date of Joining">
                        <Form.Control type="text" onChange={(e) => { setAdd({ ...add, doj: e.target.value }) }} placeholder="Date of Joining" />
                    </FloatingLabel>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={handleClose}>
                        Close
                    </Button>
                    <Button variant="primary" onClick={handleAdd}>Upload</Button>
                </Modal.Footer>
            </Modal>
        </>
    )
}

export default Add