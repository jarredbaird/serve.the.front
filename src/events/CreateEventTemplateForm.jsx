import React, { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { DataContext } from "../contexts/DataContext";
import FormSelectParts from "../common/FormSelectParts";
import PageHeader from "../components/PageHeader";
import FormError, { errorMessage } from "../components/FormError";
import SubmitButton from "../components/SubmitButton";

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3001";

const CreateEventTemplateForm = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({});
  const { ministries, roles, setRoles, eventTemplates, setEventTemplates } =
    useContext(DataContext);
  const initialMinistries = ministries.map((ministry) => ministry.mId);

  const [formErrors, setFormErrors] = useState("");
  const [busy, setBusy] = useState(false);
  const [selected, setSelected] = useState({
    ministries: [],
    roles: [],
  });

  const [shown, setShown] = useState({
    ministries: initialMinistries,
    roles: [],
  });

  const handleChange = (evt) => {
    const { name } = evt.target;
    const value = evt.target.value;
    setFormData((item) => ({ ...item, [name]: value }));
  };

  const handleSubmit = async (evt) => {
    evt.preventDefault();
    const selectedRoles = selected.roles;
    setBusy(true);
    setFormErrors("");
    try {
      let result = await axios.post(`${BASE_URL}/event-templates/`, {
        ...formData,
        selectedRoles,
      });
      setRoles(
        roles.map((role) => {
          return { ...role, selected: false, shown: false };
        })
      );
      if (result.data) {
        setEventTemplates([...eventTemplates, result.data]);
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
        title="New event template"
        subtitle="Set up an event that repeats, like Sunday kids' church or worship practice, and the roles it needs."
      />
      <div className="serve-card">
        <FormError message={formErrors} />
        <form onSubmit={handleSubmit} className="serve-form">
          <div>
            <label htmlFor="etName" className="form-label">Template name</label>
            <input type="text" className="form-control" autoComplete="off" id="etName" name="etName"
              required onChange={handleChange} />
          </div>
          <div>
            <label htmlFor="etDescr" className="form-label">Description</label>
            <textarea className="form-control" autoComplete="off" id="etDescr" name="etDescr" rows={3}
              aria-describedby="etDescrHelp" onChange={handleChange} />
            <div id="etDescrHelp" className="form-text">Include the details volunteers need to know.</div>
          </div>

          <FormSelectParts
            multiSelect={true}
            label="Which ministries does it need?"
            name="ministries"
            options={ministries}
            selected={selected}
            sideEffect={{ name: "roles", options: roles, id: "rId" }}
            keyToReveal="mId"
            setSelected={setSelected}
            shown={shown}
            setShown={setShown}
          />

          {/* Once a ministry is picked, show its roles */}
          {selected.ministries.length ? (
            <FormSelectParts
              multiSelect={true}
              label="Which roles does it need?"
              name="roles"
              options={roles}
              selected={selected}
              setSelected={setSelected}
              shown={shown}
              setShown={setShown}
            />
          ) : null}

          <div className="serve-form__actions">
            <SubmitButton busy={busy} busyLabel="Creating…" disabled={!selected.roles.length}>
              Create template
            </SubmitButton>
            <Link className="btn btn-outline-secondary" to="/home/admin">Cancel</Link>
            {!selected.roles.length ? (
              <span className="form-text m-0">Pick at least one role first.</span>
            ) : null}
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateEventTemplateForm;
