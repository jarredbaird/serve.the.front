import React, { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { DataContext } from "../contexts/DataContext";
import FormSelectParts from "../common/FormSelectParts";
import PageHeader from "../components/PageHeader";
import FormError, { errorMessage } from "../components/FormError";
import SubmitButton from "../components/SubmitButton";

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3001";

const QualifyUserForm = () => {
  const { users, ministries, roles, setRoles } = useContext(DataContext);
  const initialUsers = users.map((user) => user.uId);
  const initialMinistries = ministries.map((ministry) => ministry.mId);

  const navigate = useNavigate();
  const [formErrors, setFormErrors] = useState("");
  const [busy, setBusy] = useState(false);
  const [selected, setSelected] = useState({
    users: [],
    ministries: [],
    roles: [],
  });

  const [shown, setShown] = useState({
    users: initialUsers,
    ministries: initialMinistries,
    roles: [],
  });

  const handleSubmit = async (evt) => {
    evt.preventDefault();
    setBusy(true);
    setFormErrors("");
    try {
      let result = await axios.post(
        `${BASE_URL}/users/qualify/${selected.users[0]}`,
        selected.roles
      );
      setRoles(
        roles.map((role) => {
          return { ...role, selected: false, shown: false };
        })
      );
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
        title="Training"
        subtitle="When someone has been trained for a role, add it here so they can take open spots in it."
      />
      <div className="serve-card">
        <FormError message={formErrors} />
        <form onSubmit={handleSubmit} className="serve-form">
          <FormSelectParts
            multiSelect={false}
            label="Who was trained?"
            name="users"
            options={users}
            selected={selected}
            setSelected={setSelected}
            shown={shown}
            setShown={setShown}
          />

          {selected.users.length ? (
            <FormSelectParts
              multiSelect={true}
              label="Which ministries?"
              name="ministries"
              options={ministries}
              selected={selected}
              sideEffect={{ name: "roles", options: roles, id: "rId" }}
              keyToReveal="mId"
              setSelected={setSelected}
              shown={shown}
              setShown={setShown}
            />
          ) : null}

          {selected.ministries.length ? (
            <FormSelectParts
              multiSelect={true}
              label="Which roles can they now serve in?"
              name="roles"
              options={roles}
              selected={selected}
              setSelected={setSelected}
              shown={shown}
              setShown={setShown}
            />
          ) : null}

          <div className="serve-form__actions">
            <SubmitButton busy={busy} busyLabel="Saving…" disabled={!selected.roles.length}>
              Add trained roles
            </SubmitButton>
            <Link className="btn btn-outline-secondary" to="/home/admin">Cancel</Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default QualifyUserForm;
