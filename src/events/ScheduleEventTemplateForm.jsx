import React, { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import DatePicker from "react-datepicker";
import { DataContext } from "../contexts/DataContext";
import "react-datepicker/dist/react-datepicker.css";
import PageHeader from "../components/PageHeader";
import FormError, { errorMessage } from "../components/FormError";
import SubmitButton from "../components/SubmitButton";

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3001";

const ScheduleEventTemplateForm = () => {
  const navigate = useNavigate();
  const { eventTemplates } = useContext(DataContext);
  const [formErrors, setFormErrors] = useState("");
  const [busy, setBusy] = useState(false);
  const [startDate, setStartDate] = useState(new Date());
  const [endDate, setEndDate] = useState(new Date());
  const [formData, setFormData] = useState("");

  const handleChange = (evt) => {
    const { name, value } = evt.target;
    setFormData((formData) => ({
      ...formData,
      [name]: value,
    }));
  };

  const handleSubmit = async (evt) => {
    evt.preventDefault();
    setBusy(true);
    setFormErrors("");
    try {
      let result = await axios.post(`${BASE_URL}/scheduled-events/`, {
        etId: parseInt(formData.etId),
        location: formData.location,
        startTime: startDate,
        endTime: endDate,
      });
      if (result.data) {
        navigate("/home");
      } else {
        setFormErrors(result.errors);
      }
    } catch (e) {
      setFormErrors(errorMessage(e));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="form-page">
      <PageHeader
        title="Schedule an event"
        subtitle="Pick a template you've already made, then say where and when it happens."
      />
      <div className="serve-card">
        <FormError message={formErrors} />
        <form onSubmit={handleSubmit} className="serve-form">
          <div>
            <label className="form-label" htmlFor="etId">Template</label>
            <select className="form-select" id="etId" name="etId" required
              value={formData.etId ?? ""} onChange={handleChange}>
              <option value="" disabled>Choose a template</option>
              {eventTemplates.map((eventTemplate) => (
                <option key={eventTemplate.etId} value={`${eventTemplate.etId}`}>
                  {eventTemplate.etName}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="location" className="form-label">Location</label>
            <input type="text" className="form-control" autoComplete="off" id="location" name="location"
              required onChange={handleChange} />
          </div>
          <div className="serve-form__row">
            <div>
              <label className="form-label" htmlFor="startDate">Starts</label>
              <DatePicker
                selected={startDate}
                onChange={(date) => setStartDate(date)}
                selectsStart
                name="startDate"
                id="startDate"
                className="form-control"
                wrapperClassName="d-block"
                showTimeSelect
                startDate={startDate}
                endDate={endDate}
                dateFormat="MMMM d, yyyy h:mm aa"
              />
            </div>
            <div>
              <label className="form-label" htmlFor="endDate">Ends</label>
              <DatePicker
                selected={endDate}
                onChange={(date) => setEndDate(date)}
                selectsEnd
                name="endDate"
                id="endDate"
                className="form-control"
                wrapperClassName="d-block"
                showTimeSelect
                startDate={startDate}
                endDate={endDate}
                minDate={startDate}
                dateFormat="MMMM d, yyyy h:mm aa"
              />
            </div>
          </div>
          <div className="serve-form__actions">
            <SubmitButton busy={busy} busyLabel="Scheduling…">Schedule event</SubmitButton>
            <Link className="btn btn-outline-secondary" to="/home/admin">Cancel</Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ScheduleEventTemplateForm;
