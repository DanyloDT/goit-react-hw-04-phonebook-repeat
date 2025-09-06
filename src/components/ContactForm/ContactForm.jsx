import { Component, useState } from 'react';
import { StyledBtnAdd, StyledForm, StyledInput } from './ContactForm.styled';

const INITIAL_STATE = {
  name: '',
  number: '',
};

export const ContactForm = ({ handleAddContact }) => {
  const [state, setState] = useState({ ...INITIAL_STATE });
  const { name, number } = state;
  const handleChange = (e) => {
    const { name, value } = e.target;

    setState({ ...state, [name]: value });
  };

  const onSubmit = (e) => {
    e.preventDefault();

    handleAddContact(name, number);
    setState({ ...INITIAL_STATE });
  };

  return (
    <StyledForm onSubmit={onSubmit}>
      <StyledInput
        type="text"
        name="name"
        value={name}
        required
        onChange={handleChange}
      />
      <StyledInput
        type="tel"
        name="number"
        value={number}
        required
        onChange={handleChange}
      />
      <StyledBtnAdd>Add</StyledBtnAdd>
    </StyledForm>
  );
};
