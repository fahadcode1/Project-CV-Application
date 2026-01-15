import { useState } from "react";

export default function CustomEducation({
  customEducation,
  setcustomEducation,
  onClose
}) {
  const emptyForm = {
    college: "",
    degree: "",
    city: "",
    dateFrom: "",
    dateTo: "",
    disc: ""
  };

  const [form, setForm] = useState(emptyForm);
  const [editIndex, setEditIndex] = useState(null);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  }

  function handleSave() {
    if (!form.college.trim() || !form.degree.trim()) return;

    if (editIndex !== null) {
      const updated = [...customEducation];
      updated[editIndex] = form;
      setcustomEducation(updated);
      setEditIndex(null);
    } else {
      setcustomEducation(prev => [...prev, form]);
    }

    setForm(emptyForm);
  }

  function handleEdit(index) {
    setForm(customEducation[index]);
    setEditIndex(index);
  }

  function handleDelete(index) {
    setcustomEducation(prev => prev.filter((_, i) => i !== index));
  }

  return (
    <div >
        <form id="custom-edu-box">
                 <h3>Custom Education</h3>
        
                <label htmlFor="college">
                College / University:
                <input
                    type="text"
                    id="college"
                    name="college"
                    value={form.college}
                    onChange={handleChange}
                />
                </label>

                <label htmlFor="degree">
                Degree:
                <input
                    type="text"
                    id="degree"
                    name="degree"
                    value={form.degree}
                    onChange={handleChange}
                />
                </label>

                <label htmlFor="city">
                City:
                <input
                    type="text"
                    id="city"
                    name="city"
                    value={form.city}
                    onChange={handleChange}
                />
                </label>

                <label htmlFor="disc">
                Disccription:
                <input
                    type="text"
                    id="disc"
                    name="disc"
                    value={form.disc}
                    onChange={handleChange}
                />
                </label>

                <label htmlFor="dateFrom">
                From:
                <input
                    type="date"
                    id="dateFrom"
                    name="dateFrom"
                    value={form.dateFrom}
                    onChange={handleChange}
                />
                </label>

                <label htmlFor="dateTo">
                To:
                <input
                    type="date"
                    id="dateTo"
                    name="dateTo"
                    value={form.dateTo}
                    onChange={handleChange}
                />
                </label>
            </form>

      <div>
        <button onClick={handleSave}>
          {editIndex !== null ? "Update" : "Add"}
        </button>

        <button onClick={onClose}>Close</button>
      </div>

      <hr />

      {customEducation.map((edu, index) => (
        <div key={index}>
          <strong>Degree :</strong> {edu.degree} 
          <p> <strong>{edu.college}</strong></p>
            <p><strong>From {edu.datefrom} to {edu.dateTo}</strong></p>
            <p><strong> City : {edu.city} </strong> </p>
            <p><strong>Discription : {edu.disc}</strong></p>
          <div>
            <button onClick={() => handleEdit(index)}>Edit</button>
            <button onClick={() => handleDelete(index)}>Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
}
