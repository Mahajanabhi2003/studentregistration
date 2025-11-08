import { useEffect, useState } from "react";
function Student() {
  const [student, setStudent] = useState({
    roll: 0,
    firstName: "",
    lastName: "",
    marks: 0,
  });
  const [studentData, setStudentData] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  const [above,setAbove] = useState(0);
  const [below,setBelow] = useState(0);

  useEffect(()=>{
    const ab = studentData.filter((std)=> std.marks>80).length;
    const bl = studentData.filter((std)=> std.marks<50).length;

    // alert("hilll");
    setAbove(ab)
    setBelow(bl)
  }, [studentData]);


  const inputHandler = (e) => {
    const { name, value } = e.target;
    setStudent((oldStudent) => ({ ...oldStudent, [name]: value }));
  };
  const register_update = (e) => {
    e.preventDefault(); // to prevent page reload on form submit
    if (editIndex === null) {
      setStudentData((oldData) => [...oldData, student]);
      reset();
    } else {
      const updatedArray = [...studentData];
      updatedArray[editIndex] = student;
      setEditIndex(null);
      reset();
      setStudentData(updatedArray);
    }

  };
  const reset = () => {
    setStudent({
      roll: 0,
      firstName: "",
      lastName: "",
      marks: 0,
    });
  };
  const deleteStudent = (index) => {
    let remainingStudents = studentData.filter((std, i) => i != index);
    setStudentData(remainingStudents);
    alert("Student Deleted !");
  };
  const showStudent = (index) => {
    const showStudent = studentData.find((std, i) => index === i);
    setStudent(showStudent);
    setEditIndex(index);

 
  };
  return (
    <div>
      <h1>Student Registration</h1>
      <form onSubmit={register_update}>
        <label> Roll No</label>
        <input
          type="number"
          name="roll"
          value={student.roll}
          onChange={inputHandler}
        />
        <label> First Name</label>
        <input
          type="text"
          name="firstName"
          value={student.firstName}
          onChange={inputHandler}
        />
        <label> Last Name</label>
        <input
          type="text"
          name="lastName"
          value={student.lastName}
          onChange={inputHandler}
        />
        <label> Marks</label>
        <input
          type="number"
          name="marks"
          value={student.marks}
          onChange={inputHandler}
        />
        <br /><br />
        <button type="submit" style={{ backgroundColor: "blue", color: "white" }}>
          {editIndex === null ? "Register" : "Update"}
        </button>
      </form>
      <br />
      {studentData.length > 0 ? (
        <table border={1} cellPadding={10} cellSpacing={0} style={{margin: "auto"}} align="center">
          <thead>
            <tr>
              <th>#</th>
              <th>Roll</th>
              <th>First Name</th>
              <th>Last Name</th>
              <th>Marks</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody >
            {studentData.map((std, index) => (
              <tr index={index}>
                <td>{index + 1}</td>
                <td>{std.roll}</td>
                <td>{std.firstName}</td>
                <td>{std.lastName}</td>
                <td>{std.marks}</td>
                <td>
                  <button type="button" onClick={() => deleteStudent(index)} style={{backgroundColor: "red", color: "white"}}>
                    Delete
                  </button>
                </td>
                <td>
                  <button type="button" onClick={() => showStudent(index)} style={{backgroundColor: 'green', color: 'white'}}>
                    Show
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <h1>No Student Registered</h1>
      )}

      <h2>Above 80 Count:{above}</h2>
      <h2>Below 50 Count:{below}</h2>
      {/* <p>
        {
          studentData.filter((std) => std.marks > 80).length
        }
      </p>
      <p>
        {
          studentData.filter((std) => std.marks < 40).length
        }
      </p> */}
    </div>
  );
}
export default Student;